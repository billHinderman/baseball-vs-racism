import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { Font } from 'three/examples/jsm/loaders/FontLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import fontJson from './font.json';
import { Sfx } from './sfx.js';
import { createPipeline, createEnvironment, tex, texturesReady, worldUV } from './gfx.js';
import { buildStadium } from './stadium.js';
import { makeHuman } from './human.js';

// ---------------------------------------------------------------------------
// Tunables
// ---------------------------------------------------------------------------
const TEST = new URLSearchParams(location.search).has('test');
const WORD = 'RACISM';
const FONT_SIZE = 2.3;
const DEPTH = 0.7;
const BEVEL_T = 0.1;
const BEVEL_S = 0.05;
const LETTER_GAP = 0.2;
const WORD_Z = -6; // home plate / pedestal
const PED_H = 1.15;
const PED_D = 1.9;
const HOVER = 0.24;
const G = 18; // gravity, a bit heavier than real so lobs visibly drop
const BALL_R = 0.2;
const SPEED_MAX = 34;
const BASE_HP = 3;
const HEATER = 0.96; // release power at or above this does double damage
const WALL_R = 12.3;
const STAND_SPAN = 1.31; // radians either side of straight-back

// The catcher calls one of these each throw. Break is how far (world units) the pitch moves off
// a straight line by the time a full-power throw arrives: x = right (arm side), y = up.
// n shapes how late the break comes (2 = later and sharper).
const PITCHES = {
  fastball: { name: 'Fastball', fingers: 1, speed: 34, bx: 0, by: 0, nx: 1, ny: 1 },
  changeup: { name: 'Changeup', fingers: 4, speed: 23, bx: 0.6, by: -0.8, nx: 1, ny: 1 },
  curveball: { name: 'Curveball', fingers: 2, speed: 26, bx: -0.35, by: -2.4, nx: 1, ny: 1 },
  slider: { name: 'Slider', fingers: 3, speed: 30, bx: -1.4, by: -0.4, nx: 2, ny: 1 },
  sinker: { name: 'Sinker', fingers: 5, speed: 32, bx: 0.9, by: -1.2, nx: 1, ny: 1 },
  // The tempting one. Its "3x damage" promise is a lie: it feeds the word instead.
  racist: { name: 'Racist pitch', tempt: true },
};
const NORMAL_PITCHES = ['fastball', 'changeup', 'curveball', 'slider', 'sinker'];

const state = {
  t: 0, phase: 'play', phaseT: 0, charging: false, chargeT: 0, power: 0, heldAppear: 1, shake: 0,
  call: 'fastball', callsSinceOffer: 0, busy: false, frozen: false, frozenAt: 0, tempt: null,
  maxHp: BASE_HP, wordScale: 1, wordScaleGoal: 1, hush: 0,
  word: 'RACISM', straight: false, hoops: false,
};
const stats = { throws: 0, hits: 0, demolished: 0, restraint: 0 };

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpQ = new THREE.Quaternion();
const tmpM = new THREE.Matrix4();
const UP = new THREE.Vector3(0, 1, 0);

// ---------------------------------------------------------------------------
// Renderer, scene, camera
// ---------------------------------------------------------------------------
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: TEST });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
const FOG = new THREE.Color(0x1d2233);
scene.fog = new THREE.Fog(FOG, 55, 240);

const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 400);
scene.add(camera);
const camBase = new THREE.Vector3();
const camTarget = new THREE.Vector3(0, 2.3, WORD_Z);

const sfx = new Sfx();
const pipeline = createPipeline(renderer, scene, camera);
const envMap = createEnvironment(renderer, scene);
scene.environmentIntensity = 0.85;
const T = (name, opts) => tex(renderer, name, opts);

// ---------------------------------------------------------------------------
// Small canvas-texture helpers
// ---------------------------------------------------------------------------
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

function speckle(ctx, w, h, n, light, dark) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = Math.random() < 0.5 ? light : dark;
    ctx.fillRect(Math.random() * w, Math.random() * h, rand(1, 3), rand(1, 3));
  }
}

const softDot = canvasTex(128, 128, (ctx, w) => {
  const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, w);
});

// ---------------------------------------------------------------------------
// Sky + stars
// ---------------------------------------------------------------------------
let skyMesh, stars;
const NIGHT = { top: new THREE.Color(0x03050f), mid: new THREE.Color(0x0e1430), glow: new THREE.Color(0x3a3a55), fog: new THREE.Color(0x1d2233) };
const DAY = { top: new THREE.Color(0x1f63d6), mid: new THREE.Color(0x6fb2ff), glow: new THREE.Color(0xffe7a3), fog: new THREE.Color(0xb9d3ea) };
{
  const sky = (skyMesh = new THREE.Mesh(
    new THREE.SphereGeometry(220, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: new THREE.Color(0x060a20) },
        mid: { value: new THREE.Color(0x2a2a5c) },
        glow: { value: new THREE.Color(0xe7834e) },
        fogc: { value: scene.fog.color },
      },
      vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        uniform vec3 top; uniform vec3 mid; uniform vec3 glow; uniform vec3 fogc; varying vec3 vP;
        void main(){
          float h = vP.y;
          vec3 c = mix(fogc, glow, smoothstep(-0.02, 0.06, h));
          c = mix(c, mid, smoothstep(0.06, 0.32, h));
          c = mix(c, top, smoothstep(0.32, 0.85, h));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
  ));
  scene.add(sky);

  const n = 400;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const y = rand(0.3, 1);
    const a = rand(0, Math.PI * 2);
    const r = Math.sqrt(1 - y * y);
    pos.set([Math.cos(a) * r * 200, y * 200, Math.sin(a) * r * 200], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add((stars = new THREE.Points(g, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, color: 0xffffff, transparent: true, opacity: 0.7, fog: false, depthWrite: false }))));
}

// ---------------------------------------------------------------------------
// Lights
// ---------------------------------------------------------------------------
const hemi = new THREE.HemisphereLight(0x8fa6d8, 0x24301c, 0.45);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff4e6, 3.0);
key.position.set(11, 28, WORD_Z + 26);
key.target.position.set(0, 1, WORD_Z);
key.castShadow = true;
key.shadow.mapSize.set(4096, 4096);
key.shadow.radius = 3;
Object.assign(key.shadow.camera, { left: -34, right: 34, top: 26, bottom: -14, near: 1, far: 110 });
key.shadow.bias = -0.0004;
key.shadow.normalBias = 0.03;
scene.add(key, key.target);
const rim = new THREE.DirectionalLight(0xffe2c0, 1.3);
rim.position.set(-6, 26, WORD_Z - 34);
rim.target.position.set(0, 2, WORD_Z);
scene.add(rim, rim.target);

// ---------------------------------------------------------------------------
// Field: grass, dirt, home plate, chalk
// ---------------------------------------------------------------------------
{
  const grass = canvasTex(256, 256, (ctx, w, h) => {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? '#2d6a2a' : '#367a31';
      ctx.fillRect(0, (i * h) / 8, w, h / 8);
    }
    speckle(ctx, w, h, 4000, 'rgba(255,255,255,0.05)', 'rgba(0,0,0,0.08)');
  });
  grass.wrapS = grass.wrapT = THREE.RepeatWrapping;
  grass.repeat.set(14, 14);
  grass.center.set(0.5, 0.5);
  grass.rotation = Math.PI / 4;
  const gr = { repeat: [70, 70] };
  const grassMat = new THREE.MeshStandardMaterial({ map: T('grass_c.jpg', { srgb: true, ...gr }), normalMap: T('grass_n.jpg', gr), roughnessMap: T('grass_r.jpg', gr), normalScale: new THREE.Vector2(0.8, 0.8), roughness: 1 });
  // mowing pattern: light and dark diagonal bands that cross into diamonds, like a groomed ballpark
  grassMat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGW;').replace('#include <project_vertex>', '#include <project_vertex>\nvGW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGW;')
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        vec2 gp = vGW.xz - vec2(0.0, ${(WORD_Z + PED_D / 2 + 1.6).toFixed(3)});
        float b1 = step(0.5, fract((gp.x + gp.y) / 4.2));
        float b2 = step(0.5, fract((gp.x - gp.y) / 4.2));
        diffuseColor.rgb *= 0.86 + 0.2 * mix(b1, b2, 0.5) + 0.06 * (b1 * b2);`
      );
  };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), grassMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const dirtTex = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9b6a43';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 6000, 'rgba(255,230,200,0.10)', 'rgba(60,30,10,0.14)');
  });
  dirtTex.wrapS = dirtTex.wrapT = THREE.RepeatWrapping;
  dirtTex.repeat.set(3, 3);
  const dirt = new THREE.Mesh(new THREE.CircleGeometry(6, 96), new THREE.MeshStandardMaterial({ map: T('clay_c.jpg', { srgb: true, repeat: [3.2, 3.2] }), normalMap: T('clay_n.jpg', { repeat: [3.2, 3.2] }), roughnessMap: T('clay_r.jpg', { repeat: [3.2, 3.2] }), normalScale: new THREE.Vector2(1, 1), roughness: 1 }));
  dirt.rotation.x = -Math.PI / 2;
  dirt.position.set(0, 0.012, WORD_Z + 0.8);
  dirt.receiveShadow = true;
  scene.add(dirt);

  const chalk = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9 });
  const plateZ = WORD_Z + PED_D / 2 + 1.6;
  const s = new THREE.Shape();
  [
    [-0.32, 0],
    [0.32, 0],
    [0.32, 0.32],
    [0, 0.62],
    [-0.32, 0.32],
  ].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  const plate = new THREE.Mesh(new THREE.ShapeGeometry(s), chalk);
  plate.rotation.x = -Math.PI / 2;
  plate.position.set(0, 0.022, plateZ);
  plate.receiveShadow = true;
  scene.add(plate);

  const line = (x, z, len, rotY, w = 0.09) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.01, w), chalk);
    m.position.set(x, 0.02, z);
    m.rotation.y = rotY;
    m.receiveShadow = true;
    scene.add(m);
  };
  // foul lines run from the plate out toward first and third base
  const L = 70;
  line((L / 2) * Math.SQRT1_2, plateZ + (L / 2) * Math.SQRT1_2, L, -Math.PI / 4);
  line((-L / 2) * Math.SQRT1_2, plateZ + (L / 2) * Math.SQRT1_2, L, Math.PI / 4);
  // batter's boxes
  for (const sx of [-1, 1]) {
    const cx = sx * 1.05;
    const cz = plateZ + 0.2;
    line(cx, cz - 1.1, 1.0, 0);
    line(cx, cz + 1.1, 1.0, 0);
    line(cx - 0.5, cz, 2.2, Math.PI / 2);
    line(cx + 0.5, cz, 2.2, Math.PI / 2);
  }
}

// ---------------------------------------------------------------------------
// The ballpark: stands, suites, upper deck, roof lights and the crowd
// ---------------------------------------------------------------------------
const stadium = buildStadium({ scene, T, WORD_Z, WALL_R, SPAN: STAND_SPAN, softDot, state });
const crowd = stadium.crowd;

// ---------------------------------------------------------------------------
// The concept of racism: big, ugly 3D letters on a museum plinth
// ---------------------------------------------------------------------------
const font = new Font(fontJson);
const LETTER_COLOR = new THREE.Color(0xb08350);
const CHARRED = new THREE.Color(0x2e241c);
const SICK = new THREE.Color(0x3b4020);
const BLUSH = new THREE.Color(0xe0607a);
const crackMat = new THREE.MeshBasicMaterial({ color: 0x17110c, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const chunkGeo = new THREE.IcosahedronGeometry(1, 0);

function pointInPoly(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x,
      yi = pts[i].y,
      xj = pts[j].x,
      yj = pts[j].y;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function insideLetter(L, x, y) {
  for (const p of L.polys) {
    if (pointInPoly(x, y, p.outer) && !p.holes.some((h) => pointInPoly(x, y, h))) return true;
  }
  return false;
}

const bz = { repeat: [0.42, 0.42] };
const bronzeRough = T('bronze_r.jpg', bz);
// polished spots in the bronze can't get mirror-sharp, so their highlights stay within range
const bronzeFloor = (sh) => {
  sh.fragmentShader = sh.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = max(roughnessFactor, 0.32);');
};
const bronzeNormal = T('bronze_n.jpg', bz);
const wordGroup = new THREE.Group();
wordGroup.position.set(0, PED_H + HOVER, WORD_Z);
scene.add(wordGroup);

const letters = [];
let wordWidth = 0;
{
  const scale = FONT_SIZE / font.data.resolution;
  let pen = 0;
  const infos = [];
  for (const ch of WORD) {
    const geo = new TextGeometry(ch, { font, size: FONT_SIZE, depth: DEPTH, curveSegments: 10, bevelEnabled: true, bevelThickness: BEVEL_T, bevelSize: BEVEL_S, bevelSegments: 3 });
    geo.computeBoundingBox();
    const c = geo.boundingBox.getCenter(new THREE.Vector3());
    const size = geo.boundingBox.getSize(new THREE.Vector3());
    geo.translate(-c.x, -c.y, -c.z);
    const polys = font.generateShapes(ch, FONT_SIZE).map((s) => {
      const p = s.extractPoints(10);
      const off = (v) => new THREE.Vector2(v.x - c.x, v.y - c.y);
      return { outer: p.shape.map(off), holes: p.holes.map((h) => h.map(off)) };
    });
    infos.push({ ch, geo, c, size, polys, pen });
    pen += font.data.glyphs[ch].ha * scale + LETTER_GAP;
  }
  wordWidth = pen - LETTER_GAP;

  infos.forEach((info, i) => {
    const mat = new THREE.MeshStandardMaterial({ color: LETTER_COLOR.clone(), roughnessMap: bronzeRough, normalMap: bronzeNormal, normalScale: new THREE.Vector2(0.28, 0.28), roughness: 0.55, metalness: 0.95, emissive: new THREE.Color(0) });
    mat.onBeforeCompile = bronzeFloor;
    mat.customProgramCacheKey = () => 'bronze';
    const chunkMat = new THREE.MeshStandardMaterial({ color: LETTER_COLOR.clone(), roughnessMap: bronzeRough, roughness: 0.75, metalness: 0.95, flatShading: true });
    chunkMat.onBeforeCompile = bronzeFloor;
    chunkMat.customProgramCacheKey = () => 'bronze-chunk';
    const mesh = new THREE.Mesh(info.geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const rest = new THREE.Vector3(info.pen + info.c.x - wordWidth / 2, info.c.y, 0);
    mesh.position.copy(rest);
    wordGroup.add(mesh);

    const L = { index: i, ch: info.ch, mesh, mat, chunkMat, rest, size: info.size, polys: info.polys, front: info.size.z / 2 };
    // Pre-pick where the chunks sit inside the letter, so shattering and rebuilding reuse them.
    L.samples = [];
    const sp = 0.3;
    for (let x = -info.size.x / 2; x <= info.size.x / 2; x += sp) {
      for (let y = -info.size.y / 2; y <= info.size.y / 2; y += sp) {
        for (const z of [-0.16, 0.16]) {
          const px = x + rand(-0.05, 0.05);
          const py = y + rand(-0.05, 0.05);
          if (!insideLetter(L, px, py)) continue;
          const s = rand(0.17, 0.24);
          L.samples.push({
            p: new THREE.Vector3(px, py, z + rand(-0.04, 0.04)),
            scale: new THREE.Vector3(s * rand(0.8, 1.25), s * rand(0.8, 1.25), s * rand(0.8, 1.25)),
            q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rand(0, 6.3), rand(0, 6.3), rand(0, 6.3))),
          });
        }
      }
    }
    resetLetter(L);
    letters.push(L);
  });
}

function resetLetter(L) {
  L.alive = true;
  L.hp = state.maxHp;
  L.tiltX = 0;
  L.tiltZ = 0;
  L.squash = 1;
  L.recoil = 0;
  L.recoilV = 0;
  L.wobble = 0;
  L.flash = 0;
  L.chunks = [];
  if (L.cracks) {
    for (const c of L.cracks) {
      L.mesh.remove(c);
      c.geometry.dispose();
    }
  }
  L.cracks = [];
  L.base = (L.base || new THREE.Color()).copy(LETTER_COLOR);
  L.mat.color.copy(LETTER_COLOR);
  L.chunkMat.color.copy(LETTER_COLOR);
  L.mesh.visible = true;
}

function tintLetter(L) {
  const k = 1 - Math.max(L.hp, 0) / state.maxHp;
  L.base.copy(LETTER_COLOR).lerp(CHARRED, k * 0.6);
  L.chunkMat.color.copy(L.base);
}

// Plinth with a museum plaque.
let plaqueTex, plaqueMat;
const pedW = wordWidth + 1.3;
const pedBox = new THREE.Box3(new THREE.Vector3(-pedW / 2 - 0.12, 0, WORD_Z - PED_D / 2 - 0.12), new THREE.Vector3(pedW / 2 + 0.12, PED_H, WORD_Z + PED_D / 2 + 0.12));
{
  const marble = canvasTex(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d9d3c7';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(120,110,100,0.22)';
    for (let i = 0; i < 9; i++) {
      ctx.lineWidth = rand(0.5, 2);
      ctx.beginPath();
      let x = rand(0, w),
        y = 0;
      ctx.moveTo(x, y);
      while (y < h) {
        x += rand(-18, 18);
        y += rand(8, 20);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    speckle(ctx, w, h, 2500, 'rgba(255,255,255,0.12)', 'rgba(0,0,0,0.05)');
  });
  const mat = new THREE.MeshStandardMaterial({ map: T('marble_c.jpg', { srgb: true }), normalMap: T('marble_n.jpg'), roughnessMap: T('marble_r.jpg'), normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.8, metalness: 0 });
  const add = (w, h, d, y) => {
    const m = new THREE.Mesh(worldUV(new THREE.BoxGeometry(w, h, d), 0.22), mat);
    m.position.set(0, y, WORD_Z);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  };
  add(pedW, PED_H, PED_D, PED_H / 2);
  add(pedW + 0.24, 0.12, PED_D + 0.24, PED_H - 0.06);
  add(pedW + 0.3, 0.18, PED_D + 0.3, 0.09);

  const plaqueTex0 = canvasTex(1024, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#8a6a2c');
    g.addColorStop(0.5, '#c9a352');
    g.addColorStop(1, '#7a5a22');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(60,40,10,0.8)';
    ctx.lineWidth = 8;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#3a2808';
    ctx.font = 'bold 76px Georgia, "Times New Roman", serif';
    ctx.fillText('THE CONCEPT OF RACISM', w / 2, 128);
    ctx.font = 'italic 40px Georgia, "Times New Roman", serif';
    ctx.fillText('Please throw baseballs.', w / 2, 196);
  });
  plaqueTex = plaqueTex0;
  plaqueMat = new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.32, metalness: 0.85 });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), plaqueMat);
  plaque.position.set(0, PED_H * 0.48, WORD_Z + PED_D / 2 + 0.006);
  scene.add(plaque);
}

// ---------------------------------------------------------------------------
// Baseballs
// ---------------------------------------------------------------------------
const ballGeo = new THREE.SphereGeometry(BALL_R, 32, 16);
const ballMat = new THREE.MeshStandardMaterial({ color: 0xfffaf0, map: T('leather_c.jpg', { srgb: true, repeat: [3, 1.5] }), roughnessMap: T('leather_r.jpg', { repeat: [3, 1.5] }), normalMap: T('leather_n.jpg', { repeat: [3, 1.5] }), normalScale: new THREE.Vector2(0.5, 0.5), roughness: 1 });
const seamMat = new THREE.MeshStandardMaterial({ color: 0xc8202a, roughness: 0.6 });
const seamGeo = (() => {
  // The classic baseball seam curve lies on a sphere when a + b = 1 and c = 2*sqrt(ab).
  const a = 0.7,
    b = 0.3,
    c = 2 * Math.sqrt(a * b);
  class Seam extends THREE.Curve {
    getPoint(u, target = new THREE.Vector3()) {
      const t = u * Math.PI * 2;
      return target.set(a * Math.cos(t) + b * Math.cos(3 * t), a * Math.sin(t) - b * Math.sin(3 * t), c * Math.sin(2 * t)).multiplyScalar(BALL_R * 1.01);
    }
  }
  return new THREE.TubeGeometry(new Seam(), 160, BALL_R * 0.045, 5, true);
})();
// A ball made of RAM sticks: 18 little circuit boards tiled around a sphere, chips facing out.
const ramMats = [
  new THREE.MeshStandardMaterial({ color: 0x1d6b3a, roughness: 0.6 }),
  new THREE.MeshStandardMaterial({ color: 0x121214, roughness: 0.4 }),
  new THREE.MeshStandardMaterial({ color: 0xd8a93a, roughness: 0.3, metalness: 0.85 }),
];
const ramGeos = (() => {
  const parts = [[], [], []];
  const pcb = new THREE.BoxGeometry(0.3, 0.085, 0.01);
  const chip = new THREE.BoxGeometry(0.05, 0.044, 0.008);
  const pins = new THREE.BoxGeometry(0.27, 0.014, 0.012);
  const N = 18;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const spin = new THREE.Quaternion();
  for (let i = 0; i < N; i++) {
    const y = 1 - ((i + 0.5) / N) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    const dir = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir).multiply(spin.setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.random() * Math.PI * 2));
    m.compose(dir.clone().multiplyScalar(0.165), q, new THREE.Vector3(1, 1, 1));
    parts[0].push(pcb.clone().applyMatrix4(m));
    for (let j = 0; j < 4; j++) parts[1].push(chip.clone().translate(-0.105 + j * 0.07, 0.008, 0.009).applyMatrix4(m));
    parts[2].push(pins.clone().translate(0, -0.036, 0).applyMatrix4(m));
  }
  return parts.map((p) => mergeGeometries(p));
})();
// What you're throwing right now. The word on the plinth decides first, then the court.
function projectileKind() {
  if (state.evt?.name === 'twosandwich') return 'sandwich2';
  if (state.evt?.name === 'sandwich') return 'sandwich';
  if (state.evt?.name === 'egg') return 'egg';
  if (state.evt?.name === 'honey') return 'honey';
  if (state.evt?.name === 'catcher') return 'catcher';
  if (state.evt?.name === 'beach') return 'beach';
  if (state.evt?.name === 'tshirt') return 'tshirt';
  if (state.evt?.name === 'melon') return 'melon';
  if (state.evt?.name === 'throwfan' && fanSurf.mode === 'ready') return 'throwfan';
  if (state.word === 'R') return 'r';
  if (state.ram) return 'ram';
  if (state.hoops) return 'hoop';
  return 'normal';
}
function makeProjectile(kind) {
  if (kind === 'egg') return makeEgg();
  if (kind === 'honey') return makeHoneyJar();
  if (kind === 'catcher') return makeThrownCatcher();
  if (kind === 'beach') return makeBeachBall();
  if (kind === 'tshirt') return makeShirtRoll();
  if (kind === 'melon') return makeMelon();
  if (kind === 'throwfan') return makeThrownFan();
  if (kind === 'sandwich') return makeSandwich(1);
  if (kind === 'sandwich2') {
    const g = makeSandwich(2);
    g.scale.setScalar(2);
    return g;
  }
  return kind === 'r' ? makeR() : kind === 'ram' ? makeRam() : kind === 'hoop' ? makeHoop() : makeBall();
}
function makeRam() {
  const g = new THREE.Group();
  ramGeos.forEach((geo, i) => {
    const mesh = new THREE.Mesh(geo, ramMats[i]);
    mesh.castShadow = i === 0;
    g.add(mesh);
  });
  return g;
}

// The ball as a letter R (when only R is left standing).
const rGeo = (() => {
  const g = new TextGeometry('R', { font, size: 0.5, depth: 0.14, curveSegments: 6, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.015, bevelSegments: 2 });
  g.center();
  return g;
})();
const rMat = new THREE.MeshStandardMaterial({ color: 0xf3eee2, roughness: 0.5, emissive: 0x2a0606 });
function makeR() {
  const g = new THREE.Group();
  const m = new THREE.Mesh(rGeo, rMat);
  m.castShadow = true;
  g.add(m);
  return g;
}

// Basketball (after a throw goes through the C).
const HOOP_R = 0.26;
const hoopMat = new THREE.MeshStandardMaterial({
  roughness: 0.75,
  map: canvasTex(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d4601f';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 14000, 'rgba(255,190,140,0.12)', 'rgba(70,20,0,0.2)');
    ctx.strokeStyle = '#1b0f08';
    ctx.lineWidth = 5;
    const path = (f) => {
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const [x, y] = f(i / 64);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    };
    path((t) => [t * w, h / 2]);
    for (const u of [0.25, 0.75]) path((t) => [u * w, t * h]);
    for (const u of [0, 0.5, 1]) for (const sgn of [-1, 1]) path((t) => [(u + sgn * 0.11 * Math.sin(Math.PI * t)) * w, t * h]);
  }),
});
const hoopGeo = new THREE.SphereGeometry(HOOP_R, 32, 16);
function makeHoop() {
  const g = new THREE.Group();
  const m = new THREE.Mesh(hoopGeo, hoopMat);
  m.castShadow = true;
  g.add(m);
  return g;
}

const murkMat = new THREE.MeshStandardMaterial({ color: 0x4a4430, roughness: 0.95, emissive: 0x16060e });
const murkSeam = new THREE.MeshStandardMaterial({ color: 0x220808, roughness: 0.9 });
function makeBall(murky = false) {
  const g = new THREE.Group();
  const s = new THREE.Mesh(ballGeo, murky ? murkMat : ballMat);
  s.castShadow = true;
  g.add(s, new THREE.Mesh(seamGeo, murky ? murkSeam : seamMat));
  return g;
}

const held = new THREE.Group();
const heldLooks = { normal: makeBall(), murky: makeBall(true), ram: makeRam(), r: makeR(), hoop: makeHoop() };
for (const k in heldLooks) {
  heldLooks[k].traverse((o) => (o.castShadow = false));
  held.add(heldLooks[k]);
}
function setHeldLook() {
  const look = state.call === 'racist' ? 'murky' : projectileKind();
  for (const k in heldLooks) heldLooks[k].visible = k === look;
  held.scale.setScalar(state.word === 'CM' ? 0.55 * CM_SCALE * 2 : 0.55);
}
camera.add(held);
held.scale.setScalar(0.55);
const HELD_REST = new THREE.Vector3(0.5, -0.42, -1.6);
const HELD_BACK = new THREE.Vector3(0.64, -0.22, -1.45);

const balls = [];
const debris = [];
const puffs = [];

// ---------------------------------------------------------------------------
// HUD
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
function updateHud() {
  $('s-throws').textContent = stats.throws;
  $('s-hits').textContent = stats.hits;
  $('s-demo').textContent = stats.demolished;
  $('s-restraint').textContent = stats.restraint;
}
function popAt(text, x, y, cls = '') {
  const el = document.createElement('div');
  el.className = 'pop ' + cls;
  el.textContent = text;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  $('pops').appendChild(el);
  setTimeout(() => el.remove(), 1200);
}
function pop(text, worldPos, cls = '') {
  const v = tmpV.copy(worldPos).project(camera);
  popAt(text, ((v.x + 1) / 2) * window.innerWidth, ((1 - v.y) / 2) * window.innerHeight, cls);
}
function banner(big, small, ms = 2600) {
  const b = $('banner');
  b.querySelector('.big').textContent = big;
  b.querySelector('.small').textContent = small || '';
  b.classList.remove('show');
  void b.offsetWidth;
  b.classList.add('show');
  clearTimeout(banner.t);
  banner.t = setTimeout(() => b.classList.remove('show'), ms);
}
$('mute').addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.setMuted(!sfx.muted);
  $('mute').textContent = sfx.muted ? 'SOUND: OFF' : 'SOUND: ON';
});

// ---------------------------------------------------------------------------
// Game state + input
// ---------------------------------------------------------------------------
const aimNdc = new THREE.Vector2(0, 0.1);
const raycaster = new THREE.Raycaster();
const aimPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

// Fills in 0.8s, holds at max for 0.4s (the "heater" window), then sags back down.
function powerAt(t) {
  const x = t % 2.0;
  if (x < 0.8) return x / 0.8;
  if (x < 1.2) return 1;
  return 1 - (x - 1.2) / 0.8;
}

function aimPoint(ndc, out) {
  raycaster.setFromCamera(ndc, camera);
  const targets = letters.filter((l) => l.alive).map((l) => l.mesh);
  if (sun.visible && state.sunT > 0.6) targets.push(sunBody);
  if (evtIs('capshuffle')) targets.push(jumbo.children[1]);
  const hit = raycaster.intersectObjects(targets, false)[0];
  if (hit) return out.copy(hit.point);
  aimPlane.constant = -(WORD_Z + 0.45);
  if (raycaster.ray.intersectPlane(aimPlane, out)) return out;
  return out.copy(raycaster.ray.direction).multiplyScalar(20).add(raycaster.ray.origin);
}

function setAim(e) {
  aimNdc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
}
canvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  sfx.ensure();
  if (state.frozen || state.busy) return;
  if (state.word === 'AI') return popAt('AUTOPILOT ENGAGED', e.clientX, e.clientY, 'good');
  if (e.pointerType === 'mouse' && e.button === 2) return shakeOff();
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  setAim(e);
  if (state.heldAppear < 0.6) return;
  state.charging = true;
  state.chargeT = 0;
  document.body.classList.add('charging');
});
window.addEventListener('pointermove', setAim);
const release = () => {
  if (!state.charging) return;
  state.charging = false;
  document.body.classList.remove('charging');
  throwBall(state.power);
};
window.addEventListener('pointerup', release);
window.addEventListener('pointercancel', release);
window.addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('keydown', (e) => {
  if (state.frozen && (e.key === 'Enter' || e.key === ' ')) return resume();
  if (e.key === 's' || e.key === 'S') {
    sfx.ensure();
    shakeOff();
  }
});
$('shake').addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  sfx.ensure();
});
$('shake').addEventListener('click', (e) => {
  e.stopPropagation();
  shakeOff();
});
$('reflect').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  resume();
});

// ---------------------------------------------------------------------------
// The catcher's call
// ---------------------------------------------------------------------------
const signEl = $('sign');
function renderSign() {
  const p = PITCHES[state.call];
  $('pitch-name').textContent = p.name;
  $('fingers').innerHTML = p.tempt ? '' : '<i></i>'.repeat(p.fingers);
  signEl.classList.toggle('tempt', !!p.tempt);
  signEl.classList.remove('flip');
  void signEl.offsetWidth;
  signEl.classList.add('flip');
  setHeldLook();
}
// Every few calls the catcher offers the tempting pitch.
function newCall(allowTempt = true) {
  const canTempt = allowTempt && stats.throws >= 2 && state.callsSinceOffer >= 3 && state.word !== 'AI';
  if (canTempt && (Math.random() < 0.35 || state.callsSinceOffer >= 7)) {
    state.call = 'racist';
    state.callsSinceOffer = 0;
    sfx.tempt();
  } else {
    let next;
    do next = pick(NORMAL_PITCHES);
    while (next === state.call);
    state.call = next;
    state.callsSinceOffer++;
  }
  renderSign();
}
function shakeOff() {
  if (state.charging || state.busy || state.frozen || state.word === 'AI') return;
  if (state.call === 'racist') {
    stats.restraint++;
    updateHud();
    const r = signEl.getBoundingClientRect();
    popAt('RESTRAINT +1', r.left + r.width / 2, r.top - 18, 'good');
    sfx.restraint();
    sfx.cheer(0.35, 1.4);
    crowd.excite(0.45, 0.5);
    newCall(false);
  } else {
    newCall(true);
  }
}

function throwBall(power, target) {
  held.updateMatrixWorld(true);
  const origin = held.getWorldPosition(new THREE.Vector3());
  stats.throws++;
  updateHud();
  state.heldAppear = 0;
  state.power = 0;
  if (state.call === 'racist') return throwTempt(origin, power);

  const tgt = target ? target.clone() : aimPoint(aimNdc, new THREE.Vector3());
  const { vel, brk, P } = launchFor(power, tgt, origin);
  const rc = state.word === 'RC';
  if (rc) vel.copy(tgt).sub(origin).normalize().multiplyScalar(RC_SPEED);
  const cm = state.word === 'CM';

  const kind = projectileKind();
  const mesh = makeProjectile(kind);
  if (cm) mesh.scale.setScalar(CM_SCALE);
  mesh.quaternion.random();
  mesh.position.copy(origin);
  scene.add(mesh);
  // spin that matches the pitch: backspin, topspin, or sideways
  const back = new THREE.Vector3().crossVectors(vel, UP).normalize();
  const spinAxis = { fastball: back, changeup: back.clone().multiplyScalar(-1), curveball: back.clone().negate(), slider: UP.clone(), sinker: back.clone().negate().add(UP).normalize() }[state.call];
  balls.push({ mesh, pos: origin, vel, live: true, heater: power >= HEATER, spinAxis, spin: state.call === 'changeup' ? 12 : 45, spent: 0, age: 0, t: 0, brk, pitch: state.call, rest: false, kind, r: ({ hoop: HOOP_R, sandwich: SANDWICH_R, sandwich2: SANDWICH_R * 2, egg: EGG_R, honey: HONEY_R, catcher: CATCHER_R, beach: BEACH_R, tshirt: 0.16, melon: MELON_R * 1.1, throwfan: CATCHER_R }[kind] || BALL_R) * (cm ? CM_SCALE : 1), dmgMul: { sandwich2: 2, beach: 0, tshirt: 0 }[kind] ?? 1, tgt: tgt.clone(), straight: state.straight, prevCz: Infinity, rc, prevY: origin.y, wasLive: true, didHit: false });

  afterThrow(balls[balls.length - 1]);
  sfx.whoosh(power * (P.speed / SPEED_MAX));
  onThrowWord(P, power, rc);
  newCall(true);
}

// Solve for the launch velocity that lands exactly on the aim point at full power, with gravity
// and the pitch's break included. Weaker throws are slower, so they drop and break more.
function launchFor(power, tgt, origin) {
  const P = state.straight ? { ...PITCHES[state.call], bx: 0, by: 0 } : PITCHES[state.call];
  const d = tgt.clone().sub(origin);
  const T = d.length() / P.speed;
  const fwd = new THREE.Vector3(d.x, 0, d.z).normalize();
  const right = new THREE.Vector3().crossVectors(fwd, UP).normalize();
  const kx = (P.bx * (P.nx + 1) * (P.nx + 2)) / (T * T);
  const ky = (P.by * (P.ny + 1) * (P.ny + 2)) / (T * T);
  const vel = d.addScaledVector(right, -P.bx).addScaledVector(UP, -P.by).multiplyScalar(1 / T);
  if (!state.straight) vel.y += 0.5 * G * T;
  vel.multiplyScalar(0.36 + 0.64 * power);
  return { vel, brk: { T, right, kx, ky, nx: P.nx, ny: P.ny }, P };
}

// ---------------------------------------------------------------------------
// Collisions
// ---------------------------------------------------------------------------
const nTmp = new THREE.Vector3();
// Sphere vs axis-aligned box. Returns the push-out normal or null.
function collideBox(pos, vel, r, box, e, fric) {
  const cx = clamp(pos.x, box.min.x, box.max.x);
  const cy = clamp(pos.y, box.min.y, box.max.y);
  const cz = clamp(pos.z, box.min.z, box.max.z);
  let dx = pos.x - cx,
    dy = pos.y - cy,
    dz = pos.z - cz;
  const d2 = dx * dx + dy * dy + dz * dz;
  if (d2 > r * r) return null;
  let pen;
  if (d2 > 1e-10) {
    const d = Math.sqrt(d2);
    nTmp.set(dx / d, dy / d, dz / d);
    pen = r - d;
  } else {
    // center is inside: push out through the nearest face
    const faces = [
      [pos.x - box.min.x, -1, 0, 0],
      [box.max.x - pos.x, 1, 0, 0],
      [box.max.y - pos.y, 0, 1, 0],
      [pos.z - box.min.z, 0, 0, -1],
      [box.max.z - pos.z, 0, 0, 1],
    ].sort((a, b) => a[0] - b[0])[0];
    nTmp.set(faces[1], faces[2], faces[3]);
    pen = faces[0] + r;
  }
  pos.addScaledVector(nTmp, pen);
  const vn = vel.dot(nTmp);
  if (vn < 0) {
    vel.addScaledVector(nTmp, -(1 + e) * vn);
    tmpV2.copy(nTmp).multiplyScalar(vel.dot(nTmp));
    vel.sub(tmpV2).multiplyScalar(fric).add(tmpV2);
  }
  return nTmp;
}

function checkLetters(ball) {
  for (const L of letters) {
    if (!L.alive) continue;
    const lp = L.mesh.worldToLocal(tmpV.copy(ball.pos));
    const br = ball.r;
    if (Math.abs(lp.x) > L.size.x / 2 + br || Math.abs(lp.y) > L.size.y / 2 + br || Math.abs(lp.z) > L.size.z / 2 + br) continue;
    const r = br * 0.8;
    if (!(insideLetter(L, lp.x, lp.y) || insideLetter(L, lp.x + r, lp.y) || insideLetter(L, lp.x - r, lp.y) || insideLetter(L, lp.x, lp.y + r) || insideLetter(L, lp.x, lp.y - r))) continue;
    hitLetter(L, ball, lp.clone());
    return true;
  }
  return false;
}

// A live ball that crosses the C's plane inside its outline without touching it went through the hole.
function checkThroughC(b) {
  const C = letters[2];
  if (!C.alive) return;
  const lp = C.mesh.worldToLocal(tmpV2.copy(b.pos));
  const inside = Math.abs(lp.x) < C.size.x / 2 && Math.abs(lp.y) < C.size.y / 2;
  if (b.prevCz > 0 && lp.z <= 0 && inside) swish(C);
  b.prevCz = lp.z;
}
function swish(C) {
  const at = C.mesh.getWorldPosition(new THREE.Vector3());
  sfx.swish();
  sfx.cheer(0.8, 2);
  crowd.excite(0.9, 0.8);
  if (!state.hoops) {
    state.hoops = true;
    sfx.buzzer();
    banner('SWISH!', "Now it's basketball.", 2600);
    setHeldLook();
  } else {
    pop('SWISH! +2', at, 'big');
  }
}

function hitLetter(L, ball, lp) {
  hitLetter0(L, ball, lp);
  afterHit(L, ball, lp);
}
function hitLetter0(L, ball, lp) {
  ball.didHit = true;
  const speed = ball.vel.length();
  const ballVel = ball.vel.clone();
  ball.live = false;

  const local = new THREE.Vector3(lp.x, lp.y, L.front);
  const contact = L.mesh.localToWorld(local.clone());
  const n = new THREE.Vector3(0, 0, 1).transformDirection(L.mesh.matrixWorld);
  ball.pos.copy(contact).addScaledVector(n, ball.r + 0.03);
  const vn = ball.vel.dot(n);
  if (vn < 0) ball.vel.addScaledVector(n, -1.35 * vn);
  ball.vel.multiplyScalar(0.55);
  ball.vel.x += rand(-1.5, 1.5);
  ball.vel.y += rand(0.5, 2.5);
  if (speed < 6) {
    sfx.bounce(speed);
    return;
  }

  stats.hits++;
  updateHud();
  if (state.word === 'C' && L.ch === 'C' && !ball.heater) return playC(L, local, contact);
  const dmg = (ball.heater ? 2 : 1) * (ball.dmgMul ?? 1) * (evtIs('francis') ? 2 : 1);
  if (dmg === 0) {
    // soft things just bounce off
    L.wobble = 0.25;
    L.recoilV -= speed * 0.06;
    sfx.bounce(speed, true);
    crowd.excite(0.3, 0.4);
    return;
  }
  onHitWord(L, L.hp - dmg <= 0);
  wouterHit(contact);
  L.hp -= dmg;
  sfx.hit(ball.heater);
  letterNote(L);
  spawnDust(contact, 7, 1);
  state.shake = Math.max(state.shake, ball.heater ? 0.06 : 0.03);

  if (L.hp > 0) {
    addCrack(L, local.x, local.y, ball.heater ? 1.35 : 1);
    L.tiltZ += rand(-0.08, 0.08) * (ball.heater ? 1.6 : 1);
    L.tiltX -= rand(0.03, 0.07);
    L.squash *= 0.94;
    L.recoilV -= speed * 0.14;
    L.wobble = 0.22;
    L.flash = 1;
    tintLetter(L);
    spawnChips(L, contact, n, ball.heater ? 12 : 8);
    sfx.cheer(0.45, 1.6);
    crowd.excite(0.5, 0.6);
    const label = wouterOn() || otherOn() || thirdOn() ? ' ' : { ram: pick(['+16 GB!', 'DDR5!', 'MORE RAM!']), r: 'R!', hoop: pick(['BRICK!', 'OFF THE RIM!', 'BOARDS!']), sandwich: 'SPLAT!', sandwich2: 'SPLAT!' }[ball.kind];
    pop(label ? label : ball.heater ? (ball.pitch === 'fastball' ? 'HEATER!' : 'MAX POWER!') : pick(['CRACK!', 'THWACK!', 'DENT!', 'BONK!']), contact, ball.heater ? 'hot' : '');
  } else {
    shatterLetter(L, contact, ballVel);
  }
}

// ---------------------------------------------------------------------------
// Damage effects
// ---------------------------------------------------------------------------
function addCrack(L, x, y, strength) {
  const z = L.front + 0.004;
  const pos = [];
  const seg = (x0, y0, x1, y1, w0, w1) => {
    const dx = x1 - x0,
      dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len,
      ny = dx / len;
    const a = [x0 + (nx * w0) / 2, y0 + (ny * w0) / 2];
    const b = [x0 - (nx * w0) / 2, y0 - (ny * w0) / 2];
    const c = [x1 + (nx * w1) / 2, y1 + (ny * w1) / 2];
    const d = [x1 - (nx * w1) / 2, y1 - (ny * w1) / 2];
    pos.push(...a, z, ...b, z, ...c, z, ...b, z, ...d, z, ...c, z);
  };
  const walk = (px, py, ang, w, steps) => {
    for (let s = 0; s < steps; s++) {
      ang += rand(-0.55, 0.55);
      const len = rand(0.1, 0.22) * strength;
      const nx = px + Math.cos(ang) * len,
        ny = py + Math.sin(ang) * len;
      if (!insideLetter(L, nx, ny)) break;
      const w1 = w * 0.72;
      seg(px, py, nx, ny, w, w1);
      if (Math.random() < 0.3 && w1 > 0.012) walk(nx, ny, ang + (Math.random() < 0.5 ? -1 : 1) * rand(0.6, 1.1), w1 * 0.8, 2);
      px = nx;
      py = ny;
      w = w1;
    }
  };
  const branches = Math.round(rand(4, 6) * strength);
  for (let b = 0; b < branches; b++) walk(x, y, (b / branches) * Math.PI * 2 + rand(-0.4, 0.4), 0.055 * strength, Math.round(rand(3, 6)));
  // the dent itself
  const r = 0.075 * strength;
  for (let i = 0; i < 10; i++) {
    const a0 = (i / 10) * Math.PI * 2,
      a1 = ((i + 1) / 10) * Math.PI * 2;
    pos.push(x, y, z, x + Math.cos(a0) * r, y + Math.sin(a0) * r, z, x + Math.cos(a1) * r, y + Math.sin(a1) * r, z);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const m = new THREE.Mesh(g, crackMat);
  L.mesh.add(m);
  L.cracks.push(m);
}

function spawnChips(L, at, n, count) {
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(chunkGeo, L.chunkMat);
    const s = rand(0.04, 0.085);
    m.scale.set(s * rand(0.7, 1.3), s * rand(0.7, 1.3), s * rand(0.7, 1.3));
    m.position.copy(at);
    m.quaternion.setFromEuler(new THREE.Euler(rand(0, 6), rand(0, 6), rand(0, 6)));
    m.castShadow = true;
    scene.add(m);
    const vel = n.clone().multiplyScalar(rand(1.5, 4.5)).add(new THREE.Vector3(rand(-2.5, 2.5), rand(1, 4), rand(-1, 1)));
    debris.push({ mesh: m, vel, ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(15), r: s, life: rand(4, 7), kind: 'chip', sleeping: false, baseScale: m.scale.clone() });
  }
}

// Short-lived soft dots that trace a ball's path so the break is easy to see.
function trail(at, color, size, opacity = 0.4, max = 0.32) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color, transparent: true, opacity, depthWrite: false }));
  sp.position.copy(at);
  sp.scale.setScalar(size);
  scene.add(sp);
  puffs.push({ sp, vel: new THREE.Vector3(), life: 0, max, grow: -size * 0.7, base: size, op: opacity });
}
function spawnDust(at, count, size, color = 0xc9b48f) {
  for (let i = 0; i < count; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color, transparent: true, opacity: 0.5, depthWrite: false }));
    sp.position.copy(at).add(new THREE.Vector3(rand(-0.15, 0.15), rand(-0.15, 0.15), rand(0, 0.2)));
    sp.scale.setScalar(0.3 * size);
    scene.add(sp);
    puffs.push({ sp, vel: new THREE.Vector3(rand(-1, 1), rand(0.3, 1.4), rand(-0.3, 1)).multiplyScalar(size), life: 0, max: rand(0.7, 1.1), grow: rand(1.2, 1.8) * size });
  }
}

function shatterLetter(L, contact, ballVel) {
  L.alive = false;
  L.mesh.visible = false;
  L.mesh.updateMatrixWorld(true);
  const wq = L.mesh.getWorldQuaternion(new THREE.Quaternion());
  for (const smp of L.samples) {
    const m = new THREE.Mesh(chunkGeo, L.chunkMat);
    m.scale.copy(smp.scale).multiplyScalar(state.wordScale);
    m.quaternion.copy(wq).multiply(smp.q);
    m.position.copy(smp.p).applyMatrix4(L.mesh.matrixWorld);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    const away = m.position.clone().sub(contact);
    const dist = away.length();
    away.normalize();
    const vel = away.multiplyScalar(rand(2, 7) * (1.4 - Math.min(dist, 1.4) * 0.5)).addScaledVector(ballVel, 0.16).add(new THREE.Vector3(0, rand(1.5, 4.5), 0));
    const d = { mesh: m, vel, ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(rand(4, 12)), r: (smp.scale.x + smp.scale.y + smp.scale.z) / 3, kind: 'chunk', letter: L, smp, sleeping: false };
    debris.push(d);
    L.chunks.push(d);
  }
  spawnDust(contact, 16, 1.8);
  sfx.shatter();
  sfx.cheer(1, 2.6);
  crowd.excite(1, 1.5);
  state.shake = Math.max(state.shake, 0.14);
  pop('SHATTERED!', contact, 'big');
  checkWord();
  if (letters.every((l) => !l.alive)) demolish();
}

function demolish() {
  stats.demolished++;
  updateHud();
  state.phase = 'demolished';
  state.phaseT = 0;
  crowd.excite(1.6, 3.5);
  setTimeout(() => {
    sfx.organ();
    sfx.cheer(1.5, 3.5);
  }, 250);
  state.shake = 0.25;
  banner('DEMOLISHED!', stats.demolished === 1 ? 'You knocked down the concept of racism.' : `That's ${stats.demolished} times now.`, 3000);
}

function startRebuild() {
  state.phase = 'rebuilding';
  state.phaseT = 0;
  sfx.rebuild();
  for (const L of letters) {
    for (const d of L.chunks) {
      d.sleeping = true;
      d.rebuild = { from: d.mesh.position.clone(), fromQ: d.mesh.quaternion.clone(), t: -rand(0, 0.6) - L.index * 0.07, dur: rand(1.0, 1.35) };
    }
  }
}

function finishRebuild() {
  for (const L of letters) {
    for (const d of L.chunks) {
      scene.remove(d.mesh);
      debris.splice(debris.indexOf(d), 1);
    }
    resetLetter(L);
    L.flash = 1;
    L.wobble = 0.3;
  }
  state.phase = 'play';
  checkWord();
  pop("IT'S BACK.", new THREE.Vector3(0, PED_H + HOVER + 2.6, WORD_Z), 'big');
  banner('It keeps coming back.', 'Keep throwing.', 2800);
}

// ---------------------------------------------------------------------------
// The tempting pitch: it never does damage. It flies into the word and feeds it, comes back at
// you, cracks the screen, and the game stops on a short reflection.
// ---------------------------------------------------------------------------
const REFLECT_HEAD = ['It came right back at you.', 'That only made it bigger.', 'It fed on that one.'];
const REFLECT_BODY = [
  'Throwing racism at racism only makes more of it.',
  "You can't knock it down by becoming it.",
  'The promise was a lie. Next time, shake it off.',
];
const bez = (a, c, b, k, out) =>
  out.set(
    (1 - k) * (1 - k) * a.x + 2 * (1 - k) * k * c.x + k * k * b.x,
    (1 - k) * (1 - k) * a.y + 2 * (1 - k) * k * c.y + k * k * b.y,
    (1 - k) * (1 - k) * a.z + 2 * (1 - k) * k * c.z + k * k * b.z
  );

function throwTempt(origin) {
  state.busy = true;
  state.heldAppear = -10; // no ball in hand until the reflection is dismissed
  const mesh = makeBall(true);
  mesh.position.copy(origin);
  scene.add(mesh);
  wordGroup.updateMatrixWorld(true);
  const core = wordGroup.localToWorld(new THREE.Vector3(0, 0.85, 0));
  const ctrl = origin.clone().lerp(core, 0.5).add(new THREE.Vector3(rand(-3, 3), 3, 0));
  state.tempt = { mesh, stage: 'out', t: 0, from: origin.clone(), ctrl, to: core };
  sfx.whoosh(0.8);
  sfx.temptThrow();
}

function updateTempt(dt) {
  const T = state.tempt;
  if (!T) return;
  T.t += dt;
  const m = T.mesh;
  if (T.stage === 'out') {
    const k = Math.min(T.t / 0.65, 1);
    bez(T.from, T.ctrl, T.to, k * k, m.position);
    m.rotateY(dt * 30);
    trail(m.position, 0x2a1d14, 0.35, 0.55, 0.6);
    if (k >= 1) {
      m.visible = false;
      feedRacism(T.to);
      Object.assign(T, { stage: 'inside', t: 0 });
    }
  } else if (T.stage === 'inside') {
    if (T.t > 0.55) {
      // it comes back out, bigger, and heads straight for you
      camera.updateMatrixWorld(true);
      const face = camera.localToWorld(new THREE.Vector3(0, 0, -0.45));
      const mid = T.to.clone().lerp(face, 0.5).add(new THREE.Vector3(rand(-1, 1) > 0 ? 4 : -4, 2.2, 0));
      Object.assign(T, { stage: 'back', t: 0, from: T.to.clone(), ctrl: mid, to: face });
      m.visible = true;
      m.scale.setScalar(1.6);
      sfx.whoosh(1);
    }
  } else if (T.stage === 'back') {
    const k = Math.min(T.t / 0.75, 1);
    bez(T.from, T.ctrl, T.to, k * k * k, m.position);
    m.scale.setScalar(1.6 + k * 0.8);
    m.rotateX(dt * 25);
    trail(m.position, 0x2a1d14, 0.5, 0.55, 0.6);
    if (k >= 1) {
      scene.remove(m);
      state.tempt = null;
      crackScreen();
    }
  }
}

function feedRacism(at) {
  // everything heals, anything knocked down snaps back, and it gets bigger and tougher
  state.maxHp = Math.min(state.maxHp + 1, 7);
  state.wordScaleGoal = Math.min(state.wordScaleGoal * 1.13, 1.55);
  for (const L of letters) {
    for (const d of L.chunks) {
      scene.remove(d.mesh);
      const i = debris.indexOf(d);
      if (i >= 0) debris.splice(i, 1);
    }
    resetLetter(L);
    L.feed = 1.6;
    L.wobble = 0.15;
  }
  state.phase = 'play';
  checkWord();
  state.feedPulse = 0.9;
  state.hush = 9;
  crowd.level = 0;
  crowd.hold = 0;
  sfx.silenceCrowd(9);
  sfx.feed();
  spawnDust(at, 14, 2, 0x2a2018);
  state.shake = Math.max(state.shake, 0.12);
  resize(false);
  pop('IT GREW.', at.clone().add(new THREE.Vector3(0, 2.2 * state.wordScaleGoal, 0)), 'dark');
}

function crackScreen() {
  sfx.glass();
  state.shake = 0.3;
  const c = $('crack');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth,
    H = window.innerHeight;
  c.width = W * dpr;
  c.height = H * dpr;
  const ctx = c.getContext('2d');
  ctx.scale(dpr, dpr);
  const cx = W * rand(0.4, 0.6),
    cy = H * rand(0.42, 0.58);
  const maxR = Math.hypot(W, H);
  const radii = [16, 46, 95, 170, 280, 430, 640, 950, 1400].filter((r) => r < maxR * 1.1);
  const rays = 15;
  const pts = [];
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + rand(-0.14, 0.14);
    pts.push(radii.map((r) => [cx + Math.cos(a + rand(-0.06, 0.06)) * r * rand(0.85, 1.15), cy + Math.sin(a + rand(-0.06, 0.06)) * r * rand(0.85, 1.15)]));
  }
  const stroke = (path) => {
    for (const [w, col] of [
      [3.2, 'rgba(0,0,0,0.35)'],
      [1.2, 'rgba(255,255,255,0.85)'],
    ]) {
      ctx.lineWidth = w;
      ctx.strokeStyle = col;
      ctx.beginPath();
      path.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    }
  };
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath();
  ctx.arc(cx, cy, 22, 0, Math.PI * 2);
  ctx.fill();
  pts.forEach((ray) => stroke([[cx, cy], ...ray.slice(0, Math.floor(rand(4, ray.length + 1)))]));
  // the spider-web rings between neighbouring rays
  for (let r = 1; r < Math.min(6, radii.length); r++) {
    for (let i = 0; i < rays; i++) {
      if (Math.random() < 0.3) continue;
      const a = pts[i][r],
        b = pts[(i + 1) % rays][r];
      stroke([a, [(a[0] + b[0]) / 2 + rand(-8, 8), (a[1] + b[1]) / 2 + rand(-8, 8)], b]);
    }
  }
  c.classList.add('show');
  setTimeout(freeze, 380);
}

function freeze() {
  state.frozen = true;
  state.frozenAt = performance.now();
  state.charging = false;
  document.body.classList.remove('charging');
  key.intensity = 1.1;
  $('reflect-head').textContent = pick(REFLECT_HEAD);
  $('reflect-body').textContent = pick(REFLECT_BODY);
  $('reflect').classList.add('show');
  document.body.classList.add('frozen');
}

function resume() {
  if (!state.frozen || performance.now() - state.frozenAt < 900) return;
  state.frozen = false;
  state.busy = false;
  $('reflect').classList.remove('show');
  $('crack').classList.remove('show');
  document.body.classList.remove('frozen');
  state.heldAppear = 0;
  newCall(false);
}

// ---------------------------------------------------------------------------
// Easter eggs: knock out the right letters and the word changes.
//   RA  -> the sun god rises, in sunglasses, and it turns to day
//   RAM -> your throws become balls of RAM sticks
// ---------------------------------------------------------------------------
const sun = new THREE.Group();
// Ra rises inside the ballpark, over the warning track behind the word; the stands hide the sky.
const SUN_SCALE = 0.58;
const SUN_R = 6 * SUN_SCALE;
const SUN_YELLOW = new THREE.Color(0xffd23a);
const SUN_ANGRY = new THREE.Color(0xff4a1c);
let sunBody, smile;
const sunRays = new THREE.Group();
{
  const R = 6;
  const flat = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, fog: false, ...extra });
  sunBody = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 24), flat(0xffd23a));
  sun.add(sunBody);
  const rayMat = flat(0xffad1f, { side: THREE.DoubleSide });
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const sh = new THREE.Shape();
    sh.moveTo(-1, 0);
    sh.lineTo(1, 0);
    sh.lineTo(0, i % 2 ? 3 : 4.6);
    sh.closePath();
    const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), rayMat);
    m.rotation.z = a - Math.PI / 2;
    m.position.set(Math.cos(a) * (R + 0.2), Math.sin(a) * (R + 0.2), -0.6);
    sunRays.add(m);
  }
  sun.add(sunRays);
  const black = flat(0x0c0c12);
  const lens = new THREE.Shape();
  lens.moveTo(-1.75, 0.8);
  lens.lineTo(1.75, 0.8);
  lens.bezierCurveTo(1.75, -0.6, 1.05, -1.35, 0, -1.35);
  lens.bezierCurveTo(-1.05, -1.35, -1.75, -0.6, -1.75, 0.8);
  const lensGeo = new THREE.ShapeGeometry(lens, 16);
  const glint = new THREE.Shape();
  glint.moveTo(-0.9, 0.5);
  glint.lineTo(-0.45, 0.5);
  glint.lineTo(-1.05, -0.5);
  glint.lineTo(-1.35, -0.5);
  glint.closePath();
  const glintMat = flat(0xffffff, { transparent: true, opacity: 0.55 });
  for (const sx of [-1, 1]) {
    const l = new THREE.Mesh(lensGeo, black);
    l.position.set(sx * 1.95, 0.9, R + 0.05);
    sun.add(l);
    const gl = new THREE.Mesh(new THREE.ShapeGeometry(glint), glintMat);
    gl.position.set(sx * 1.95, 0.9, R + 0.07);
    sun.add(gl);
  }
  const bar = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.42, 0.05), black);
  bar.position.set(0, 1.72, R + 0.05);
  sun.add(bar);
  const arc = Math.PI * 0.75;
  smile = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.24, 8, 32, arc), black);
  smile.rotation.z = -Math.PI / 2 - arc / 2;
  smile.position.set(0, 0.2, R + 0.02);
  sun.add(smile);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: 0xffe28a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  glow.scale.set(48, 48, 1);
  glow.position.z = -2;
  sun.add(glow);
  sun.position.set(0, -9, WORD_Z - 9.5);
  sun.scale.setScalar(SUN_SCALE);
  sun.visible = false;
  scene.add(sun);
}
state.sunT = 0;
state.sunUp = false;
state.ram = false;

const easeOutBack = (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2);

function checkWord() {
  const w = letters
    .filter((l) => l.alive)
    .map((l) => l.ch)
    .join('');
  const prev = state.word;
  state.word = w;
  if (w === 'CIS' && prev !== 'CIS') {
    sfx.ramOn();
    banner('CIS', 'Every pitch flies straight now.', 2400);
  }
  state.straight = w === 'CIS';
  if (w === 'R' && prev !== 'R') {
    sfx.ramOn();
    banner('R', 'Your ball is an R now.', 2400);
  }
  if (w !== prev) {
    WORD_MODES[prev]?.exit?.();
    WORD_MODES[w]?.enter?.();
    setHeldLook();
  }
  const ra = w === 'RA';
  if (ra && !state.sunUp) {
    state.sunUp = true;
    state.sunT = 0;
    state.shake = Math.max(state.shake, 0.22);
    sfx.sunrise();
    sfx.cheer(1.4, 3);
    crowd.excite(1.4, 2.5);
    const f = $('flash');
    f.classList.remove('go');
    void f.offsetWidth;
    f.classList.add('go');
    banner('RA!', 'The sun god rises.', 2800);
  } else if (!ra && state.sunUp) {
    state.sunUp = false;
  }
  const ram = w === 'RAM';
  if (ram !== state.ram) {
    state.ram = ram;
    if (ram) {
      sfx.ramOn();
      banner('RAM', 'Now throwing: memory.', 2400);
    }
    setHeldLook();
  }
}

function updateSun(dt) {
  if (state.sunUp) state.sunT = Math.min(1, state.sunT + dt / 0.85);
  else state.sunT = Math.max(0, state.sunT - dt / 1.8);
  const k = state.sunUp ? easeOutBack(state.sunT) : easeInOut(state.sunT);
  const day = clamp(k, 0, 1);
  sun.visible = state.sunT > 0;
  if (sun.visible) {
    sun.position.y = -9 + k * 18;
    sun.lookAt(camera.position);
    sunRays.rotation.z += dt * 0.5;
  }
  state.sunAnger = Math.max(0, (state.sunAnger || 0) - dt / 9);
  const angry = Math.min(1, state.sunAnger * 3);
  sunBody.material.color.copy(SUN_YELLOW).lerp(SUN_ANGRY, angry);
  const arc = Math.PI * 0.75;
  if (angry > 0.5) {
    smile.rotation.z = Math.PI / 2 - arc / 2; // frown
    smile.position.y = -2.7;
  } else {
    smile.rotation.z = -Math.PI / 2 - arc / 2;
    smile.position.y = 0.2;
  }
  const u = skyMesh.material.uniforms;
  for (const n of ['top', 'mid', 'glow']) u[n].value.copy(NIGHT[n]).lerp(DAY[n], day);
  scene.fog.color.copy(NIGHT.fog).lerp(DAY.fog, day);
  stars.material.opacity = 0.7 * (1 - day);
  key.intensity = 3.0 + day * 1.0;
  hemi.intensity = 0.45 + day * 0.9;
}

// ---------------------------------------------------------------------------
// Hit the sun god and a plague of locusts comes for you.
// ---------------------------------------------------------------------------
function checkSun(b) {
  const d = b.pos.distanceTo(sun.position);
  if (d > SUN_R + b.r) return;
  const n = tmpV2.copy(b.pos).sub(sun.position).normalize();
  b.pos.copy(sun.position).addScaledVector(n, SUN_R + b.r + 0.01);
  const vn = b.vel.dot(n);
  if (vn < 0) b.vel.addScaledVector(n, -1.4 * vn);
  b.live = false; // it bounces off and falls; balls are never removed
  b.didHit = true;
  if (state.plague) return;
  state.sunAnger = 1;
  sfx.sunHit();
  pop('YOU HIT RA.', sun.position, 'dark');
  setTimeout(startPlague, 700);
}

const LOCUSTS = 520;
const locustBody = new THREE.InstancedMesh(
  new THREE.CapsuleGeometry(0.055, 0.24, 3, 6).rotateX(Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: 0x5d5a22, roughness: 0.7 }),
  LOCUSTS
);
const wingGeo = new THREE.PlaneGeometry(0.26, 0.09).rotateX(-Math.PI / 2).translate(0.13, 0.03, -0.02);
const locustWings = new THREE.InstancedMesh(wingGeo, new THREE.MeshStandardMaterial({ color: 0xd8cfa0, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }), LOCUSTS * 2);
for (const m of [locustBody, locustWings]) {
  m.frustumCulled = false;
  m.visible = false;
  scene.add(m);
}
const bugs = Array.from({ length: LOCUSTS }, () => ({
  p: new THREE.Vector3(),
  v: new THREE.Vector3(),
  off: new THREE.Vector3(),
  delay: 0,
  phase: rand(0, 6.28),
  flap: rand(38, 55),
}));
const bugM = new THREE.Matrix4();
const bugQ = new THREE.Quaternion();
const bugS = new THREE.Vector3();
const flapQ = new THREE.Quaternion();
const Z_AXIS = new THREE.Vector3(0, 0, 1);
const desired = new THREE.Vector3();
const goal = new THREE.Vector3();
const BUG_SVG =
  '<svg viewBox="0 0 64 40" width="64" height="40"><g fill="none" stroke="#2c2a12" stroke-width="2.2" stroke-linecap="round"><path d="M22 24 L11 8 L3 31"/><path d="M27 25 L21 37"/><path d="M35 25 L39 37"/><path d="M52 13 Q58 3 63 5"/><path d="M52 13 Q61 9 63 14"/></g><ellipse cx="31" cy="21" rx="20" ry="7" fill="#6f6a2c"/><ellipse cx="51" cy="16" rx="7" ry="6" fill="#5c5823"/><circle cx="54" cy="14" r="1.9" fill="#111"/><path d="M13 17 Q31 2 47 14 Q30 11 13 17Z" fill="rgba(225,215,165,.6)" stroke="#5c5823"/></svg>';

function startPlague() {
  state.plague = { t: 0, landed: 0, nextLand: 1.6 };
  for (const b of bugs) {
    b.p.copy(sun.position).add(tmpV.randomDirection().multiplyScalar(SUN_R * rand(0.6, 1)));
    b.v.set(0, 0, 0);
    b.off.set(rand(-2.2, 2.2), rand(-1.2, 1.2), -rand(1.3, 4.5));
    b.delay = rand(0, 1.1);
  }
  locustBody.visible = locustWings.visible = true;
  sfx.swarm(10);
  crowd.excite(1.3, 6);
  banner('LOCUSTS!', 'Never hit the sun god.', 3200);
}

function updatePlague(dt) {
  const P = state.plague;
  if (!P) return;
  P.t += dt;
  const leaving = P.t > 8;
  camera.updateMatrixWorld(true);
  for (let i = 0; i < LOCUSTS; i++) {
    const b = bugs[i];
    if (P.t < b.delay) {
      bugM.makeScale(0, 0, 0);
      locustBody.setMatrixAt(i, bugM);
      locustWings.setMatrixAt(i * 2, bugM);
      locustWings.setMatrixAt(i * 2 + 1, bugM);
      continue;
    }
    // swarm around a point in front of the player's face; when leaving, scatter up and away
    if (leaving) goal.copy(b.p).add(tmpV.set(Math.sin(b.phase) * 20, 30, -20));
    else {
      tmpV.copy(b.off);
      tmpV.x += Math.sin(P.t * 3 + b.phase) * 0.35;
      tmpV.y += Math.cos(P.t * 2.6 + b.phase) * 0.25;
      goal.copy(camera.localToWorld(tmpV));
    }
    const far = b.p.distanceTo(camera.position);
    const speed = far > 6 ? 46 : 9;
    desired.copy(goal).sub(b.p).normalize().multiplyScalar(speed);
    desired.x += rand(-6, 6);
    desired.y += rand(-6, 6);
    desired.z += rand(-6, 6);
    b.v.lerp(desired, 1 - Math.exp(-(far > 6 ? 3 : 6) * dt));
    b.p.addScaledVector(b.v, dt);
    // far-off locusts are drawn larger so the swarm reads as a dark cloud
    const sc = clamp(far / 9, 0.4, 5);
    bugQ.setFromRotationMatrix(bugM.lookAt(b.p, tmpV2.copy(b.p).add(b.v), UP));
    bugM.compose(b.p, bugQ, bugS.setScalar(sc));
    locustBody.setMatrixAt(i, bugM);
    const flap = Math.sin(P.t * b.flap + b.phase) * 0.9;
    bugM.compose(b.p, tmpQ.copy(bugQ).multiply(flapQ.setFromAxisAngle(Z_AXIS, flap)), bugS.setScalar(sc));
    locustWings.setMatrixAt(i * 2, bugM);
    bugM.compose(b.p, tmpQ.copy(bugQ).multiply(flapQ.setFromAxisAngle(Z_AXIS, Math.PI - flap)), bugS.setScalar(sc));
    locustWings.setMatrixAt(i * 2 + 1, bugM);
  }
  locustBody.instanceMatrix.needsUpdate = true;
  locustWings.instanceMatrix.needsUpdate = true;

  // they land on your screen and crawl around
  if (!leaving && P.t > P.nextLand && P.landed < 70) {
    P.nextLand = P.t + rand(0.03, 0.09);
    P.landed++;
    const el = document.createElement('div');
    el.className = 'bug';
    el.innerHTML = BUG_SVG;
    el.style.left = rand(-2, 98) + 'vw';
    el.style.top = rand(-2, 96) + 'vh';
    el.style.setProperty('--r', rand(0, 360) + 'deg');
    el.style.setProperty('--s', rand(0.8, 1.8));
    el.style.animationDelay = '0s, ' + rand(0, 0.4) + 's';
    $('bugs').appendChild(el);
    sfx.tick();
    state.shake = Math.max(state.shake, 0.03);
  }
  if (P.t > 1.6 && !leaving) state.shake = Math.max(state.shake, 0.02);
  if (leaving && !P.left) {
    P.left = true;
    for (const el of $('bugs').children) {
      el.style.setProperty('--dx', rand(-60, 60) + 'vw');
      el.style.setProperty('--dy', -rand(40, 90) + 'vh');
      el.classList.add('off');
    }
    setTimeout(() => ($('bugs').innerHTML = ''), 1400);
  }
  if (P.t > 11) {
    state.plague = null;
    locustBody.visible = locustWings.visible = false;
  }
}

// ---------------------------------------------------------------------------
// Hidden words. Knock out letters until only these are standing (in order) and the game changes.
// RA, RAM, CIS and R are handled in checkWord(); everything below is the second batch.
// ---------------------------------------------------------------------------
const RC_SPEED = 11;
const CM_SCALE = 0.15;
const v3 = () => new THREE.Vector3();
const chirp = () => sfx.ramOn();
const show = (id, on) => $(id).classList.toggle('on', on);

// --- AIM: a dotted preview of exactly where the called pitch will go ---
const AIM_N = 170;
const aimGeo = new THREE.BufferGeometry();
aimGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(AIM_N * 3), 3));
const aimDots = new THREE.Points(aimGeo, new THREE.PointsMaterial({ map: softDot, color: 0x9dffc4, size: 8, sizeAttenuation: false, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending }));
aimDots.frustumCulled = false;
aimDots.visible = false;
scene.add(aimDots);
const aimO = v3(),
  aimT = v3(),
  aimV = v3();
function updateAimLine() {
  const on = state.word === 'AIM' && !state.busy && !state.frozen && state.call !== 'racist' && state.heldAppear > 0.9;
  aimDots.visible = on;
  if (!on) return;
  held.updateMatrixWorld(true);
  held.getWorldPosition(aimO);
  aimPoint(aimNdc, aimT);
  const { vel, brk } = launchFor(state.charging ? state.power : 1, aimT, aimO);
  aimV.copy(vel);
  const p = aimO.clone();
  const arr = aimGeo.attributes.position.array;
  let n = 0,
    t = 0;
  const h = 0.005;
  for (; n < AIM_N; n++) {
    arr[n * 3] = p.x;
    arr[n * 3 + 1] = p.y;
    arr[n * 3 + 2] = p.z;
    for (let k = 0; k < 2; k++) {
      t += h;
      aimV.y -= G * h;
      aimV.addScaledVector(brk.right, brk.kx * Math.pow(Math.min(t / brk.T, 1.8), brk.nx) * h);
      aimV.y += brk.ky * Math.pow(Math.min(t / brk.T, 1.8), brk.ny) * h;
      p.addScaledVector(aimV, h);
    }
    if (p.y < 0 || p.z < aimT.z - 0.05) {
      n++;
      break;
    }
  }
  aimGeo.setDrawRange(0, n);
  aimGeo.attributes.position.needsUpdate = true;
}

// --- RC: the ball flies slowly and steers toward wherever you point ---
const rcPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const rcGoalV = v3();
function rcTarget(b) {
  rcPlane.constant = -(WORD_Z + 0.45);
  if (b.pos.z < WORD_Z + 0.7) return null; // past the word: keep going straight
  raycaster.setFromCamera(aimNdc, camera);
  return raycaster.ray.intersectPlane(rcPlane, rcGoalV);
}

// --- RIM: a hoop drops onto the plinth ---
const hoop = new THREE.Group();
hoop.ready = false;
hoop.k = 0;
const RIM_R = 0.5;
const hoopBoard = new THREE.Box3();
{
  const orange = new THREE.MeshStandardMaterial({ color: 0xe0561c, roughness: 0.4, metalness: 0.6 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.3 });
  const red = new THREE.MeshStandardMaterial({ color: 0xc8202a, roughness: 0.5 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x555b66, roughness: 0.5, metalness: 0.6 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(RIM_R, 0.035, 8, 40).rotateX(Math.PI / 2), orange);
  rim.castShadow = true;
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.25, 0.06), white);
  board.position.set(0, 0.45, -0.62);
  board.castShadow = true;
  const sq = (w, hh, x, y) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, hh, 0.02), red);
    m.position.set(x, y, -0.585);
    hoop.add(m);
  };
  sq(0.62, 0.04, 0, 0.42);
  sq(0.62, 0.04, 0, 0.06);
  sq(0.04, 0.4, -0.29, 0.24);
  sq(0.04, 0.4, 0.29, 0.24);
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.6), orange);
  bracket.position.set(0, 0, -0.31);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 10), steel);
  pole.name = 'pole';
  const net = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2,
      b = ((i + 1.5) / 14) * Math.PI * 2;
    net.push(Math.cos(a) * RIM_R, 0, Math.sin(a) * RIM_R, Math.cos(b) * 0.3, -0.5, Math.sin(b) * 0.3);
    net.push(Math.cos(b) * RIM_R, 0, Math.sin(b) * RIM_R, Math.cos(a + 0.3) * 0.3, -0.5, Math.sin(a + 0.3) * 0.3);
  }
  const netGeo = new THREE.BufferGeometry();
  netGeo.setAttribute('position', new THREE.Float32BufferAttribute(net, 3));
  const netMesh = new THREE.LineSegments(netGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }));
  netMesh.name = 'net';
  hoop.add(rim, board, bracket, pole, netMesh);
  hoop.visible = false;
  scene.add(hoop);
}
const easeOutBounce = (x) => {
  const n = 7.5625,
    d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
  return n * (x -= 2.625 / d) * x + 0.984375;
};
const hoopHome = v3();
function placeHoop() {
  // between where the A and C stood
  const x = ((letters[1].rest.x + letters[2].rest.x) / 2) * state.wordScaleGoal;
  hoopHome.set(x, PED_H + 4.3, WORD_Z + 0.5);
  const pole = hoop.getObjectByName('pole');
  const top = -0.175,
    bottom = PED_H - hoopHome.y;
  pole.scale.y = top - bottom;
  pole.position.set(0, (top + bottom) / 2, -0.72);
}
function updateHoop(dt) {
  const want = state.word === 'RIM';
  hoop.k = clamp(hoop.k + (want ? dt / 0.9 : -dt / 0.7), 0, 1);
  hoop.visible = hoop.k > 0;
  hoop.ready = want && hoop.k >= 1;
  if (!hoop.visible) return;
  const drop = want ? 1 - easeOutBounce(hoop.k) : 1 - easeInOut(hoop.k);
  hoop.position.copy(hoopHome).add(tmpV.set(0, drop * 24, 0));
  const net = hoop.getObjectByName('net');
  hoop.netSwish = Math.max(0, (hoop.netSwish || 0) - dt * 2.5);
  net.scale.y = 1 + Math.sin(hoop.netSwish * 18) * 0.25 * hoop.netSwish;
  hoopBoard.setFromCenterAndSize(tmpV.copy(hoop.position).add(tmpV2.set(0, 0.45, -0.62)), tmpV2.set(1.9, 1.25, 0.06));
}
function hoopCollide(b) {
  const c = hoop.position;
  if (collideBox(b.pos, b.vel, b.r, hoopBoard, 0.55, 0.9)) {
    if (b.live) pop('OFF THE GLASS!', b.pos);
    b.live = false;
    b.didHit = true;
    b.touched = true;
  }
  const dx = b.pos.x - c.x,
    dz = b.pos.z - c.z;
  const hd = Math.hypot(dx, dz);
  if (hd > 1e-4) {
    const cp = tmpV.set(c.x + (dx / hd) * RIM_R, c.y, c.z + (dz / hd) * RIM_R);
    const d = b.pos.distanceTo(cp);
    if (d < b.r + 0.035) {
      const n = tmpV2.copy(b.pos).sub(cp).divideScalar(d || 1);
      b.pos.copy(cp).addScaledVector(n, b.r + 0.036);
      const vn = b.vel.dot(n);
      if (vn < 0) {
        b.vel.addScaledVector(n, -1.6 * vn);
        if (-vn > 1) sfx.clank();
      }
      b.live = false;
      b.didHit = true;
      b.touched = true;
    }
  }
  if (b.prevY > c.y && b.pos.y <= c.y && hd < RIM_R - b.r * 0.5) {
    state.points = (state.points || 0) + 2;
    hoop.netSwish = 1;
    sfx.swish();
    sfx.cheer(0.9, 2);
    crowd.excite(1, 0.8);
    pop(b.touched ? `BUCKET! ${state.points} PTS` : `NOTHING BUT NET! ${state.points} PTS`, c, 'big');
    b.didHit = true;
    b.touched = true;
  }
  b.prevY = b.pos.y;
}

// --- AC: snow, frost and your breath ---
const SNOW_N = 1600;
const snowGeo = new THREE.BufferGeometry();
{
  const a = new Float32Array(SNOW_N * 3);
  for (let i = 0; i < SNOW_N; i++) a.set([rand(-24, 24), rand(0, 18), rand(WORD_Z - 24, WORD_Z + 30)], i * 3);
  snowGeo.setAttribute('position', new THREE.BufferAttribute(a, 3));
}
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ map: softDot, color: 0xffffff, size: 0.16, transparent: true, opacity: 0, depthWrite: false }));
snow.frustumCulled = false;
snow.visible = false;
scene.add(snow);
function updateSnow(dt) {
  state.acK = clamp((state.acK || 0) + (state.word === 'AC' ? dt / 2.5 : -dt / 1.5), 0, 1);
  snow.visible = state.acK > 0.01;
  snow.material.opacity = 0.9 * state.acK;
  $('frost').style.opacity = (state.acK * 0.95).toFixed(3);
  if (!snow.visible) return;
  const a = snowGeo.attributes.position.array;
  for (let i = 0; i < SNOW_N; i++) {
    a[i * 3 + 1] -= (1 + (i % 7) * 0.18) * dt;
    a[i * 3] += Math.sin(state.t * 0.8 + i) * 0.4 * dt;
    if (a[i * 3 + 1] < 0) a[i * 3 + 1] = 18;
  }
  snowGeo.attributes.position.needsUpdate = true;
  if (state.word === 'AC') {
    state.breathT = (state.breathT || 0) + dt;
    if (state.breathT > 3.2) {
      state.breathT = 0;
      camera.updateMatrixWorld(true);
      spawnDust(camera.localToWorld(v3().set(0, -0.32, -0.9)), 4, 0.45, 0xe8f2ff);
    }
  }
}

// --- AM: a radio announcer calls the game ---
const CALL_THROW = ["Here's the windup... and the {p}!", 'Set, and a {p} on the way.', 'The {p}... here it comes.', 'Checks the sign: {p}.'];
const CALL_HIT = ['Right on the screws! The {l} is rattled.', 'Smacked the {l}! What a pitch.', "Square on the {l}, and it's wobbling, folks."];
const CALL_KILL = ['The {l} is GONE! I have never seen anything like it.', 'Down goes the {l}! Down goes the {l}!', "Folks, the {l} has left the building."];
const CALL_MISS = ['Way outside. Ball one.', 'In the dirt, and the plinth takes another one.', 'High and wide. The crowd groans.', 'Just missed! So close.'];
function announce(text) {
  if (state.word !== 'AM') return;
  const el = $('radio-text');
  el.textContent = text;
  el.classList.remove('type');
  void el.offsetWidth;
  el.classList.add('type');
}

// --- ASM: the game compiles to assembly ---
let asmAddr = 0x401000;
function asmLog(...lines) {
  if (state.word !== 'ASM') return;
  const box = $('asm-lines');
  for (const line of lines) {
    const row = document.createElement('div');
    row.textContent = '0x' + asmAddr.toString(16).toUpperCase().padStart(8, '0') + '  ' + line;
    asmAddr += Math.floor(rand(2, 7));
    box.appendChild(row);
  }
  while (box.children.length > 16) box.firstChild.remove();
}

// --- C: a playable C ---
const C_SCALE = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];
const C_NAMES = 'CDEFGABCDEFGABC';
function playC(L, local, contact) {
  const i = clamp(Math.round(((local.y + L.size.y / 2) / L.size.y) * 14), 0, 14);
  sfx.note(C_SCALE[i]);
  L.flash = 0.6;
  L.wobble = 0.12;
  pop(C_NAMES[i] + (i >= 7 ? "'" : ''), contact, 'good');
}

// --- I: the stadium empties ---
const spot = new THREE.SpotLight(0xfff0d0, 0, 40, 0.22, 0.6, 0);
spot.position.set(0, 16, WORD_Z + 6);
scene.add(spot, spot.target);

// Throw / hit / miss hooks used by AM, ASM and RC.
function onThrowWord(P, power, rc) {
  if (rc) {
    sfx.rcWhine();
    popAt('STEER IT!', window.innerWidth / 2, window.innerHeight * 0.6, 'good');
  }
  announce(pick(CALL_THROW).replaceAll('{p}', P.name.toLowerCase()));
  asmLog(`mov   eax, ${Math.round(power * 100)}        ; power`, `call  throw_${state.call}`);
}
function onHitWord(L, killed) {
  announce(pick(killed ? CALL_KILL : CALL_HIT).replaceAll('{l}', L.ch));
  asmLog(killed ? `call  shatter          ; ${L.ch} is gone` : `dec   byte [${L.ch}.hp]`);
}
function onMissWord() {
  announce(pick(CALL_MISS));
  asmLog('jmp   .miss');
}

const WORD_MODES = {
  AIM: { enter: () => (chirp(), banner('AIM', 'Aim assist enabled.', 2400)) },
  RC: { enter: () => (chirp(), banner('RC', 'Remote control. Steer it in flight.', 2400)) },
  AI: {
    enter: () => {
      chirp();
      banner('AI', "Sit back. It's got this.", 2600);
      state.autoT = -1.5;
      state.call = 'fastball';
      renderSign();
    },
  },
  CM: { enter: () => (chirp(), banner('CM', 'The ball is one centimeter now.', 2400)) },
  RIM: {
    enter: () => {
      placeHoop();
      chirp();
      banner('RIM', 'Hoop incoming.', 2200);
      setTimeout(() => sfx.bounce(9, true), 450);
    },
  },
  AC: {
    enter: () => {
      chirp();
      banner('AC', 'Someone cranked the air conditioning.', 2600);
      sfx.drone('ac', true);
    },
    exit: () => sfx.drone('ac', false),
  },
  AM: {
    enter: () => {
      sfx.setRadio(true);
      banner('AM', 'Now on AM radio.', 2400);
      show('radio', true);
      $('radio-text').textContent = "...and we're back, live from the ballpark.";
    },
    exit: () => {
      sfx.setRadio(false);
      show('radio', false);
    },
  },
  ASM: {
    enter: () => {
      chirp();
      document.body.classList.add('asm');
      show('asm', true);
      $('asm-lines').innerHTML = '';
      asmLog('section .text', 'global  _start', '_start:', 'call  load_racism', 'cmp   [letters], 3');
      banner('ASM', 'Compiling to assembly.', 2400);
    },
    exit: () => {
      document.body.classList.remove('asm');
      show('asm', false);
    },
  },
  RACI: {
    enter: () => {
      chirp();
      banner('RACI', "Let's align on ownership.", 2400);
      show('raci', true);
    },
    exit: () => show('raci', false),
  },
  ISM: {
    enter: () => {
      sfx.sadTrombone();
      show('bubble', true);
    },
    exit: () => show('bubble', false),
  },
  I: {
    enter: () => {
      for (const m of crowd.meshes) m.visible = false;
      sfx.silenceCrowd(1e5);
      sfx.drone('wind', true);
      show('alone', true);
    },
    exit: () => {
      for (const m of crowd.meshes) m.visible = true;
      sfx.restoreCrowd();
      sfx.drone('wind', false);
      show('alone', false);
    },
  },
  C: { enter: () => (chirp(), banner('C', 'Play it softly.', 2400)) },
};

function updateWords(dt) {
  const w = state.word;
  updateAimLine();
  updateHoop(dt);
  updateSnow(dt);

  // AI throws full-power heaters by itself
  if (w === 'AI' && !state.busy && !state.frozen && state.phase === 'play') {
    state.autoT += dt;
    const alive = letters.filter((l) => l.alive);
    if (state.autoT > 1.3 && alive.length) {
      state.autoT = 0;
      const L = pick(alive);
      const smp = pick(L.samples);
      state.call = 'fastball';
      state.heldAppear = 1;
      throwBall(1, L.mesh.localToWorld(v3().set(smp.p.x, smp.p.y, L.front)));
    }
  }

  // ISM shrinks, huddles together and blushes
  const ism = w === 'ISM';
  const alive = letters.filter((l) => l.alive);
  const mean = alive.reduce((s, l) => s + l.rest.x, 0) / Math.max(alive.length, 1);
  for (const L of letters) {
    const k = 1 - Math.exp(-3 * dt);
    L.mScale = (L.mScale ?? 1) + ((ism ? 0.55 : 1) - (L.mScale ?? 1)) * k;
    L.mOff = (L.mOff || 0) + ((ism ? (mean - L.rest.x) * 0.45 : 0) - (L.mOff || 0)) * k;
    L.blush = (L.blush || 0) + ((ism ? 1 : 0) - (L.blush || 0)) * k;
  }
  if (ism) {
    const p = wordGroup.localToWorld(v3().set(mean, 1.6, 0)).project(camera);
    const b = $('bubble');
    b.style.left = ((p.x + 1) / 2) * window.innerWidth + 'px';
    b.style.top = ((1 - p.y) / 2) * window.innerHeight + 'px';
  }

  // I: lights down, one spotlight
  state.iK = clamp((state.iK || 0) + (w === 'I' ? dt / 2 : -dt / 1), 0, 1);
  if (state.iK > 0) {
    key.intensity *= 1 - 0.75 * state.iK;
    hemi.intensity *= 1 - 0.7 * state.iK;
    spot.intensity = 3.2 * state.iK;
    const I = letters[3];
    I.mesh.getWorldPosition(spot.target.position);
  } else spot.intensity = 0;
}

// ===========================================================================
// Random events. Every so often one of five modes takes over for a little while.
// ===========================================================================
const EVENTS = {
  sandwich: { title: 'SANDWICH MODE', sub: '', dur: 25 },
  twosandwich: { title: 'TWO SANDWICHES MODE', sub: '', dur: 25 },
  francis: { title: 'DISCOUNT FRANCIS', sub: 'Who knows.', dur: 22 },
  mayor: { title: 'I LOVE YOU MAYOR STINGRAY', sub: 'We all love him.', dur: 22 },
  wouter: { title: 'WOUTER DE BACKER', sub: 'He hates his name.', dur: 40 },
};
state.evt = null;
state.evtNext = rand(30, 45);
state.evtLast = null;
const evtIs = (n) => state.evt?.name === n;

function startEvent(name, opts = {}) {
  if (state.evt) endEvent();
  const E = EVENTS[name];
  state.evt = { name, t: 0, dur: E.dur, ...opts };
  state.evtLast = name;
  banner(E.title, E.sub, 2800);
  $('evt-name').textContent = E.title;
  $('evt').classList.add('on');
  EVENT_FX[name].enter();
  setHeldLook();
}
function endEvent() {
  const e = state.evt;
  if (!e) return;
  state.evt = null;
  EVENT_FX[e.name].exit();
  $('evt').classList.remove('on');
  state.evtNext = rand(40, 75);
  setHeldLook();
}
function updateEvents(dt) {
  if (state.frozen || state.busy) return;
  const e = state.evt;
  if (!e) {
    state.evtNext -= dt;
    if (state.evtNext <= 0) startEvent(pick(Object.keys(EVENTS).filter((n) => n !== state.evtLast && (!EVENTS[n].ok || EVENTS[n].ok()))));
  } else {
    e.t += dt;
    $('evt-time').textContent = Math.max(0, Math.ceil(e.dur - e.t));
    if (e.t >= e.dur) endEvent();
  }
  for (const k in EVENT_FX) EVENT_FX[k].update?.(dt);
}

// --- Sandwich and Two Sandwiches: throw sandwiches that splat into pieces that stay ---
const breadShape = new THREE.Shape();
breadShape.moveTo(-0.2, -0.19);
breadShape.lineTo(0.2, -0.19);
breadShape.lineTo(0.2, 0.06);
breadShape.bezierCurveTo(0.26, 0.2, 0.12, 0.25, 0, 0.23);
breadShape.bezierCurveTo(-0.12, 0.25, -0.26, 0.2, -0.2, 0.06);
breadShape.closePath();
const breadGeo = new THREE.ExtrudeGeometry(breadShape, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 10 })
  .rotateX(-Math.PI / 2)
  .translate(0, -0.0225, 0.02);
const breadMats = [new THREE.MeshStandardMaterial({ color: 0xf0d69a, roughness: 0.95 }), new THREE.MeshStandardMaterial({ color: 0xb06d2c, roughness: 0.8 })];
const wavyDisc = (r, waves, amp) => {
  const s = new THREE.Shape();
  for (let i = 0; i <= 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const rr = r + Math.sin(a * waves) * amp;
    i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  return new THREE.ExtrudeGeometry(s, { depth: 0.01, bevelEnabled: false }).rotateX(-Math.PI / 2);
};
const lettuceGeo = wavyDisc(0.25, 14, 0.025);
const hamGeo = wavyDisc(0.21, 7, 0.012);
const cheeseGeo = new THREE.BoxGeometry(0.36, 0.014, 0.36);
const tomatoGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.022, 20);
const lettuceMat = new THREE.MeshStandardMaterial({ color: 0x6ab83f, roughness: 0.7 });
const hamMat = new THREE.MeshStandardMaterial({ color: 0xe9919e, roughness: 0.6 });
const cheeseMat = new THREE.MeshStandardMaterial({ color: 0xf4c430, roughness: 0.5 });
const tomatoMat = new THREE.MeshStandardMaterial({ color: 0xd93a2b, roughness: 0.4 });
function makeSandwich(decks = 1) {
  const g = new THREE.Group();
  let y = 0;
  const add = (geo, mat, h, rotY = 0, x = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y + h / 2, z);
    m.rotation.y = rotY;
    m.castShadow = true;
    g.add(m);
    return m;
  };
  add(breadGeo, breadMats, 0.069);
  y += 0.069;
  for (let d = 0; d < decks; d++) {
    add(cheeseGeo, cheeseMat, 0.014, Math.PI / 4);
    y += 0.014;
    add(hamGeo, hamMat, 0.01, rand(0, 6));
    y += 0.01;
    add(lettuceGeo, lettuceMat, 0.01, rand(0, 6));
    y += 0.01;
    add(tomatoGeo, tomatoMat, 0.022, 0, 0.08, 0.03);
    add(tomatoGeo, tomatoMat, 0.022, 0, -0.08, -0.04);
    y += 0.022;
    add(breadGeo, breadMats, 0.069);
    y += 0.069;
  }
  for (const m of g.children) m.position.y -= y / 2;
  return g;
}
const SANDWICH_R = 0.22;
for (const k of ['sandwich', 'sandwich2']) {
  heldLooks[k] = makeProjectile(k);
  heldLooks[k].scale.setScalar(k === 'sandwich2' ? 1.15 : 0.85);
  heldLooks[k].traverse((o) => (o.castShadow = false));
  heldLooks[k].visible = false;
  held.add(heldLooks[k]);
}
// Lines from a real sandwich wrapper, popped on every splat.
const WRAPPER_LINES = ['and friends to eat eggs said', 'festival egg said the life continue to', 'eat egg age of only the', 'reincarnation hopes the child to', 'eat 1sixty longevity'];
function popWrap(text, worldPos) {
  const v = tmpV.copy(worldPos).project(camera);
  const el = document.createElement('div');
  el.className = 'pop wrap';
  el.textContent = text;
  el.style.left = clamp(((v.x + 1) / 2) * window.innerWidth, 120, window.innerWidth - 120) + 'px';
  el.style.top = clamp(((1 - v.y) / 2) * window.innerHeight, 80, window.innerHeight - 160) + 'px';
  $('pops').appendChild(el);
  setTimeout(() => el.remove(), 2600);
}
function splatSandwich(b) {
  b.splatted = true;
  b.rest = true;
  b.mesh.visible = false;
  b.mesh.updateMatrixWorld(true);
  const big = b.kind === 'sandwich2';
  const p = new THREE.Vector3(),
    q = new THREE.Quaternion(),
    s = new THREE.Vector3();
  for (const child of b.mesh.children) {
    child.matrixWorld.decompose(p, q, s);
    const m = new THREE.Mesh(child.geometry, child.material);
    m.position.copy(p);
    m.quaternion.copy(q);
    m.scale.copy(s);
    m.castShadow = true;
    scene.add(m);
    if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
    const half = (child.geometry.boundingBox.max.y - child.geometry.boundingBox.min.y) / 2;
    const vel = b.vel.clone().multiplyScalar(0.35).add(new THREE.Vector3(rand(-2.5, 2.5), rand(1.5, 4.5), rand(-2, 2)).multiplyScalar(big ? 1.5 : 1));
    // the pieces stay where they land, like the balls
    debris.push({ mesh: m, vel, ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(rand(3, 9)), r: Math.max(0.012, half * s.y), kind: 'food', sleeping: false });
  }
  spawnDust(b.pos, big ? 14 : 7, big ? 1.6 : 1, 0xfff1c8);
  sfx.splat(big);
  const at = b.pos.clone();
  popWrap(pick(WRAPPER_LINES), at);
  if (big) setTimeout(() => popWrap(pick(WRAPPER_LINES), at.add(tmpV2.set(0, 0.9, 0))), 280);
}

// --- Discount Francis: a cardboard cutout, and everything is 50% off ---
const francis = new THREE.Group();
francis.k = 0;
francis.fall = 0;
francis.fallT = 99;
{
  // A photo of a guy, printed on corrugated cardboard: render a person once, then mount the print.
  const W = 512,
    H = 1024;
  const print = document.createElement('canvas');
  print.width = W;
  print.height = H;
  const pctx = print.getContext('2d');
  {
    const guy = makeHuman({ skin: 0xe2b48c, shirt: 0x2f8f8a, sleeves: 'long', pants: 0xc9b48a, hair: 0x5a3a22, hairStyle: 'side', mood: 'happy', collar: true });
    guy.arms[1].rotation.set(-0.35, 0, 0.55);
    guy.elbows[1].rotation.x = -1.9;
    guy.head.rotation.y = 0.1;
    const studio = new THREE.Scene();
    studio.add(guy.root, new THREE.HemisphereLight(0xffffff, 0x8a8070, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(2, 3, 5);
    studio.add(sun);
    const cam = new THREE.OrthographicCamera(-0.62, 0.62, 2.36, -0.12, 0.1, 20);
    cam.position.set(0, 0, 6);
    const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4 });
    rt.texture.colorSpace = THREE.SRGBColorSpace;
    const prevClear = renderer.getClearAlpha();
    renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(rt);
    renderer.clear();
    renderer.render(studio, cam);
    const px = new Uint8Array(W * H * 4);
    renderer.readRenderTargetPixels(rt, 0, 0, W, H, px);
    renderer.setRenderTarget(null);
    renderer.setClearColor(0x000000, prevClear);
    rt.dispose();
    const img = pctx.createImageData(W, H);
    for (let y = 0; y < H; y++) img.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
    pctx.putImageData(img, 0, 0);
  }
  // a white border around the figure, like a die-cut standee
  const cut = document.createElement('canvas');
  cut.width = W;
  cut.height = H;
  const cctx = cut.getContext('2d');
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) cctx.drawImage(print, Math.cos(a) * 9, Math.sin(a) * 9);
  cctx.globalCompositeOperation = 'source-in';
  cctx.fillStyle = '#f4f1ea';
  cctx.fillRect(0, 0, W, H);
  cctx.globalCompositeOperation = 'source-over';
  cctx.drawImage(print, 0, 0);
  // the name tag and the discount sticker
  cctx.fillStyle = '#ffffff';
  cctx.fillRect(285, 300, 92, 40);
  cctx.fillStyle = '#111';
  cctx.font = 'bold 21px system-ui, sans-serif';
  cctx.textAlign = 'center';
  cctx.fillText('FRANCIS', 331, 327);
  cctx.fillStyle = '#ff7a1a';
  cctx.beginPath();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2,
      rr = i % 2 ? 46 : 60;
    cctx.lineTo(180 + Math.cos(a) * rr, 380 + Math.sin(a) * rr);
  }
  cctx.fill();
  cctx.fillStyle = '#fff';
  cctx.font = 'bold 19px system-ui, sans-serif';
  cctx.fillText('DISCOUNT', 180, 387);
  const tex = new THREE.CanvasTexture(cut);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  // the back is plain cardboard, cut to the same shape
  const alpha = document.createElement('canvas');
  alpha.width = W;
  alpha.height = H;
  const actx = alpha.getContext('2d');
  actx.drawImage(cut, 0, 0);
  actx.globalCompositeOperation = 'source-in';
  actx.fillStyle = '#fff';
  actx.fillRect(0, 0, W, H);
  actx.globalCompositeOperation = 'destination-over';
  actx.fillStyle = '#000';
  actx.fillRect(0, 0, W, H);
  const alphaTex = new THREE.CanvasTexture(alpha);
  const fw = 1.24 * 1.15,
    fh = 2.48 * 1.15;
  const card = new THREE.Mesh(new THREE.PlaneGeometry(fw, fh), new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, roughness: 0.7 }));
  card.position.set(0, fh / 2 - 0.14, 0.006);
  card.castShadow = true;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(fw, fh), new THREE.MeshStandardMaterial({ map: T('cardboard_c.jpg', { srgb: true }), normalMap: T('cardboard_n.jpg'), alphaMap: alphaTex, alphaTest: 0.5, roughness: 0.9, side: THREE.BackSide }));
  back.position.copy(card.position);
  back.position.z = -0.006;
  back.castShadow = true;
  const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.3, 0.012), new THREE.MeshStandardMaterial({ map: T('cardboard_c.jpg', { srgb: true }), roughness: 0.9 }));
  strut.position.set(0, 0.62, -0.28);
  strut.rotation.x = -0.42;
  francis.add(back);
  francis.add(card, strut);
  francis.visible = false;
  scene.add(francis);
}
const tagTex = canvasTex(256, 128, (ctx, w, h) => {
  ctx.fillStyle = '#d8232a';
  ctx.beginPath();
  ctx.moveTo(40, 8);
  ctx.lineTo(w - 8, 8);
  ctx.lineTo(w - 8, h - 8);
  ctx.lineTo(40, h - 8);
  ctx.lineTo(8, h / 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(34, h / 2, 8, 0, 7);
  ctx.fill();
  ctx.font = 'bold 50px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('50% OFF', 148, 82);
});
const priceTags = [];
const FRANCIS_X = 4.6,
  FRANCIS_Z = WORD_Z + 3.2;

// --- Mayor Stingray ---
const mayor = new THREE.Group();
mayor.k = 0;
mayor.dodge = 0;
let mayorBase;
const mayorBody = (() => {
  // A real ray's outline (a rounded diamond, wider than long) with a thick middle and thin wing edges.
  const g = new THREE.SphereGeometry(1, 96, 48);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const th = Math.atan2(z, x);
    const c = Math.abs(Math.cos(th)),
      sn = Math.abs(Math.sin(th));
    const n = 1.55;
    const R = 1 / Math.pow(Math.pow(c, n) + Math.pow(sn, n), 1 / n);
    const front = z < 0 ? 0.6 : 0.5;
    const rh = Math.hypot(x, z);
    p.setXYZ(i, x * R * 0.95, y * (0.06 + 0.1 * (1 - rh * rh)), z * R * front);
  }
  g.computeVertexNormals();
  mayorBase = p.array.slice();
  return g;
})();
{
  // spotted brown-grey back, pale belly (sphere UVs: top half is the back)
  const rayTex = canvasTex(1024, 512, (ctx, w, h) => {
    const top = ctx.createLinearGradient(0, 0, 0, h / 2);
    top.addColorStop(0, '#6a5c4c');
    top.addColorStop(1, '#8a7a66');
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, w, h / 2);
    for (let i = 0; i < 900; i++) {
      const y = Math.random() * h * 0.48;
      ctx.fillStyle = Math.random() < 0.6 ? `rgba(40,30,22,${rand(0.15, 0.45)})` : `rgba(200,185,160,${rand(0.1, 0.3)})`;
      ctx.beginPath();
      ctx.ellipse(Math.random() * w, y, rand(3, 12), rand(2, 7), 0, 0, 7);
      ctx.fill();
    }
    const belly = ctx.createLinearGradient(0, h / 2, 0, h);
    belly.addColorStop(0, '#d8c9bc');
    belly.addColorStop(0.15, '#f1ece4');
    belly.addColorStop(1, '#f6f2ec');
    ctx.fillStyle = belly;
    ctx.fillRect(0, h / 2, w, h / 2);
  });
  const skin = new THREE.MeshStandardMaterial({ map: rayTex, roughness: 0.38, normalMap: T('leather_n.jpg', { repeat: [3, 2] }), normalScale: new THREE.Vector2(0.25, 0.25) });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: 0.05 });
  const bump = new THREE.MeshStandardMaterial({ color: 0x7a6a56, roughness: 0.4 });
  const black = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.4 });
  const red = new THREE.MeshStandardMaterial({ color: 0xc8202a, roughness: 0.5 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe2b23a, roughness: 0.25, metalness: 0.8 });
  const body = new THREE.Mesh(mayorBody, skin);
  body.castShadow = true;
  mayor.add(body);
  for (const sx of [-1, 1]) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12).scale(1, 0.7, 1.2), bump);
    b.position.set(sx * 0.11, 0.13, -0.3);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 14, 10), eyeMat);
    eye.position.set(sx * 0.125, 0.155, -0.31);
    const spiracle = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8).scale(1, 0.3, 1.5), black);
    spiracle.position.set(sx * 0.11, 0.135, -0.2);
    mayor.add(b, eye, spiracle);
  }
  // a long whip of a tail with a barb
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.035, 1.5, 10).translate(0, 0.75, 0), skin);
  tail.rotation.x = Math.PI / 2;
  tail.position.set(0, 0.02, 0.42);
  const barb = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.14, 6), bump);
  barb.rotation.x = Math.PI / 2;
  barb.position.set(0, 0.035, 0.95);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.025, 32), black);
  brim.position.set(0, 0.165, -0.05);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.135, 0.26, 32), black);
  crown.position.set(0, 0.3, -0.05);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.137, 0.137, 0.05, 32), red);
  band.position.set(0, 0.2, -0.05);
  const sash = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.014, 1.0), red);
  sash.rotation.y = 0.75;
  sash.position.y = 0.152;
  const medal = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.015, 24), gold);
  medal.position.set(0.16, 0.162, 0.12);
  mayor.add(tail, barb, brim, crown, band, sash, medal);
  mayor.traverse((o) => (o.castShadow = true));
  mayor.scale.setScalar(1.7);
  mayor.visible = false;
  scene.add(mayor);
}
const heartTex = canvasTex(64, 64, (ctx) => {
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(32, 56);
  ctx.bezierCurveTo(4, 36, 4, 10, 20, 10);
  ctx.bezierCurveTo(28, 10, 32, 18, 32, 22);
  ctx.bezierCurveTo(32, 18, 36, 10, 44, 10);
  ctx.bezierCurveTo(60, 10, 60, 36, 32, 56);
  ctx.fill();
});
const hearts = [];
const mayorPos = new THREE.Vector3();
const mayorQ = new THREE.Quaternion(),
  mayorQ2 = new THREE.Quaternion(),
  mayorQ3 = new THREE.Quaternion();
const AX_X = new THREE.Vector3(1, 0, 0),
  AX_Y = new THREE.Vector3(0, 1, 0),
  AX_Z = new THREE.Vector3(0, 0, 1);
const mayorPrev = new THREE.Vector3();

// --- Wouter De Backer: a guy who hates his own name ---
const wouter = new THREE.Group();
wouter.k = 0;
wouter.anger = 0;
wouter.leaving = 0;
const clothN = T('fabric_n.jpg', { repeat: [4, 4] });
const wouterBody = makeHuman({ skin: 0xd8a882, shirt: 0x58698c, pants: 0x2c2f38, hair: 0x2a1a10, hairStyle: 'side', mood: 'angry', fabricNormal: clothN });
const wouterFace = wouterBody.mats.face;
const WOUTER_SKIN = wouterFace.color.clone();
const WOUTER_RED = new THREE.Color(0xd8322a);
const wouterArms = wouterBody.arms;
const wouterBrows = wouterBody.brows;
let wouterTag;
{
  wouter.add(wouterBody.root);
  const tagTx = canvasTex(256, 160, (ctx, w, h) => {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d8232a';
    ctx.fillRect(0, 0, w, 54);
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillText('HELLO', w / 2, 38);
    ctx.fillStyle = '#222';
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('my name is', w / 2, 76);
    ctx.font = 'bold 30px "Comic Sans MS", "Marker Felt", system-ui, sans-serif';
    ctx.fillText('WOUTER', w / 2, 112);
    ctx.fillText('DE BACKER', w / 2, 146);
  });
  wouterTag = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.156), new THREE.MeshStandardMaterial({ map: tagTx, roughness: 0.8, side: THREE.DoubleSide }));
  wouterTag.position.set(0.085, 1.6, 0.152);
  wouterTag.rotation.x = -0.12;
  wouter.add(wouterTag);
  wouter.traverse((o) => (o.castShadow = true));
  wouter.visible = false;
  wouter.scale.setScalar(1.04);
  scene.add(wouter);
}
const WOUTER_X = -4.8,
  WOUTER_Z = WORD_Z + 3.0;
const wouterPlaque = canvasTex(1024, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#8a6a2c');
  g.addColorStop(0.5, '#c9a352');
  g.addColorStop(1, '#7a5a22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(60,40,10,0.8)';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, w - 28, h - 28);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#3a2808';
  ctx.font = 'bold 96px Georgia, "Times New Roman", serif';
  ctx.fillText('WOUTER DE BACKER', w / 2, 160);
});
function angerWouter(amount, at) {
  if (!wouterOn() || wouter.leaving) return;
  wouter.anger = Math.min(1, wouter.anger + amount);
  wouter.jolt = 1;
  sfx.grumble(wouter.anger);
  if (at) pop('WOUTER DE BACKER', at, 'big');
}

const EVENT_FX = {
  sandwich: { enter() {}, exit() {} },
  twosandwich: { enter() {}, exit() {} },
  francis: {
    enter() {
      francis.visible = true;
      francis.k = 0;
      francis.fallT = 99;
      sfx.chime();
      for (const L of letters) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tagTex, transparent: true }));
        sp.scale.set(0.9, 0.45, 1);
        sp.position.set(L.size.x * 0.3, L.size.y * 0.42, L.front + 0.1);
        L.mesh.add(sp);
        priceTags.push(sp);
      }
    },
    exit() {
      for (const sp of priceTags) {
        sp.parent?.remove(sp);
        sp.material.dispose();
      }
      priceTags.length = 0;
    },
    update(dt) {
      francis.k = clamp(francis.k + (evtIs('francis') ? dt / 0.8 : -dt / 0.8), 0, 1);
      francis.visible = francis.k > 0;
      if (!francis.visible) return;
      francis.position.set(FRANCIS_X + (1 - easeOut(francis.k)) * 12, 0, FRANCIS_Z);
      francis.rotation.y = -0.35;
      // knocked flat, then springs back up
      francis.fallT += dt;
      const f = francis.fallT < 0.35 ? easeOutBounce(francis.fallT / 0.35) : francis.fallT < 1.8 ? 1 : 1 - easeOut(clamp((francis.fallT - 1.8) / 0.4, 0, 1));
      francis.rotation.x = -f * (Math.PI / 2 - 0.05);
    },
  },
  mayor: {
    enter() {
      mayor.visible = true;
      mayor.k = 0;
      mayor.t0 = state.t;
      crowd.excite(1.3, EVENTS.mayor.dur);
      sfx.cheer(1.4, 3.5);
      sfx.organ();
    },
    exit() {},
    update(dt) {
      mayor.k = clamp(mayor.k + (evtIs('mayor') ? dt / 2 : -dt / 1.5), 0, 1);
      mayor.visible = mayor.k > 0;
      if (!mayor.visible) return;
      const t = state.t - (mayor.t0 || 0);
      mayor.dodge = Math.max(0, mayor.dodge - dt * 0.8);
      const loop = tmpV.set(Math.sin(t * 0.6) * 4.6, 4.7 + Math.sin(t * 1.2) * 0.45 + mayor.dodge * 2.5, WORD_Z + 3 + Math.cos(t * 0.6) * 1.4);
      const away = tmpV2.set(0, 22, WORD_Z - 40);
      mayorPrev.copy(mayorPos);
      mayorPos.lerpVectors(away, loop, easeInOut(mayor.k));
      mayor.position.copy(mayorPos);
      const vel = tmpV.copy(mayorPos).sub(mayorPrev);
      if (vel.lengthSq() > 1e-8) mayor.heading = Math.atan2(-vel.x, -vel.z);
      // heading, a bank into the turn, and a tilt so his back faces the pitcher
      mayorQ.setFromAxisAngle(AX_X, 0.6).multiply(mayorQ2.setFromAxisAngle(AX_Y, mayor.heading || 0)).multiply(mayorQ3.setFromAxisAngle(AX_Z, Math.sin(t * 0.6) * 0.4));
      mayor.quaternion.copy(mayorQ);
      // flap
      const pos = mayorBody.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = mayorBase[i * 3];
        const ax = Math.abs(x);
        pos.array[i * 3 + 1] = mayorBase[i * 3 + 1] + Math.sin(t * 5 - ax * 1.6) * 0.14 * Math.pow(ax, 1.4);
      }
      pos.needsUpdate = true;
      mayorBody.computeVertexNormals();
      // the crowd loves him
      if (evtIs('mayor')) {
        state.heartT = (state.heartT || 0) + dt;
        while (state.heartT > 0.07 && hearts.length < 160) {
          state.heartT -= 0.07;
          const s = pick(crowd.seats);
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex, color: pick([0xff4d8d, 0xff2b5b, 0xff8fb8]), transparent: true, depthWrite: false }));
          sp.position.set(s.x, s.y + 1.2, s.z);
          sp.scale.setScalar(0.5);
          scene.add(sp);
          hearts.push({ sp, life: 0, vy: rand(1.2, 2.2) });
        }
        state.cheerT = (state.cheerT || 0) + dt;
        if (state.cheerT > 4) {
          state.cheerT = 0;
          sfx.cheer(0.9, 2.5);
        }
      }
    },
  },
  wouter: {
    enter() {
      wouter.visible = true;
      wouter.k = 0;
      wouter.anger = 0;
      wouter.leaving = 0;
      wouterTag.visible = true;
      plaqueMat.map = wouterPlaque;
      sfx.grumble(0.2);
    },
    exit() {
      plaqueMat.map = plaqueTex;
      if (!wouter.leaving) wouter.leaving = 0.001;
    },
    update(dt) {
      if (!wouter.visible) return;
      wouter.k = Math.min(1, wouter.k + dt / 1.2);
      const t = state.t;
      if (wouterOn() && !wouter.leaving) wouter.anger = Math.min(1, wouter.anger + dt * 0.012);
      const A = wouter.anger;
      wouter.jolt = Math.max(0, (wouter.jolt || 0) - dt * 3);
      wouterFace.color.copy(WOUTER_SKIN).lerp(WOUTER_RED, A);
      wouterFace.emissive.setRGB(A * 0.25, 0, 0);
      for (const b of wouterBrows) b.rotation.z = b.userData.sx * (0.25 + A * 0.4);
      for (const arm of wouterArms) arm.rotation.z = arm.userData.sx * (0.2 + A * 1.9) + Math.sin(t * (8 + A * 14) + arm.userData.sx) * A * 0.5;
      // he rips off the tag and storms off
      if (A >= 1 && !wouter.leaving && wouterOn()) {
        wouter.leaving = 0.001;
        wouterTag.updateMatrixWorld(true);
        const p = wouterTag.getWorldPosition(new THREE.Vector3());
        const m = new THREE.Mesh(wouterTag.geometry, wouterTag.material);
        m.position.copy(p);
        m.castShadow = true;
        scene.add(m);
        debris.push({ mesh: m, vel: new THREE.Vector3(rand(-1, 1), 3.5, rand(0.5, 2)), ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(8), r: 0.02, kind: 'food', sleeping: false });
        wouterTag.visible = false;
        sfx.grumble(1);
        setTimeout(() => evtIs('wouter') && endEvent(), 2500);
      }
      let x = WOUTER_X + (1 - easeOut(wouter.k)) * -10;
      if (wouter.leaving) {
        wouter.leaving += dt;
        x = WOUTER_X - easeInOut(Math.min(wouter.leaving / 2.5, 1)) * 12;
        wouter.rotation.y = -Math.PI / 2;
        if (wouter.leaving > 2.5) wouter.visible = false;
      } else wouter.rotation.y = 0.3 + Math.sin(t * 1.3) * 0.2 * A;
      const stomp = Math.abs(Math.sin(t * (wouter.leaving ? 9 : 3 + A * 6))) * (0.05 + A * 0.12);
      wouter.position.set(x + Math.sin(t * 40) * wouter.jolt * 0.06, stomp, WOUTER_Z);
      if (A > 0.15 && Math.random() < dt * A * 10) spawnDust(wouter.localToWorld(tmpV.set(rand(-0.1, 0.1), 2.45, -0.05)), 1, 0.35, 0xffffff);
    },
  },
};
function updateHearts(dt) {
  for (let i = hearts.length - 1; i >= 0; i--) {
    const h = hearts[i];
    h.life += dt;
    h.sp.position.y += h.vy * dt;
    h.sp.position.x += Math.sin(h.life * 3 + i) * dt * 0.3;
    h.sp.material.opacity = 1 - h.life / 2.2;
    if (h.life > 2.2) {
      scene.remove(h.sp);
      h.sp.material.dispose();
      hearts.splice(i, 1);
    }
  }
}
// balls vs. the event characters
const dodgeV = new THREE.Vector3();
function eventCollide(b) {
  if (francis.visible && francis.k > 0.95 && francis.fallT > 2.2) {
    const dx = b.pos.x - francis.position.x,
      dz = b.pos.z - francis.position.z;
    if (Math.abs(dx) < 0.62 + b.r && Math.abs(dz) < 0.12 + b.r && b.pos.y < 2.7) {
      francis.fallT = 0;
      b.vel.z = Math.abs(b.vel.z) * 0.4;
      b.vel.x *= 0.5;
      b.live = false;
      b.didHit = true;
      sfx.bounce(8);
    }
  }
  if (mayor.visible && evtIs('mayor') && b.live && !b.booed && b.pos.distanceTo(mayorPos) < 2.6) {
    b.booed = true;
    mayor.dodge = 1;
    crowd.level = 0;
    crowd.hold = 0;
    sfx.boo();
    pop('BOO!', dodgeV.copy(mayorPos).add(tmpV2.set(0, 1.5, 0)), 'big');
  }
  if (wouter.visible && !wouter.leaving && b.live && b.pos.distanceTo(tmpV2.set(wouter.position.x, 1.4, wouter.position.z)) < 0.6 + b.r) {
    b.vel.multiplyScalar(-0.3);
    b.live = false;
    b.didHit = true;
    angerWouter(0.25, null);
  }
}

// ===========================================================================
// More events, visitors and stadium stuff.
// ===========================================================================
Object.assign(EVENTS, {
  egg: { title: 'EGG MODE', sub: '', dur: 25 },
  honey: { title: 'HONEY MODE', sub: '', dur: 22 },
  catcher: { title: 'THROW THE CATCHER', sub: '', dur: 32 },
  otherwouter: { title: 'WOUTER DE BACKER', sub: 'He loves his name.', dur: 30 },
  stretch: { title: 'SEVENTH-INNING STRETCH', sub: '', dur: 20 },
  rain: { title: 'RAIN DELAY', sub: '', dur: 26 },
  kisscam: { title: 'KISS CAM', sub: '', dur: 20, ok: () => kissPairs().length > 0 },
});
const wouterOn = () => evtIs('wouter') || (evtIs('otherwouter') && !!state.evt.both);
const otherOn = () => evtIs('otherwouter') || (evtIs('wouter') && !!state.evt.both);
const inPed = (x, z, pad = 0) => x > pedBox.min.x - pad && x < pedBox.max.x + pad && z > pedBox.min.z - pad && z < pedBox.max.z + pad;
const groundAt = (x, z) => (inPed(x, z) ? PED_H : 0);
const lerpAngle = (a, b, k) => {
  const d = ((((b - a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
  return a + d * k;
};
const NO_GRAB = new Set(['egg', 'catcher', 'honey', 'sandwich', 'sandwich2', 'beach', 'tshirt', 'melon', 'throwfan']);
// balls lying around on the field that visitors can pick up or push
function pileBalls() {
  return balls.filter((b) => b.rest && b.mesh.visible && !b.stuck && !b.carried && !b.pushed && !b.hoarded && !b.flying && !NO_GRAB.has(b.kind) && !inPed(b.pos.x, b.pos.z) && Math.abs(b.pos.x) < 12.5 && b.pos.z < 7 && b.pos.y < 3 && stadium.floorAt(b.pos.x, b.pos.z, b.pos.y) === null);
}

// Walking around the plinth instead of through it.
function segHitsRect(ax, az, bx, bz, r) {
  let t0 = 0,
    t1 = 1;
  const dx = bx - ax,
    dz = bz - az;
  const p = [-dx, dx, -dz, dz];
  const q = [ax - r.x0, r.x1 - ax, az - r.z0, r.z1 - az];
  for (let i = 0; i < 4; i++) {
    if (Math.abs(p[i]) < 1e-9) {
      if (q[i] < 0) return false;
    } else {
      const t = q[i] / p[i];
      if (p[i] < 0) {
        if (t > t1) return false;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return false;
        if (t < t1) t1 = t;
      }
    }
  }
  return t0 < t1 - 1e-6;
}
function route(from, to, pad = 0.45) {
  for (const pd of [pad, 0.05]) {
    const r = { x0: pedBox.min.x - pd, x1: pedBox.max.x + pd, z0: pedBox.min.z - pd, z1: pedBox.max.z + pd };
    const e = 0.06;
    const pre = [];
    let start = from;
    if (from.x > r.x0 && from.x < r.x1 && from.z > r.z0 && from.z < r.z1) {
      const d = [from.x - r.x0, r.x1 - from.x, from.z - r.z0, r.z1 - from.z];
      const m = Math.min(...d);
      const out = new THREE.Vector3(from.x, 0, from.z);
      if (m === d[0]) out.x = r.x0 - e;
      else if (m === d[1]) out.x = r.x1 + e;
      else if (m === d[2]) out.z = r.z0 - e;
      else out.z = r.z1 + e;
      pre.push(out);
      start = out;
    }
    const C = [
      [r.x0 - e, r.z0 - e],
      [r.x1 + e, r.z0 - e],
      [r.x1 + e, r.z1 + e],
      [r.x0 - e, r.z1 + e],
    ].map(([x, z]) => new THREE.Vector3(x, 0, z));
    const cands = [[]];
    for (const c of C) cands.push([c]);
    for (let i = 0; i < 4; i++) cands.push([C[i], C[(i + 1) % 4]], [C[(i + 1) % 4], C[i]]);
    let best = null,
      bestL = Infinity;
    for (const wps of cands) {
      const pts = [start, ...wps, to];
      let ok = true,
        len = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        if (segHitsRect(pts[i].x, pts[i].z, pts[i + 1].x, pts[i + 1].z, r)) {
          ok = false;
          break;
        }
        len += Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z);
      }
      if (ok && len < bestL) {
        bestL = len;
        best = wps;
      }
    }
    if (best) return [...pre, ...best.map((v) => v.clone()), new THREE.Vector3(to.x, 0, to.z)];
  }
  return [new THREE.Vector3(to.x, 0, to.z)];
}
function walkAlong(o, path, speed, dt) {
  if (!path.length) return true;
  const tgt = path[0];
  const dx = tgt.x - o.position.x,
    dz = tgt.z - o.position.z;
  const d = Math.hypot(dx, dz);
  const step = speed * dt;
  if (d <= step) {
    o.position.x = tgt.x;
    o.position.z = tgt.z;
    path.shift();
  } else {
    o.position.x += (dx / d) * step;
    o.position.z += (dz / d) * step;
  }
  if (d > 1e-3) o.rotation.y = lerpAngle(o.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-9 * dt));
  return !path.length;
}

// Heap slots: a cone that fills shell by shell, so a pile always looks like a pile.
const HEAP_SLOTS = (() => {
  const out = [];
  for (let L = 0; L < 9; L++) {
    const R = 3.4 - L * 0.42;
    if (R <= 0) break;
    for (let j = 0; ; j++) {
      const r = 0.22 * Math.sqrt(j);
      if (r > R) break;
      const a = j * 2.39996 + L * 1.3;
      out.push({ x: Math.cos(a) * r, y: 0.2 + L * 0.3, z: Math.sin(a) * r, key: r + L * 0.42 });
    }
  }
  return out.sort((a, b) => a.key - b.key);
})();
function heapSlot(center, k, out = new THREE.Vector3()) {
  const s = HEAP_SLOTS[Math.min(k, HEAP_SLOTS.length - 1)];
  out.set(center.x + s.x, s.y, center.z + s.z);
  if (k >= HEAP_SLOTS.length) out.add(tmpV2.set(rand(-0.3, 0.3), rand(0, 0.3), rand(-0.3, 0.3)));
  return out;
}
// A ball flying from one spot to another in an arc, then lying still.
const flyingBalls = [];
function flyBall(b, to, delay = 0) {
  b.flying = { from: b.pos.clone(), to: to.clone(), t: -delay };
  b.rest = true;
  flyingBalls.push(b);
}
function updateFlying(dt) {
  for (let i = flyingBalls.length - 1; i >= 0; i--) {
    const b = flyingBalls[i];
    const f = b.flying;
    f.t += dt;
    const k = clamp(f.t / 0.55, 0, 1);
    b.pos.lerpVectors(f.from, f.to, easeInOut(k));
    b.pos.y += Math.sin(Math.PI * k) * 0.8;
    b.mesh.position.copy(b.pos);
    if (k >= 1) {
      b.flying = null;
      flyingBalls.splice(i, 1);
    }
  }
}

// --- the organ only knows A and C; the rest of the letters get a kazoo ---
function letterNote(L) {
  if (L.ch === 'A') sfx.organNote(440);
  else if (L.ch === 'C') sfx.organNote(523.25);
  else sfx.kazoo();
}

// --- Egg mode: eggs crack on the letters; eggs that miss hatch ---
const EGG_R = 0.17;
const eggProfile = [];
for (let i = 0; i <= 18; i++) {
  const a = (i / 18) * Math.PI;
  const y = -Math.cos(a);
  eggProfile.push(new THREE.Vector2(Math.max(0.0001, Math.sin(a) * (0.76 - 0.1 * y) * 0.2), y * 0.21));
}
const eggGeo = new THREE.LatheGeometry(eggProfile, 24);
const shellBottomGeo = new THREE.LatheGeometry(eggProfile.slice(0, 11), 24);
const shellTopGeo = new THREE.LatheGeometry(eggProfile.slice(10), 24);
const eggMats = [0xf7f1e3, 0xe3b98b, 0xf2e6cf].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55 }));
const shellMats = eggMats.map((m) => {
  const s = m.clone();
  s.side = THREE.DoubleSide;
  return s;
});
const shellOf = (b) => shellMats[Math.max(0, eggMats.indexOf(b.mesh.children[0]?.material))];
function makeEgg() {
  const g = new THREE.Group();
  const m = new THREE.Mesh(eggGeo, pick(eggMats));
  m.castShadow = true;
  g.add(m);
  return g;
}
const blobGeo = (r, waves, amp) => {
  const s = new THREE.Shape();
  for (let i = 0; i <= 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const rr = r + Math.sin(a * waves + r * 7) * amp + Math.sin(a * 3) * amp * 0.6;
    i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  return new THREE.ShapeGeometry(s);
};
const eggWhiteGeo = blobGeo(0.2, 5, 0.035);
const eggWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfbf7ea, roughness: 0.15, transparent: true, opacity: 0.88, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
const yolkGeo = new THREE.SphereGeometry(0.075, 16, 10);
const yolkMat = new THREE.MeshStandardMaterial({ color: 0xffae12, roughness: 0.22, emissive: 0x3a1e00 });
const eggDripGeo = new THREE.CapsuleGeometry(0.025, 0.14, 4, 6).translate(0, -0.1, 0);
function crackEggOn(L, b, lp) {
  b.cracked = true;
  b.rest = true;
  b.live = false;
  b.vel.set(0, 0, 0);
  b.mesh.visible = false;
  if (L.alive) {
    const g = new THREE.Group();
    g.position.set(lp.x, lp.y, L.front + 0.012);
    g.rotation.z = rand(0, 6.28);
    const w = new THREE.Mesh(eggWhiteGeo, eggWhiteMat);
    const y = new THREE.Mesh(yolkGeo, yolkMat);
    y.scale.set(1, 1, 0.45);
    y.position.set(rand(-0.04, 0.04), rand(-0.04, 0.04), 0.012);
    const drip = new THREE.Mesh(eggDripGeo, eggWhiteMat);
    drip.position.set(rand(-0.08, 0.08), -0.15, 0.004);
    drip.rotation.z = -g.rotation.z;
    g.add(w, y, drip);
    L.mesh.add(g);
    (L.decals ||= []).push(g);
  }
  const sm = shellOf(b);
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(i ? shellBottomGeo : shellTopGeo, sm);
    m.scale.setScalar(rand(0.45, 0.75));
    m.position.copy(b.pos);
    m.castShadow = true;
    scene.add(m);
    debris.push({ mesh: m, vel: new THREE.Vector3(rand(-1.5, 1.5), rand(1, 3), rand(0.3, 2)), ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(7), r: 0.04, kind: 'shell', sleeping: false });
  }
  spawnDust(b.pos, 4, 0.7, 0xffd35a);
  sfx.eggCrack();
}
const eggBalls = [];
function updateEggs(dt) {
  for (const b of eggBalls) {
    if (b.cracked || b.hatched || !b.rest || b.flying) continue;
    if (b.hatchT === undefined) b.hatchT = -rand(1.2, 2.6);
    b.hatchT += dt;
    if (b.hatchT > 0) {
      if (!b.baseQ) b.baseQ = b.mesh.quaternion.clone();
      b.mesh.quaternion.copy(b.baseQ).premultiply(tmpQ.setFromAxisAngle(AX_Z, Math.sin(b.hatchT * 38) * 0.16 * Math.min(1, b.hatchT)));
    }
    if (b.hatchT > 1.1) {
      b.hatched = true;
      b.mesh.visible = false;
      const floor = b.pos.y - b.r;
      const sm = shellOf(b);
      const bottom = new THREE.Mesh(shellBottomGeo, sm);
      bottom.position.set(b.pos.x, floor + 0.17, b.pos.z);
      bottom.castShadow = true;
      scene.add(bottom);
      const top = new THREE.Mesh(shellTopGeo, sm);
      top.position.set(b.pos.x, floor + 0.2, b.pos.z);
      top.castShadow = true;
      scene.add(top);
      debris.push({ mesh: top, vel: new THREE.Vector3(rand(-0.8, 0.8), 2.4, rand(-0.8, 0.8)), ang: new THREE.Vector3(rand(-1, 1), 0, rand(-1, 1)).multiplyScalar(6), r: 0.04, kind: 'shell', sleeping: false });
      spawnChick(b.pos.x + rand(-0.05, 0.05), floor, b.pos.z + 0.12);
      sfx.hatch();
    }
  }
}

// chicks: hatched, then they just wander the field forever
const chickYellow = new THREE.MeshPhysicalMaterial({ color: 0xffd95a, roughness: 1, sheen: 1, sheenColor: new THREE.Color(0xfff3c0), sheenRoughness: 0.45 });
const chickOrange = new THREE.MeshStandardMaterial({ color: 0xff8a1c, roughness: 0.6 });
const chickBlack = new THREE.MeshStandardMaterial({ color: 0x0b0908, roughness: 0.05 });
const chickBodyGeo = new THREE.SphereGeometry(0.11, 14, 10);
const chickHeadGeo = new THREE.SphereGeometry(0.075, 12, 10);
const beakGeo = new THREE.ConeGeometry(0.022, 0.05, 8).rotateX(Math.PI / 2);
const chickEyeGeo = new THREE.SphereGeometry(0.012, 6, 5);
const chickWingGeo = new THREE.SphereGeometry(0.05, 8, 6);
const chickLegGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.06, 4);
const chicks = [];
function makeChick() {
  const g = new THREE.Group();
  const inner = new THREE.Group();
  g.add(inner);
  const body = new THREE.Mesh(chickBodyGeo, chickYellow);
  body.position.y = 0.14;
  body.scale.set(1, 0.9, 1.1);
  const head = new THREE.Group();
  head.position.set(0, 0.25, 0.06);
  const hm = new THREE.Mesh(chickHeadGeo, chickYellow);
  const beak = new THREE.Mesh(beakGeo, chickOrange);
  beak.position.set(0, -0.005, 0.085);
  head.add(hm, beak);
  for (const sx of [-1, 1]) {
    const e = new THREE.Mesh(chickEyeGeo, chickBlack);
    e.position.set(sx * 0.035, 0.02, 0.062);
    head.add(e);
    const w = new THREE.Mesh(chickWingGeo, chickYellow);
    w.position.set(sx * 0.1, 0.14, -0.01);
    w.scale.set(0.4, 0.8, 1.2);
    inner.add(w);
    const l = new THREE.Mesh(chickLegGeo, chickOrange);
    l.position.set(sx * 0.04, 0.03, 0);
    inner.add(l);
  }
  inner.add(body, head);
  g.traverse((o) => (o.castShadow = true));
  g.userData = { inner, head };
  return g;
}
function spawnChick(x, y, z) {
  const g = makeChick();
  g.position.set(x, y, z);
  g.rotation.y = rand(0, 6.28);
  scene.add(g);
  chicks.push({ g, vy: 0, wait: rand(0.4, 1.2), target: null, phase: rand(0, 6), pecking: false });
}
function chickTarget(c) {
  const p = c.g.position;
  for (let i = 0; i < 12; i++) {
    const x = p.x + rand(-3, 3),
      z = p.z + rand(-3, 3);
    if (Math.abs(x) > 10.5 || z > 6 || z < WORD_Z - 11) continue;
    if (Math.hypot(x, z - WORD_Z) > WALL_R - 0.6 && z < WORD_Z) continue;
    if (p.y < 0.5 && inPed(x, z, 0.15)) continue;
    return new THREE.Vector3(x, 0, z);
  }
  return null;
}
function updateChicks(dt) {
  const t = state.t;
  for (const c of chicks) {
    const g = c.g;
    const { inner, head } = g.userData;
    const gy = groundAt(g.position.x, g.position.z);
    if (g.position.y > gy + 0.001 || c.vy > 0) {
      c.vy -= G * dt;
      g.position.y += c.vy * dt;
      if (g.position.y <= gy) {
        g.position.y = gy;
        c.vy = 0;
      }
    }
    if (c.wait > 0) {
      c.wait -= dt;
      inner.position.y *= 0.8;
      head.rotation.x = c.pecking ? Math.max(0, Math.sin(t * 11 + c.phase)) * 0.9 : head.rotation.x * 0.85;
      if (c.wait <= 0) c.target = chickTarget(c);
      continue;
    }
    if (!c.target) {
      c.wait = rand(0.5, 2);
      continue;
    }
    const dx = c.target.x - g.position.x,
      dz = c.target.z - g.position.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.05) {
      c.target = null;
      c.wait = rand(0.6, 3.5);
      c.pecking = Math.random() < 0.6;
      continue;
    }
    const step = Math.min(0.75 * dt, d);
    const nx = g.position.x + (dx / d) * step,
      nz = g.position.z + (dz / d) * step;
    if (g.position.y < 0.5 && inPed(nx, nz, 0.1)) {
      c.target = null;
      c.wait = rand(0.2, 0.8);
      continue;
    }
    g.position.x = nx;
    g.position.z = nz;
    g.rotation.y = lerpAngle(g.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-8 * dt));
    inner.position.y = Math.abs(Math.sin(t * 14 + c.phase)) * 0.03;
    head.rotation.x *= 0.85;
  }
  if (chicks.length) {
    state.peepT = (state.peepT ?? 1) - dt;
    if (state.peepT <= 0) {
      sfx.peep();
      state.peepT = Math.max(0.25, rand(0.6, 3) / Math.sqrt(chicks.length));
    }
  }
}

// --- Honey mode: a honey jar; the letters it hits get sticky ---
const HONEY_R = 0.2;
const jarGlass = new THREE.MeshPhysicalMaterial({ color: 0xf4fbfc, roughness: 0.04, metalness: 0, transmission: 1, thickness: 0.04, ior: 1.5, transparent: true });
const honeyMat = new THREE.MeshStandardMaterial({ color: 0xe0900c, roughness: 0.18, emissive: 0x3a1c00 });
const lidMat = new THREE.MeshStandardMaterial({ color: 0xb8862e, roughness: 0.4, metalness: 0.5 });
const jarLabelTex = canvasTex(256, 64, (ctx, w, h) => {
  ctx.fillStyle = '#efe9dc';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#222';
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, w - 12, h - 12);
  ctx.fillStyle = '#1a1a1a';
  ctx.font = 'bold 38px "Marker Felt", "Comic Sans MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HONEY', w / 2, 46);
});
jarLabelTex.wrapS = THREE.RepeatWrapping;
jarLabelTex.repeat.x = 2;
const jarLabelMat = new THREE.MeshStandardMaterial({ map: jarLabelTex, roughness: 0.8 });
const jarHoneyGeo = new THREE.CylinderGeometry(0.128, 0.128, 0.24, 20);
const jarGlassGeo = new THREE.CylinderGeometry(0.145, 0.145, 0.3, 20);
const jarLidGeo = new THREE.CylinderGeometry(0.152, 0.152, 0.06, 20);
const jarLabelGeo = new THREE.CylinderGeometry(0.148, 0.148, 0.11, 20, 1, true);
function makeHoneyJar() {
  const g = new THREE.Group();
  const honey = new THREE.Mesh(jarHoneyGeo, honeyMat);
  honey.position.y = -0.025;
  const glass = new THREE.Mesh(jarGlassGeo, jarGlass);
  const lid = new THREE.Mesh(jarLidGeo, lidMat);
  lid.position.y = 0.175;
  const label = new THREE.Mesh(jarLabelGeo, jarLabelMat);
  label.position.y = -0.02;
  g.add(honey, glass, lid, label);
  g.traverse((o) => (o.castShadow = true));
  return g;
}
const shardGeo = new THREE.TetrahedronGeometry(0.05);
const puddleGeo = wavyDisc(0.34, 7, 0.06);
const puddleMat = new THREE.MeshStandardMaterial({ color: 0xd98a0a, roughness: 0.08, emissive: 0x301600, transparent: true, opacity: 0.9 });
const puddles = [];
function breakJar(b) {
  b.splatted = true;
  b.rest = true;
  b.mesh.visible = false;
  const at = b.pos.clone();
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Mesh(shardGeo, jarGlass);
    m.position.copy(at);
    m.scale.setScalar(rand(0.6, 1.4));
    scene.add(m);
    debris.push({ mesh: m, vel: b.vel.clone().multiplyScalar(0.2).add(new THREE.Vector3(rand(-2.5, 2.5), rand(1, 4), rand(-2, 2))), ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(9), r: 0.03, kind: 'glass', sleeping: false });
  }
  const lid = new THREE.Mesh(jarLidGeo, lidMat);
  lid.position.copy(at);
  lid.castShadow = true;
  scene.add(lid);
  debris.push({ mesh: lid, vel: new THREE.Vector3(rand(-1.5, 1.5), rand(2, 4), rand(-1, 1)), ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(8), r: 0.03, kind: 'glass', sleeping: false });
  if (!b.honeyL) {
    const p = new THREE.Mesh(puddleGeo, puddleMat);
    p.position.set(at.x, groundAt(at.x, at.z) + 0.016, at.z);
    p.rotation.y = rand(0, 6.28);
    p.scale.setScalar(0.2);
    p.receiveShadow = true;
    scene.add(p);
    puddles.push({ m: p, t: 0, goal: rand(0.9, 1.5) });
  }
  spawnDust(at, 5, 0.8, 0xffc85a);
  sfx.jarBreak();
}
const honeyCoatMat = new THREE.MeshStandardMaterial({ color: 0xe8960e, roughness: 0.1, metalness: 0.05, emissive: 0x2a1200, transparent: true, opacity: 0.55, depthWrite: false });
const dripGeo = new THREE.CapsuleGeometry(0.035, 0.22, 4, 8).translate(0, -0.145, 0);
function makeSticky(L) {
  if (L.honey || !L.alive) return;
  const coat = new THREE.Mesh(L.mesh.geometry, honeyCoatMat);
  coat.scale.set(1.025, 1.02, 1.12);
  L.mesh.add(coat);
  const drips = [];
  for (let k = 0; k < 6; k++) {
    const x = rand(-L.size.x / 2 + 0.1, L.size.x / 2 - 0.1);
    let y = null;
    for (let yy = -L.size.y / 2; yy < L.size.y / 2; yy += 0.04) {
      if (insideLetter(L, x, yy)) {
        y = yy;
        break;
      }
    }
    if (y === null) continue;
    const d = new THREE.Mesh(dripGeo, honeyMat);
    d.position.set(x, y + 0.03, rand(-0.2, 0.25));
    d.scale.y = 0.01;
    d.userData.goal = rand(0.5, 1.6);
    L.mesh.add(d);
    drips.push(d);
  }
  L.honey = { coat, drips, t: 0 };
}
function clearLetterExtras(L) {
  if (L.honey) {
    L.mesh.remove(L.honey.coat);
    for (const d of L.honey.drips) L.mesh.remove(d);
    L.honey = null;
  }
  if (L.decals) {
    for (const d of L.decals) L.mesh.remove(d);
    L.decals.length = 0;
  }
  if (L.hat) knockHat(L, new THREE.Vector3(rand(-1, 1), 0.5, rand(0.2, 1.2)));
}
const STICKY = new Set(['normal', 'ram', 'r', 'hoop']);
const stuckBalls = [];
function stickBall(L, b, lp) {
  b.stuck = L;
  b.live = false;
  b.rest = true;
  b.vel.set(0, 0, 0);
  b.spin = 0;
  b.anchor = new THREE.Vector3(lp.x, lp.y, L.front + b.r * 0.6);
  stuckBalls.push(b);
}
function updateStuck() {
  for (let i = stuckBalls.length - 1; i >= 0; i--) {
    const b = stuckBalls[i];
    const L = b.stuck;
    if (!L.alive) {
      b.stuck = null;
      b.rest = false;
      b.live = false;
      b.age = 0;
      b.vel.set(rand(-1, 1), rand(0, 1), rand(0.3, 1.5));
      stuckBalls.splice(i, 1);
      continue;
    }
    b.pos.copy(L.mesh.localToWorld(tmpV.copy(b.anchor)));
    b.mesh.position.copy(b.pos);
  }
}

// --- Throw the catcher ---
const CATCHER_R = 0.45;
const uniMat = new THREE.MeshStandardMaterial({ color: 0xc9c9c4, roughness: 0.8 });
const gearMat = new THREE.MeshStandardMaterial({ color: 0x1f2f5a, roughness: 0.55 });
const maskMat = new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.4, metalness: 0.5 });
const mittMat = new THREE.MeshStandardMaterial({ color: 0x8a4b22, roughness: 0.7 });
const catcherSkin = new THREE.MeshStandardMaterial({ color: 0xc68e62, roughness: 0.7 });
function makeMask() {
  const m = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.02), maskMat);
    bar.position.y = -0.09 + i * 0.06;
    m.add(bar);
  }
  for (const sx of [-1, 1]) {
    const v = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.24, 0.02), maskMat);
    v.position.x = sx * 0.06;
    m.add(v);
  }
  return m;
}
function makeCatcherFigure() {
  const h = makeHuman({ skin: 0xb8805a, shirt: 0xd8d8d2, sleeves: 'long', pants: 0xd8d8d2, shoes: 0x111111, hairStyle: 'bald', collar: false, belt: 0x111111, fabricNormal: clothN });
  const gear = new THREE.MeshStandardMaterial({ color: 0x1f2f5a, roughness: 0.42, metalness: 0.05 });
  const add = (parent, geo, mat, x, y, z) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  // chest protector, helmet and mask, shin guards, mitt
  add(h.torso, new THREE.CapsuleGeometry(0.17, 0.2, 6, 16).scale(1.15, 1.1, 0.42), gear, 0, 0.42, 0.13);
  add(h.head, new THREE.SphereGeometry(0.138, 24, 16, 0, Math.PI * 2, 0, 1.75), gear, 0, 0.18, -0.01);
  const mask = makeMask();
  mask.position.set(0, 0.13, 0.14);
  mask.scale.setScalar(0.95);
  h.head.add(mask);
  for (const leg of h.legs) {
    add(leg.knee, new THREE.CapsuleGeometry(0.075, 0.3, 4, 12).scale(1, 1, 0.8), gear, 0, -0.22, 0.04);
    add(leg.knee, new THREE.SphereGeometry(0.085, 14, 10).scale(1, 1, 0.8), gear, 0, 0, 0.04);
  }
  add(h.elbows[0], new THREE.SphereGeometry(0.13, 20, 14).scale(1, 1.15, 0.55), mittMat, 0, -0.4, 0.05);
  const root = h.root;
  root.scale.setScalar(0.79);
  root.traverse((o) => (o.castShadow = true));
  root.userData = { hips: h.hips, torso: h.torso, head: h.head, arms: h.arms, legs: h.legs, pose: { hipY: 1.12, torso: 0, thigh: [0, 0], knee: [0, 0], arm: [0, 0], armZ: [0.12, 0.12], splay: 0 } };
  return root;
}
const POSES = {
  stand: { hipY: 1.12, torso: 0, thigh: [0, 0], knee: [0, 0], arm: [0, 0], armZ: [0.12, 0.12], splay: 0 },
  squat: { hipY: 0.6, torso: 0.3, thigh: [-1.45, -1.45], knee: [1.7, 1.7], arm: [-1.3, -0.5], armZ: [0.2, 0.35], splay: 0.42 },
  curl: { hipY: 0.46, torso: 0.95, thigh: [-2.3, -2.3], knee: [2.5, 2.5], arm: [-1.9, -1.9], armZ: [0.4, 0.4], splay: 0.1 },
};
function applyPose(fig, goal, k) {
  const P = fig.userData.pose;
  const L = (a, b) => a + (b - a) * k;
  P.hipY = L(P.hipY, goal.hipY);
  P.torso = L(P.torso, goal.torso);
  P.splay = L(P.splay, goal.splay);
  for (let i = 0; i < 2; i++) {
    P.thigh[i] = L(P.thigh[i], goal.thigh[i]);
    P.knee[i] = L(P.knee[i], goal.knee[i]);
    P.arm[i] = L(P.arm[i], goal.arm[i]);
    P.armZ[i] = L(P.armZ[i], goal.armZ[i]);
  }
  const U = fig.userData;
  U.hips.position.y = P.hipY;
  U.torso.rotation.x = P.torso;
  U.legs.forEach((l, i) => {
    l.hip.rotation.x = P.thigh[i];
    l.hip.rotation.z = (i ? 1 : -1) * P.splay;
    l.knee.rotation.x = P.knee[i];
  });
  U.arms.forEach((a, i) => {
    a.rotation.x = P.arm[i];
    a.rotation.z = (i ? 1 : -1) * P.armZ[i];
  });
}
// The whole catcher, thrown. He flails through the air, lands sprawled on his back, then sits up
// right where he landed.
function makeThrownCatcher() {
  const wrap = new THREE.Group();
  const fig = makeCatcherFigure();
  fig.position.y = -0.95; // his middle is the center of the throw
  wrap.add(fig);
  wrap.userData.fig = fig;
  return wrap;
}
const SPRAWL = { hipY: 1.12, torso: -0.1, thigh: [0.15, -0.25], knee: [0.3, 0.1], arm: [-1.4, -1.7], armZ: [1.3, 1.1], splay: 0.45 };
const SIT = { hipY: 0.2, torso: -0.22, thigh: [-1.5, -1.45], knee: [0.25, 0.4], arm: [0.55, 0.5], armZ: [0.25, 0.25], splay: 0.25 };
const thrownCatchers = [];
const lieQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
const catchQa = new THREE.Quaternion(),
  catchQb = new THREE.Quaternion();
function updateThrownCatchers(dt) {
  const t = state.t;
  for (const b of thrownCatchers) {
    const fig = b.mesh.userData.fig;
    if (!b.landed) {
      if (b.rest || (!b.live && b.age > 3 && b.vel.length() < 1.2)) {
        b.landed = true;
        b.rest = true;
        b.vel.set(0, 0, 0);
        b.spin = 0;
        b.yaw = rand(0, 6.28);
        b.sitT = 0;
        b.floor = stadium.floorAt(b.pos.x, b.pos.z, b.pos.y) ?? groundAt(b.pos.x, b.pos.z);
        b.mesh.scale.setScalar(1);
        sfx.bounce(4);
      } else {
        // grows from hand size to full size right after the throw, arms and legs going
        b.mesh.scale.setScalar(Math.min(1, 0.4 + b.age * 2.4));
        const w = t * 9 + b.ph;
        applyPose(fig, { hipY: 1.12, torso: 0.3 * Math.sin(w * 0.7), thigh: [Math.sin(w) * 0.9, -Math.sin(w) * 0.9], knee: [0.5 + 0.4 * Math.sin(w * 1.3), 0.5 - 0.4 * Math.sin(w * 1.3)], arm: [-2.2 + Math.sin(w * 1.1) * 0.9, -2.0 - Math.sin(w * 1.1) * 0.9], armZ: [1.0 + 0.4 * Math.sin(w), 1.0 - 0.4 * Math.sin(w)], splay: 0.35 }, 1);
        continue;
      }
    }
    b.sitT += dt;
    catchQa.setFromAxisAngle(UP, b.yaw);
    catchQb.copy(catchQa).multiply(lieQ);
    const k = clamp((b.sitT - 1.4) / 0.8, 0, 1);
    const e = easeInOut(k);
    b.mesh.quaternion.slerpQuaternions(catchQb, catchQa, e);
    b.mesh.position.set(b.pos.x, b.floor + 0.14 + e * 0.75, b.pos.z);
    applyPose(fig, k > 0 ? SIT : SPRAWL, 1 - Math.exp(-(k > 0 ? 6 : 12) * dt));
    // sitting there, shaking it off
    if (k >= 1) fig.userData.head.rotation.y = Math.sin(t * 2.2 + b.ph) * 0.35 * Math.max(0, 1 - (b.sitT - 2.2) / 6);
  }
}

// --- The other Wouter De Backer, who loves the name ---
const otherW = new THREE.Group();
otherW.k = 0;
otherW.joy = 0;
otherW.on = false;
otherW.leaving = 0;
const otherBody = makeHuman({ skin: 0xf0c8a0, shirt: 0x3f8f5a, sleeves: 'long', pants: 0x9a8a62, hair: 0xc9a456, hairStyle: 'curly', mood: 'happy', glasses: true, collar: false, fabricNormal: clothN });
const otherFace = otherBody.mats.face;
const OTHER_SKIN = otherFace.color.clone();
const OTHER_PINK = new THREE.Color(0xff8f9e);
const otherArms = otherBody.arms;
{
  otherW.add(otherBody.root);
  const tag = new THREE.Mesh(wouterTag.geometry, wouterTag.material);
  tag.position.copy(wouterTag.position);
  tag.rotation.copy(wouterTag.rotation);
  otherW.add(tag);
  otherW.traverse((o) => (o.castShadow = true));
  otherW.scale.setScalar(1.1);
  otherW.visible = false;
  scene.add(otherW);
}
const OTHER_X = 4.8,
  OTHER_Z = WORD_Z + 3.0;
function otherShow() {
  otherW.visible = true;
  otherW.on = true;
  otherW.k = 0;
  otherW.joy = 0;
  otherW.leaving = 0;
  plaqueMat.map = wouterPlaque;
  sfx.note(659.25);
}
function otherHide() {
  if (!otherW.visible || !otherW.on) return;
  otherW.on = false;
  otherW.leaving = 0.001;
  plaqueMat.map = plaqueTex;
}
function joyOther(amount) {
  if (!otherW.on) return;
  otherW.joy = Math.min(1, otherW.joy + amount);
  otherW.jolt = 1;
  otherW.point = 1.3;
  sfx.note(pick([523.25, 659.25, 784]));
}
function updateOther(dt) {
  if (!otherW.visible) return;
  const t = state.t;
  otherW.k = Math.min(1, otherW.k + dt / 1.2);
  if (otherW.on) otherW.joy = Math.min(1, otherW.joy + dt * 0.015);
  const J = otherW.joy;
  otherW.jolt = Math.max(0, (otherW.jolt || 0) - dt * 2.5);
  otherW.point = Math.max(0, (otherW.point || 0) - dt);
  otherFace.color.copy(OTHER_SKIN).lerp(OTHER_PINK, J * 0.45);
  for (const arm of otherArms) {
    const sx = arm.userData.sx;
    if (sx > 0 && otherW.point > 0) arm.rotation.set(-1.25, 0, -0.75);
    else arm.rotation.set(0, 0, sx * (0.25 + J * 2.3) + Math.sin(t * 8 + sx) * 0.35 * J);
  }
  let x;
  if (otherW.leaving) {
    otherW.leaving += dt;
    x = OTHER_X + easeInOut(Math.min(otherW.leaving / 2.5, 1)) * 12;
    otherW.rotation.y = Math.PI / 2;
    if (otherW.leaving > 2.5) otherW.visible = false;
  } else {
    x = OTHER_X + (1 - easeOut(otherW.k)) * 10;
    otherW.rotation.y = -0.3 + Math.sin(t * 1.1) * 0.15 * J;
  }
  const hop = Math.abs(Math.sin(t * (otherW.leaving ? 9 : 4 + J * 5))) * (0.03 + J * 0.16) + otherW.jolt * 0.12;
  otherW.position.set(x, hop, OTHER_Z);
  if (otherW.on && J > 0.35 && Math.random() < dt * J * 3) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex, color: pick([0xff4d8d, 0xff2b5b, 0xff8fb8]), transparent: true, depthWrite: false }));
    sp.position.set(x + rand(-0.3, 0.3), 2.5 + hop, OTHER_Z);
    sp.scale.setScalar(0.35);
    scene.add(sp);
    hearts.push({ sp, life: 0, vy: rand(0.8, 1.4) });
  }
}
// hits on the word show the name; one guy hates it, the other loves it
function wouterHit(contact) {
  const w = wouterOn(),
    o = otherOn(),
    th = thirdOn();
  if (!w && !o && !th) return;
  if (w) angerWouter(0.17, null);
  if (o) joyOther(0.17);
  if (th) thirdShrug();
  pop('WOUTER DE BACKER', contact.clone().add(tmpV2.set(0, 0.8, 0)), 'big');
}

// --- A horse walks across. Nothing happens. ---
const horse = new THREE.Group();
horse.on = false;
horse.dir = 1;
horse.ph = 0;
const horseLegs = [];
const horseKnees = [];
let horseTail, horseHead;
{
  // A chestnut horse lofted from smooth cross-sections: one continuous body and neck, a long head,
  // jointed legs with hooves, a mane and a tail.
  const coat = new THREE.MeshStandardMaterial({ color: 0x6e3b1d, roughness: 0.58, normalMap: T('leather_n.jpg', { repeat: [3, 3] }), normalScale: new THREE.Vector2(0.12, 0.12) });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1e120a, roughness: 0.75 });
  const hoofMat = new THREE.MeshStandardMaterial({ color: 0x2b2420, roughness: 0.5 });
  const muzzleMat = new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.55 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0b0806, roughness: 0.08 });
  const blaze = new THREE.MeshStandardMaterial({ color: 0xe9e2d6, roughness: 0.6 });
  // loft: a tube along a curve in the x-y plane whose ellipse radii follow two profiles
  const loft = (pts, prof, segs = 64, ring = 28) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)));
    const lerpProf = (t) => {
      for (let i = 0; i < prof.length - 1; i++) {
        const [t0, a0, b0] = prof[i],
          [t1, a1, b1] = prof[i + 1];
        if (t <= t1) {
          const k = (t - t0) / (t1 - t0),
            e = k * k * (3 - 2 * k);
          return [a0 + (a1 - a0) * e, b0 + (b1 - b0) * e];
        }
      }
      return [prof[prof.length - 1][1], prof[prof.length - 1][2]];
    };
    const pos = [],
      idx = [];
    const B = new THREE.Vector3(0, 0, 1),
      N = new THREE.Vector3();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const c = curve.getPointAt(t);
      const T = curve.getTangentAt(t);
      N.crossVectors(B, T).normalize();
      const [ry, rz] = lerpProf(t);
      for (let j = 0; j <= ring; j++) {
        const a = (j / ring) * Math.PI * 2;
        pos.push(c.x + N.x * Math.cos(a) * ry, c.y + N.y * Math.cos(a) * ry, Math.sin(a) * rz);
      }
    }
    for (let i = 0; i < segs; i++)
      for (let j = 0; j < ring; j++) {
        const a = i * (ring + 1) + j,
          b = a + ring + 1;
        idx.push(a, a + 1, b, b, a + 1, b + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  };
  const add = (geo, mat, parent = horse) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const ell = (sx, sy, sz, mat, x, y, z, rz = 0, parent = horse) => {
    const m = add(new THREE.SphereGeometry(1, 20, 14).scale(sx, sy, sz), mat, parent);
    m.position.set(x, y, z);
    m.rotation.z = rz;
    return m;
  };
  add(
    loft(
      [
        [-1.06, 1.52],
        [-0.82, 1.42],
        [-0.45, 1.33],
        [0.05, 1.31],
        [0.48, 1.38],
        [0.72, 1.62],
        [0.92, 1.94],
        [1.08, 2.16],
      ],
      [
        [0, 0.03, 0.03],
        [0.05, 0.3, 0.22],
        [0.16, 0.45, 0.35],
        [0.32, 0.41, 0.34],
        [0.5, 0.42, 0.33],
        [0.62, 0.38, 0.27],
        [0.74, 0.27, 0.18],
        [0.9, 0.19, 0.12],
        [0.97, 0.14, 0.1],
        [1, 0.02, 0.02],
      ],
      90,
      32
    ),
    coat
  );
  horseHead = new THREE.Group();
  horseHead.position.set(1.06, 2.12, 0);
  horse.add(horseHead);
  add(
    loft(
      [
        [-0.06, 0.06],
        [0.08, 0.0],
        [0.24, -0.16],
        [0.38, -0.34],
        [0.46, -0.46],
      ],
      [
        [0, 0.02, 0.02],
        [0.08, 0.15, 0.12],
        [0.3, 0.14, 0.12],
        [0.65, 0.1, 0.09],
        [0.88, 0.09, 0.08],
        [1, 0.02, 0.02],
      ],
      48,
      24
    ),
    coat,
    horseHead
  );
  const muzz = add(new THREE.SphereGeometry(0.085, 18, 12).scale(1.1, 0.9, 0.95), muzzleMat, horseHead);
  muzz.position.set(0.42, -0.42, 0);
  const strip = add(new THREE.SphereGeometry(0.15, 16, 10).scale(1.5, 0.22, 0.25), blaze, horseHead);
  strip.position.set(0.23, -0.13, 0);
  strip.rotation.z = -0.85;
  strip.position.add(new THREE.Vector3(0.07, 0.06, 0));
  for (const sz of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.16, 10).scale(1, 1, 0.6), coat);
    ear.position.set(-0.04, 0.16, sz * 0.06);
    ear.rotation.set(sz * -0.2, 0, 0.25);
    horseHead.add(ear);
    ell(0.028, 0.028, 0.02, eyeMat, 0.08, 0.02, sz * 0.118, 0, horseHead);
    ell(0.018, 0.012, 0.01, dark, 0.44, -0.4, sz * 0.05, -0.95, horseHead);
  }
  // mane: strands along the crest of the neck, falling to one side
  for (let i = 0; i < 18; i++) {
    const k = i / 17;
    const strand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24 - k * 0.08, 0.02), dark);
    strand.position.set(0.58 + k * 0.48, 1.76 + k * 0.48, 0.07);
    strand.rotation.set(-0.35, 0, -0.75 + Math.sin(i * 2.3) * 0.12);
    strand.castShadow = true;
    horse.add(strand);
  }
  // tail
  horseTail = new THREE.Group();
  horseTail.position.set(-0.98, 1.6, 0);
  horse.add(horseTail);
  for (let i = 0; i < 9; i++) {
    const k = i / 8;
    const tseg = new THREE.Mesh(new THREE.CapsuleGeometry(0.06 + k * 0.03, 0.16, 4, 10), dark);
    tseg.position.set(-0.1 - k * 0.12, -0.08 - k * 0.72, 0);
    tseg.rotation.z = -0.25 + k * 0.2;
    tseg.castShadow = true;
    horseTail.add(tseg);
  }
  // legs: upper leg, joint, cannon, fetlock, hoof; the lower half flexes on the way forward
  for (const [lx, lz, hind] of [
    [0.55, 0.17, false],
    [0.55, -0.17, false],
    [-0.62, 0.17, true],
    [-0.62, -0.17, true],
  ]) {
    const g = new THREE.Group();
    g.position.set(lx, 1.16, lz);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(hind ? 0.13 : 0.11, 0.065, 0.55, 14).translate(0, -0.27, 0), coat);
    upper.rotation.z = hind ? -0.12 : 0.04;
    const kn = new THREE.Group();
    kn.position.set(hind ? 0.07 : -0.02, -0.55, 0);
    kn.add(new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 10), coat));
    kn.add(new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.42, 12).translate(0, -0.21, 0), coat));
    const fet = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), coat);
    fet.position.y = -0.44;
    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.075, 0.11, 14), hoofMat);
    hoof.position.set(0.02, -0.53, 0);
    kn.add(fet, hoof);
    g.add(upper, kn);
    g.traverse((m) => (m.castShadow = true));
    horse.add(g);
    horseLegs.push(g);
    horseKnees.push(kn);
  }
  horse.visible = false;
  scene.add(horse);
}
const HORSE_Z = WORD_Z + 4.4;
const horseBox = new THREE.Box3();
function startHorse() {
  horse.on = true;
  horse.visible = true;
  horse.dir = Math.random() < 0.5 ? 1 : -1;
  horse.position.set(-15.5 * horse.dir, 0, HORSE_Z + rand(-0.4, 0.8));
  horse.rotation.y = horse.dir > 0 ? 0 : Math.PI;
  horse.ph = 0;
  horse.lastStep = 0;
}
function updateHorse(dt) {
  if (!horse.on) return;
  horse.position.x += horse.dir * 1.35 * dt;
  horse.ph += dt * 4.4;
  const ph = horse.ph;
  horseLegs.forEach((g, i) => {
    const sw = Math.sin(ph + (i === 0 || i === 3 ? 0 : Math.PI));
    g.rotation.z = sw * 0.32;
    // lift the hoof as the leg swings forward
    horseKnees[i].rotation.z = -Math.max(0, Math.cos(ph + (i === 0 || i === 3 ? 0 : Math.PI))) * (i < 2 ? 0.6 : 0.35);
  });
  horse.position.y = Math.abs(Math.sin(ph)) * 0.035;
  horseHead.rotation.z = Math.sin(ph * 2) * 0.05;
  horseTail.rotation.x = Math.sin(ph * 0.7) * 0.18;
  const step = Math.floor(ph / Math.PI);
  if (step !== horse.lastStep) {
    horse.lastStep = step;
    sfx.clop(step % 2 === 0);
  }
  const hx = horse.position.x;
  horseBox.min.set(hx + (horse.dir > 0 ? -1.05 : -1.5), 0.85, horse.position.z - 0.36);
  horseBox.max.set(hx + (horse.dir > 0 ? 1.5 : 1.05), 2.35, horse.position.z + 0.36);
  if (Math.abs(hx) > 15.6) {
    horse.on = false;
    horse.visible = false;
  }
}

// --- The groundskeeper: a ride-on mower that shoves your balls into one heap ---
const mower = new THREE.Group();
mower.on = false;
mower.path = [];
mower.carry = [];
const mowerWheels = [];
{
  const red = new THREE.MeshStandardMaterial({ color: 0xc8202a, roughness: 0.45, metalness: 0.2 });
  const black = new THREE.MeshStandardMaterial({ color: 0x18181a, roughness: 0.8 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, roughness: 0.4, metalness: 0.7 });
  const shirt = new THREE.MeshStandardMaterial({ color: 0x3d6b3a, roughness: 0.85 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xb07850, roughness: 0.7 });
  const cap = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.7 });
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    mower.add(m);
    return m;
  };
  add(new THREE.BoxGeometry(1.55, 0.18, 0.75), steel, 0, 0.26, 0.5);
  add(new THREE.BoxGeometry(0.95, 0.42, 1.25), red, 0, 0.6, -0.15);
  add(new THREE.BoxGeometry(0.85, 0.28, 0.5), red, 0, 0.78, 0.35);
  add(new THREE.BoxGeometry(0.52, 0.12, 0.46), black, 0, 0.88, -0.42);
  add(new THREE.BoxGeometry(0.52, 0.42, 0.08), black, 0, 1.1, -0.66);
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 8), black, 0, 1.08, 0.12, -0.5);
  add(new THREE.TorusGeometry(0.15, 0.025, 6, 16), black, 0, 1.32, 0.24, -1.0);
  for (const sx of [-1, 1]) {
    mowerWheels.push(add(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 18), black, sx * 0.58, 0.32, -0.45, 0, 0, Math.PI / 2));
    mowerWheels.push(add(new THREE.CylinderGeometry(0.19, 0.19, 0.16, 14), black, sx * 0.48, 0.19, 0.38, 0, 0, Math.PI / 2));
  }
  const keeper = makeHuman({ skin: 0x8d5a3a, shirt: 0x3d6b3a, sleeves: 'short', pants: 0x5a4a32, hair: 0x2a2a2a, hairStyle: 'short', collar: true, fabricNormal: clothN });
  keeper.root.scale.setScalar(0.82);
  keeper.root.position.set(0, 0.1, -0.42);
  for (const leg of keeper.legs) {
    leg.hip.rotation.x = -1.45;
    leg.knee.rotation.x = 1.35;
  }
  keeper.hips.position.y = 1.12;
  keeper.torso.rotation.x = 0.1;
  for (const [i, arm] of keeper.arms.entries()) {
    arm.rotation.x = -1.05;
    arm.rotation.z = (i ? -1 : 1) * 0.18;
    keeper.elbows[i].rotation.x = -0.6;
  }
  keeper.head.add(new THREE.Mesh(new THREE.SphereGeometry(0.128, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 0.19, -0.005), cap));
  keeper.head.add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.014, 0.14).translate(0, 0.205, 0.15), cap));
  mower.add(keeper.root);
  mower.traverse((o) => (o.castShadow = true));
  mower.visible = false;
  scene.add(mower);
}
const HEAP = new THREE.Vector3(-8.7, 0, WORD_Z + 1.4);
state.heapN = 0;
function startMower() {
  mower.on = true;
  mower.visible = true;
  mower.carry = [];
  mower.phase = 'mow';
  mower.position.set(-15, 0, -0.2 + WORD_Z + 6);
  mower.rotation.y = Math.PI / 2;
  const P = (x, z) => new THREE.Vector3(x, 0, z);
  const z0 = WORD_Z;
  mower.path = [P(10.5, z0 + 5.8), P(10.5, z0 + 4.4), P(-10.5, z0 + 4.4), P(-10.5, z0 + 3.0), P(10.5, z0 + 3.0), P(10.5, z0 + 1.75), P(-10.5, z0 + 1.75), P(-10.4, z0 - 1.95), P(10.3, z0 - 1.95), P(10.3, z0 - 3.35), P(-10.0, z0 - 3.35), P(HEAP.x, HEAP.z - 2.4)];
  sfx.mower(true);
}
function updateMower(dt) {
  if (!mower.on) return;
  const done = walkAlong(mower, mower.path, mower.phase === 'face' ? 0 : 5.5, dt);
  for (const w of mowerWheels) w.rotation.x += dt * 9;
  mower.updateMatrixWorld();
  if (mower.phase === 'mow') {
    for (const b of pileBalls()) {
      const lp = mower.worldToLocal(tmpV.copy(b.pos));
      if (Math.abs(lp.x) < 0.8 && lp.z > 0.3 && lp.z < 1.3) {
        b.pushed = true;
        mower.carry.push(b);
      }
    }
    if (done) {
      mower.phase = 'face';
      mower.t = 0;
    }
  } else if (mower.phase === 'face') {
    mower.rotation.y = lerpAngle(mower.rotation.y, 0, 1 - Math.exp(-6 * dt));
    mower.t += dt;
    if (mower.t > 0.8) {
      // drop the load on the heap
      mower.carry.forEach((b, i) => {
        b.pushed = false;
        b.heaped = true;
        flyBall(b, heapSlot(HEAP, state.heapN++), i * 0.015);
      });
      mower.carry = [];
      mower.phase = 'leave';
      mower.path = [new THREE.Vector3(-15.5, 0, HEAP.z - 2.4)];
    }
  } else if (mower.phase === 'leave' && done) {
    mower.on = false;
    mower.visible = false;
    sfx.mower(false);
  }
  // the load rides in front of the deck
  mower.carry.forEach((b, k) => {
    const layer = Math.floor(k / 15),
      within = k % 15;
    const row = Math.floor(within / 5),
      col = within % 5;
    tmpV.set((col - 2) * 0.3 + (layer % 2) * 0.15, 0.2 + layer * 0.32, 1.0 + row * 0.36 + (layer % 2) * 0.18);
    b.pos.copy(mower.localToWorld(tmpV));
    b.mesh.position.copy(b.pos);
  });
}

// --- A raccoon steals balls one at a time and hoards them by the stands ---
const coon = new THREE.Group();
coon.on = false;
const coonLegs = [];
let coonTail;
{
  const furN = T('fabric_n.jpg', { repeat: [3, 3] });
  const fur = (c, sh) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 1, normalMap: furN, normalScale: new THREE.Vector2(0.8, 0.8), sheen: 1, sheenColor: new THREE.Color(sh), sheenRoughness: 0.6 });
  const grey = fur(0x76767a, 0xbdbdbd);
  const dark = fur(0x1e1e21, 0x555555);
  const light = fur(0xd8d6d0, 0xffffff);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.32, 4, 10), grey);
  body.rotation.x = Math.PI / 2;
  body.position.y = 0.27;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), grey);
  head.position.set(0, 0.33, 0.3);
  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 10).rotateX(Math.PI / 2), light);
  snout.position.set(0, 0.3, 0.45);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), dark);
  nose.position.set(0, 0.3, 0.53);
  const mask = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10).scale(1.45, 0.42, 0.8), dark);
  mask.position.set(0, 0.36, 0.37);
  const brows = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10).scale(1.2, 0.25, 0.7), light);
  brows.position.set(0, 0.41, 0.38);
  coon.add(body, head, snout, nose, mask, brows);
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.1, 6), dark);
    ear.position.set(sx * 0.08, 0.46, 0.27);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 5), light);
    eye.position.set(sx * 0.06, 0.37, 0.42);
    coon.add(ear, eye);
  }
  coonTail = new THREE.Group();
  coonTail.position.set(0, 0.3, -0.28);
  coonTail.rotation.x = -0.7;
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.09, 10), i % 2 ? dark : grey);
    seg.rotation.x = Math.PI / 2;
    seg.position.z = -0.045 - i * 0.09;
    coonTail.add(seg);
  }
  coon.add(coonTail);
  for (const [lx, lz] of [
    [0.1, 0.15],
    [-0.1, 0.15],
    [0.1, -0.15],
    [-0.1, -0.15],
  ]) {
    const g = new THREE.Group();
    g.position.set(lx, 0.2, lz);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.12, 4, 6), dark);
    leg.position.y = -0.1;
    g.add(leg);
    coon.add(g);
    coonLegs.push(g);
  }
  coon.traverse((o) => (o.castShadow = true));
  coon.visible = false;
  scene.add(coon);
}
const HOARD = new THREE.Vector3(11.3, 0, WORD_Z - 2.4);
const COON_EXIT = new THREE.Vector3(13.8, 0, WORD_Z - 2.9);
state.hoardN = 0;
function startRaccoon() {
  coon.on = true;
  coon.visible = true;
  coon.position.copy(COON_EXIT);
  coon.mode = 'seek';
  coon.ball = null;
  coon.count = 0;
  coon.quota = 3 + Math.floor(Math.random() * 4);
  coon.path = [];
  sfx.chitter();
}
function coonSeek() {
  const opts = pileBalls().filter((b) => b.pos.distanceTo(HOARD) > 3.6);
  if (!opts.length || coon.count >= coon.quota) {
    coon.mode = 'leave';
    coon.path = route(coon.position, COON_EXIT, 0.3);
    return;
  }
  let best = opts[0],
    bd = Infinity;
  for (const b of opts) {
    const d = b.pos.distanceToSquared(coon.position);
    if (d < bd) {
      bd = d;
      best = b;
    }
  }
  coon.target = best;
  coon.mode = 'go';
  coon.path = route(coon.position, best.pos, 0.3);
}
function coonDrop() {
  const b = coon.ball;
  if (!b) return;
  b.carried = false;
  b.rest = false;
  b.live = false;
  b.age = 0;
  b.vel.set(rand(-1, 1), 2, rand(-1, 1));
  coon.ball = null;
}
function updateRaccoon(dt) {
  if (!coon.on) return;
  const fast = coon.mode === 'flee';
  const moving = coon.mode === 'go' || coon.mode === 'back' || coon.mode === 'leave' || fast;
  if (coon.mode === 'seek') coonSeek();
  else if (coon.mode === 'go') {
    const b = coon.target;
    if (!b.rest || b.pushed || b.carried || b.hoarded || b.flying) coon.mode = 'seek';
    else if (walkAlong(coon, coon.path, 2.6, dt)) {
      coon.mode = 'grab';
      coon.t = 0;
      b.carried = true;
      coon.ball = b;
      sfx.chitter();
    }
  } else if (coon.mode === 'grab') {
    coon.t += dt;
    if (coon.t > 0.4) {
      coon.mode = 'back';
      coon.path = route(coon.position, HOARD, 0.3);
    }
  } else if (coon.mode === 'back') {
    if (walkAlong(coon, coon.path, 2.6, dt)) {
      const b = coon.ball;
      coon.ball = null;
      b.carried = false;
      b.hoarded = true;
      flyBall(b, heapSlot(HOARD, state.hoardN++, new THREE.Vector3()).lerp(HOARD, 0.35).setY(0.2 + Math.floor(state.hoardN / 12) * 0.25));
      coon.count++;
      coon.mode = 'seek';
    }
  } else if (coon.mode === 'leave' || fast) {
    if (walkAlong(coon, coon.path, fast ? 5 : 2.6, dt)) {
      coon.on = false;
      coon.visible = false;
    }
  }
  const t = state.t;
  coonLegs.forEach((g, i) => (g.rotation.x = moving ? Math.sin(t * (fast ? 26 : 16) + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.6 : 0));
  coonTail.rotation.y = Math.sin(t * 5) * 0.3;
  coon.position.y = moving ? Math.abs(Math.sin(t * 16)) * 0.02 : 0;
  if (coon.ball) {
    coon.updateMatrixWorld();
    coon.ball.pos.copy(coon.localToWorld(tmpV.set(0, 0.32, 0.55 + coon.ball.r * 0.5)));
    coon.ball.mesh.position.copy(coon.ball.pos);
  }
}

// --- Hats land on letters. Knocking one off does nothing. ---
const HAT_KINDS = ['top', 'bowler', 'party', 'beanie', 'cap', 'chef', 'propeller'];
const partyTex = canvasTex(128, 128, (ctx, w, h) => {
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#2a9df4' : '#ffd23a';
    ctx.fillRect(0, (i * h) / 8, w, h / 8);
  }
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = pick(['#ff4d8d', '#ffffff', '#5ad16a']);
    ctx.beginPath();
    ctx.arc(rand(0, w), rand(0, h), 4, 0, 7);
    ctx.fill();
  }
});
function makeHat(kind) {
  const g = new THREE.Group();
  const M = (c, r = 0.7) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const add = (geo, mat, y = 0, x = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    g.add(m);
    return m;
  };
  const dome = (r, c, sy = 1) => {
    const m = add(new THREE.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(c), 0);
    m.scale.y = sy;
    return m;
  };
  if (kind === 'top') {
    add(new THREE.CylinderGeometry(0.36, 0.36, 0.03, 24), M(0x141414, 0.5), 0.015);
    add(new THREE.CylinderGeometry(0.22, 0.24, 0.46, 24), M(0x141414, 0.5), 0.26);
    add(new THREE.CylinderGeometry(0.245, 0.245, 0.07, 24), M(0x8a1a22), 0.07);
  } else if (kind === 'bowler') {
    add(new THREE.CylinderGeometry(0.33, 0.33, 0.03, 24), M(0x3a2618, 0.5), 0.015);
    dome(0.22, 0x3a2618, 1.1);
    add(new THREE.CylinderGeometry(0.225, 0.225, 0.05, 24), M(0x1a1210), 0.04);
  } else if (kind === 'party') {
    add(new THREE.ConeGeometry(0.19, 0.55, 24), new THREE.MeshStandardMaterial({ map: partyTex, roughness: 0.6 }), 0.275);
    add(new THREE.SphereGeometry(0.06, 10, 8), M(0xff4d8d), 0.56);
  } else if (kind === 'beanie') {
    dome(0.25, 0xd8382c, 1.05);
    add(new THREE.TorusGeometry(0.24, 0.045, 8, 24).rotateX(Math.PI / 2), M(0xb02a22), 0.03);
    add(new THREE.SphereGeometry(0.08, 10, 8), M(0xf4f1e8), 0.28);
  } else if (kind === 'cap') {
    dome(0.23, 0x1e5aa8, 0.85);
    add(new THREE.BoxGeometry(0.3, 0.025, 0.24), M(0x1e5aa8), 0.02, 0, 0.3);
    add(new THREE.SphereGeometry(0.025, 8, 6), M(0x1e5aa8), 0.2);
  } else if (kind === 'chef') {
    add(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 24), M(0xffffff, 0.9), 0.07);
    const puff = add(new THREE.SphereGeometry(0.28, 18, 12), M(0xffffff, 0.9), 0.3);
    puff.scale.set(1, 0.7, 1);
  } else {
    const cols = [0xd8382c, 0xffd23a, 0x2a9df4, 0x5ad16a];
    for (let i = 0; i < 4; i++) add(new THREE.SphereGeometry(0.23, 8, 8, (i * Math.PI) / 2, Math.PI / 2, 0, Math.PI / 2), M(cols[i]), 0).scale.y = 0.85;
    add(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 6), M(0x888888), 0.25);
    const prop = new THREE.Group();
    prop.position.y = 0.31;
    for (const r of [0, Math.PI / 2]) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.012, 0.06), M(0xd8382c));
      blade.rotation.y = r;
      prop.add(blade);
    }
    g.add(prop);
    g.userData.prop = prop;
  }
  g.traverse((o) => (o.castShadow = true));
  return g;
}
function hatSpot(L) {
  if (L.hatSpot) return L.hatSpot;
  let best = { x: 0, y: -Infinity };
  for (let x = -L.size.x / 2 + 0.12; x <= L.size.x / 2 - 0.12; x += 0.08) {
    for (let y = L.size.y / 2; y > -L.size.y / 2; y -= 0.02) {
      if (insideLetter(L, x, y)) {
        if (y > best.y + 0.02 || (Math.abs(y - best.y) <= 0.02 && Math.abs(x) < Math.abs(best.x))) best = { x, y };
        break;
      }
    }
  }
  return (L.hatSpot = best);
}
function dropHat(L) {
  if (!L || !L.alive || L.hat) return;
  const s = hatSpot(L);
  const hat = makeHat(pick(HAT_KINDS));
  hat.position.set(s.x, s.y + 6, 0);
  hat.rotation.y = rand(-0.4, 0.4);
  hat.scale.setScalar(1.5);
  hat.userData.fall = 0;
  hat.userData.y0 = s.y;
  L.mesh.add(hat);
  L.hat = hat;
}
function knockHat(L, v) {
  const h = L.hat;
  if (!h) return;
  L.hat = null;
  scene.attach(h);
  debris.push({ mesh: h, vel: v.clone().multiplyScalar(0.35).add(new THREE.Vector3(rand(-0.5, 0.5), 3, 0)), ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(7), r: 0.1, kind: 'hat', sleeping: false });
  sfx.bounce(5);
}
function updateHats(dt) {
  for (const L of letters) {
    const h = L.hat;
    if (!h) continue;
    const u = h.userData;
    if (u.fall < 1) {
      const before = u.fall;
      u.fall = Math.min(1, u.fall + dt / 0.9);
      h.position.y = u.y0 + (1 - easeOutBounce(u.fall)) * 6;
      h.rotation.y += dt * 4 * (1 - u.fall);
      if (before < 0.364 && u.fall >= 0.364) sfx.bounce(3);
    }
    if (u.prop) u.prop.rotation.y += dt * 14;
  }
}

// --- Seventh-inning stretch ---
state.stretchK = 0;

// --- Rain delay: rain, a tarp over the word, and the wave ---
const RAIN_N = 1500;
const rainDrops = [];
for (let i = 0; i < RAIN_N; i++) rainDrops.push([rand(-18, 18), rand(0, 16), rand(-14, 7)]);
const rainPos = new Float32Array(RAIN_N * 6);
const rainGeo = new THREE.BufferGeometry();
rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
const rainMat = new THREE.LineBasicMaterial({ color: 0xaab8cc, transparent: true, opacity: 0, depthWrite: false });
const rainLines = new THREE.LineSegments(rainGeo, rainMat);
rainLines.frustumCulled = false;
rainLines.visible = false;
scene.add(rainLines);
const RAIN_FOG = new THREE.Color(0x3a4048);
state.rainK = 0;
state.tarpP = 0;
const tarp = new THREE.Group();
tarp.visible = false;
scene.add(tarp);
const tarpMat = new THREE.MeshStandardMaterial({ color: 0x2d5fb3, roughness: 0.55, metalness: 0.05, side: THREE.DoubleSide });
let tarpMesh = null,
  tarpW = 1,
  tarpTop = 3;
const tarpBox = new THREE.Box3();
function buildTarp() {
  if (tarpMesh) {
    tarp.remove(tarpMesh);
    tarpMesh.geometry.dispose();
  }
  wordGroup.updateMatrixWorld(true);
  const boxes = letters.filter((L) => L.alive).map((L) => new THREE.Box3().setFromObject(L.mesh));
  const x0 = pedBox.min.x - 0.1,
    x1 = pedBox.max.x + 0.1;
  tarpW = x1 - x0;
  const zf = WORD_Z + PED_D / 2 + 0.16,
    zb = WORD_Z - PED_D / 2 - 0.16;
  let fz = WORD_Z + 0.5,
    bz = WORD_Z - 0.5;
  for (const b of boxes) {
    fz = Math.max(fz, b.max.z + 0.12);
    bz = Math.min(bz, b.min.z - 0.12);
  }
  fz = Math.min(fz, zf - 0.15);
  bz = Math.max(bz, zb + 0.15);
  const NX = 80,
    NV = 20;
  let H = [];
  for (let i = 0; i <= NX; i++) {
    const x = x0 + (i / NX) * tarpW;
    let h = PED_H + 0.3;
    for (const b of boxes) if (x > b.min.x - 0.12 && x < b.max.x + 0.12) h = Math.max(h, b.max.y + 0.12);
    H.push(h);
  }
  for (let pass = 0; pass < 4; pass++) H = H.map((h, i) => (H[Math.max(0, i - 1)] + 2 * h + H[Math.min(NX, i + 1)]) / 4);
  tarpTop = Math.max(...H);
  const pos = [];
  for (let i = 0; i <= NX; i++) {
    const x = (i / NX) * tarpW;
    const h = H[i];
    for (let j = 0; j <= NV; j++) {
      const v = j / NV;
      let y, z;
      if (v < 0.3) {
        const s = v / 0.3;
        z = zf + (fz - zf) * s;
        y = PED_H + 0.02 + (h - PED_H) * Math.sin((s * Math.PI) / 2);
      } else if (v < 0.7) {
        const s = (v - 0.3) / 0.4;
        z = fz + (bz - fz) * s;
        y = h + Math.sin(s * Math.PI) * 0.05;
      } else {
        const s = (v - 0.7) / 0.3;
        z = bz + (zb - bz) * s;
        y = h - (h - PED_H - 0.02) * (1 - Math.cos((s * Math.PI) / 2));
      }
      y += Math.sin(x * 6 + j * 0.9) * 0.025;
      pos.push(x, y, z);
    }
  }
  const idx = [];
  for (let i = 0; i < NX; i++) {
    for (let j = 0; j < NV; j++) {
      const a = i * (NV + 1) + j,
        b = a + NV + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  tarpMesh = new THREE.Mesh(geo, tarpMat);
  tarpMesh.castShadow = true;
  tarpMesh.receiveShadow = true;
  tarp.add(tarpMesh);
  tarp.position.set(x0, 0, 0);
  tarpBox.min.set(x0, PED_H, zb);
  tarpBox.max.set(x0, tarpTop + 0.05, zf);
}
function updateRain(dt) {
  const on = evtIs('rain');
  state.rainK = clamp(state.rainK + (on ? dt / 2 : -dt / 2.5), 0, 1);
  const rk = state.rainK;
  crowd.wave = rk;
  rainLines.visible = rk > 0;
  if (rk > 0) {
    rainMat.opacity = 0.5 * rk;
    for (let i = 0; i < RAIN_N; i++) {
      const d = rainDrops[i];
      d[1] -= 21 * dt;
      d[0] -= 1.6 * dt;
      if (d[1] < 0) {
        d[1] += 16;
        d[0] = rand(-18, 18);
        d[2] = rand(-14, 7);
      }
      const o = i * 6;
      rainPos[o] = d[0];
      rainPos[o + 1] = d[1];
      rainPos[o + 2] = d[2];
      rainPos[o + 3] = d[0] + 0.04;
      rainPos[o + 4] = d[1] + 0.5;
      rainPos[o + 5] = d[2];
    }
    rainGeo.attributes.position.needsUpdate = true;
    key.intensity *= 1 - 0.5 * rk;
    hemi.intensity *= 1 - 0.3 * rk;
    scene.fog.color.lerp(RAIN_FOG, 0.55 * rk);
  }
  // the tarp comes out a moment after the rain starts, and goes away after it stops
  const want = on && state.evt.t > 1.5;
  state.tarpP = clamp(state.tarpP + (want ? dt / 3.5 : -dt / 2.5), 0, 1);
  tarp.visible = state.tarpP > 0.001;
  if (tarp.visible) {
    const s = easeInOut(state.tarpP);
    tarp.scale.x = Math.max(0.001, s);
    tarpBox.max.x = tarp.position.x + tarpW * s;
  }
}

// --- Kiss cam ---
function kissPairs() {
  const out = [];
  for (let i = 0; i < letters.length - 1; i++) if (letters[i].alive && letters[i + 1].alive) out.push(i);
  return out;
}
const kissRT = new THREE.WebGLRenderTarget(640, 360);
const kissCam = new THREE.PerspectiveCamera(30, 16 / 9, 0.1, 200);
const heartPath = (ctx, x, y, s) => {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.35);
  ctx.bezierCurveTo(x - s * 0.9, y - s * 0.25, x - s * 0.4, y - s * 0.95, x, y - s * 0.45);
  ctx.bezierCurveTo(x + s * 0.4, y - s * 0.95, x + s * 0.9, y - s * 0.25, x, y + s * 0.35);
  ctx.closePath();
};
const kissOverlayTex = canvasTex(1024, 576, (ctx, w, h) => {
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = '#ff2b5b';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, w - 18, h - 18);
  for (let i = 0; i < 14; i++) {
    const f = i / 13;
    for (const [x, y] of [
      [30 + f * (w - 60), 26],
      [30 + f * (w - 60), h - 26],
    ]) {
      ctx.fillStyle = i % 2 ? '#ff8fb8' : '#ff2b5b';
      heartPath(ctx, x, y + 6, 26);
      ctx.fill();
    }
  }
  ctx.fillStyle = '#ff2b5b';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 150, h - 112, 300, 70, 35);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('KISS CAM', w / 2, h - 60);
});
// The video board hangs in front of the upper deck. It shows a live TV angle of the word,
// and the kiss cam when that event is on.
const jumbo = new THREE.Group();
const scoreCanvas = document.createElement('canvas');
scoreCanvas.width = 1024;
scoreCanvas.height = 576;
const scoreTex = new THREE.CanvasTexture(scoreCanvas);
scoreTex.colorSpace = THREE.SRGBColorSpace;
let scoreKey = '';
function drawScoreBug() {
  const key = `${stats.throws}|${stats.hits}|${stats.demolished}|${stats.restraint}`;
  if (key === scoreKey) return;
  scoreKey = key;
  const ctx = scoreCanvas.getContext('2d');
  ctx.clearRect(0, 0, 1024, 576);
  ctx.fillStyle = 'rgba(8,12,24,0.82)';
  ctx.fillRect(40, 470, 700, 70);
  ctx.fillStyle = '#c8202a';
  ctx.fillRect(40, 470, 110, 70);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 38px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LIVE', 95, 518);
  ctx.textAlign = 'left';
  ctx.font = 'bold 32px system-ui, sans-serif';
  ctx.fillText(`THROWS ${stats.throws}   HITS ${stats.hits}   DEMOLISHED ${stats.demolished}`, 172, 517);
  scoreTex.needsUpdate = true;
}
const jumboOverlayMat = new THREE.MeshBasicMaterial({ map: scoreTex, transparent: true, fog: false });
{
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.5, metalness: 0.5 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(9.0, 5.4, 0.5), frameMat);
  frame.castShadow = true;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(8.3, 4.67), new THREE.MeshBasicMaterial({ map: kissRT.texture, fog: false }));
  screen.position.z = 0.26;
  const overlay = new THREE.Mesh(new THREE.PlaneGeometry(8.3, 4.67), jumboOverlayMat);
  overlay.position.z = 0.27;
  jumbo.add(frame, screen, overlay);
  for (const sx of [-1, 1]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 2.4), frameMat);
    strut.position.set(sx * 3.2, 1.8, -1.4);
    jumbo.add(strut);
  }
  jumbo.scale.setScalar(1.25);
  scene.add(jumbo);
}
const tvCam = new THREE.PerspectiveCamera(30, 16 / 9, 0.1, 300);
let boardFrame = 0;
state.jumboK = 0;
const kissMid = new THREE.Vector3();
function updateKiss(dt) {
  const on = evtIs('kisscam');
  // centered on narrow phones, off to the right on wide screens
  const narrow = camera.aspect < 1;
  // it comes down a little for the cap shuffle, so the caps are in reach
  state.capK = clamp((state.capK || 0) + (evtIs('capshuffle') ? dt / 1.5 : -dt / 1.5), 0, 1);
  const ck = easeInOut(state.capK);
  const ja = narrow ? 0 : 0.4 - 0.1 * ck,
    jr = 27.6;
  jumbo.position.set(Math.sin(ja) * jr, (narrow ? 19.2 : 18.4) - 2.6 * ck, WORD_Z - Math.cos(ja) * jr);
  jumbo.rotation.y = -ja;
  jumboOverlayMat.map = state.kiss && on ? kissOverlayTex : scoreTex;
  drawScoreBug();
  const K = state.kiss;
  if (!K) return;
  const { a, b } = K;
  const e = on ? state.evt.t : 99;
  if (!a.alive || !b.alive) K.broken = true;
  if (K.broken || !on || e > 15) K.p = Math.max(0, K.p - dt / 2.5);
  else if (e > 3) K.p = Math.min(1, K.p + dt / 6);
  const ep = easeInOut(K.p);
  const gap = b.rest.x - b.size.x / 2 - (a.rest.x + a.size.x / 2);
  const off = Math.max(0.02, gap / 2 + 0.04) * ep;
  a.kLean = -0.3 * ep;
  b.kLean = 0.3 * ep;
  a.kOff = off;
  b.kOff = -off;
  if (on && !K.kissed && K.p >= 1) {
    K.kissed = true;
    K.blush = 1;
    sfx.mwah();
    sfx.cheer(1.4, 3.5);
    crowd.excite(1.3, 3);
    wordGroup.localToWorld(kissMid.set((a.rest.x + b.rest.x) / 2, a.rest.y + a.size.y / 2, 0.5));
    for (let i = 0; i < 16; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex, color: pick([0xff4d8d, 0xff2b5b, 0xff8fb8]), transparent: true, depthWrite: false }));
      sp.position.copy(kissMid).add(tmpV.set(rand(-0.6, 0.6), rand(-0.2, 0.4), rand(0, 0.3)));
      sp.scale.setScalar(rand(0.25, 0.45));
      scene.add(sp);
      hearts.push({ sp, life: rand(0, 0.6), vy: rand(0.8, 1.8) });
    }
  }
  if (on && !K.kissed && e > 3) {
    K.oohT -= dt;
    if (K.oohT <= 0) {
      K.oohT = 2.3;
      sfx.ooh();
      crowd.excite(0.35, 1.2);
    }
  }
  K.blush = Math.max(0, (K.blush || 0) - dt / 6);
  a.kissBlush = b.kissBlush = K.blush;
  if (K.p <= 0 && (K.broken || !on)) {
    a.kLean = b.kLean = a.kOff = b.kOff = 0;
    a.kissBlush = b.kissBlush = 0;
    if (!on) state.kiss = null;
  }
  if (K.broken && on && state.evt.t > 1) endEvent();
}
function preRender() {
  // the board refreshes every other frame (and shows the cap shuffle instead of a feed)
  if (evtIs('capshuffle')) return;
  if (boardFrame++ % 2 && !TEST) return;
  const K = state.kiss;
  const t = state.t;
  let cam = tvCam;
  if (K && evtIs('kisscam')) {
    wordGroup.localToWorld(kissMid.set((K.a.rest.x + K.b.rest.x) / 2, K.a.rest.y, 0));
    kissCam.position.copy(kissMid).add(tmpV.set(Math.sin(t * 0.7) * 0.12, 0.3 + Math.sin(t * 1.1) * 0.05, 5.4));
    kissCam.lookAt(kissMid.x, kissMid.y + 0.1, kissMid.z);
    cam = kissCam;
  } else {
    tvCam.position.set(-7.5 + Math.sin(t * 0.13) * 0.6, 2.4 + Math.sin(t * 0.21) * 0.15, WORD_Z + 7.5);
    tvCam.lookAt(0.8, 2.4, WORD_Z);
  }
  jumbo.visible = false;
  renderer.setRenderTarget(kissRT);
  renderer.render(scene, cam);
  renderer.setRenderTarget(null);
  jumbo.visible = true;
}

// --- Event hooks for the new modes ---
Object.assign(EVENT_FX, {
  egg: { enter() {}, exit() {} },
  honey: { enter() {}, exit() {} },
  catcher: { enter() {}, exit() {} },
  otherwouter: {
    enter() {
      if (state.evt.both === undefined) state.evt.both = Math.random() < 0.35;
      otherShow();
      if (state.evt.both) {
        wouterEnter();
        banner('WOUTER DE BACKER', 'Both of them.', 2800);
      }
    },
    exit() {
      otherHide();
      if (wouter.visible && !wouter.leaving) wouterExit();
    },
  },
  stretch: {
    enter() {
      state.waltzN = 0;
      state.waltzT = 0.3;
      crowd.excite(0.6, 3);
      sfx.cheer(0.8, 2.5);
    },
    exit() {},
  },
  rain: {
    enter() {
      buildTarp();
      state.tarpP = 0;
      sfx.rain(true);
    },
    exit() {
      sfx.rain(false);
    },
  },
  kisscam: {
    enter() {
      const i = pick(kissPairs());
      state.kiss = { a: letters[i], b: letters[i + 1], p: 0, kissed: false, oohT: 0.5, blush: 0 };
      sfx.ooh();
      crowd.excite(0.35, 3);
    },
    exit() {},
  },
});
// Wouter can now show up alongside the other one
const wouterEnter = EVENT_FX.wouter.enter;
const wouterExit = EVENT_FX.wouter.exit;
EVENT_FX.wouter.enter = function () {
  if (state.evt.both === undefined) state.evt.both = Math.random() < 0.35;
  wouterEnter();
  if (state.evt.both) {
    otherShow();
    banner('WOUTER DE BACKER', 'Both of them.', 2800);
  }
};
EVENT_FX.wouter.exit = function () {
  wouterExit();
  otherHide();
};

// --- Hooks the rest of the game calls ---
function afterThrow(b) {
  afterThrowMore(b);
  if (b.kind === 'egg') eggBalls.push(b);
  if (b.kind === 'catcher') {
    b.ph = rand(0, 6.28);
    b.spin = 5;
    b.mesh.scale.setScalar(0.4);
    thrownCatchers.push(b);
  }
}
function afterHit(L, b, lp) {
  if (stache && (L === stache.a || L === stache.b)) knockStache(b.vel);
  // a hit near the top of a letter knocks its hat off too
  if (L.hat && L.hat.userData.fall >= 1 && lp.y > L.hatSpot.y - 0.45 && Math.abs(lp.x - L.hatSpot.x) < 0.6) knockHat(L, tmpV2.set(rand(-1, 1), 2, -3));
  if (b.kind === 'egg' && !b.cracked) return crackEggOn(L, b, lp);
  if (b.kind === 'honey') {
    b.honeyL = L;
    makeSticky(L);
    return;
  }
  if (L.alive && L.honey && STICKY.has(b.kind) && !b.stuck) stickBall(L, b, lp);
}
// balls against the tarp, the visitors and the hats
const visC = new THREE.Vector3();
function bounceOffSphere(b, c, r) {
  const d = b.pos.distanceTo(c);
  if (d > r + b.r || d < 1e-6) return false;
  const n = tmpV2.copy(b.pos).sub(c).divideScalar(d);
  const vn = b.vel.dot(n);
  if (vn < 0) b.vel.addScaledVector(n, -1.4 * vn);
  b.pos.copy(c).addScaledVector(n, r + b.r);
  b.live = false;
  sfx.bounce(b.vel.length());
  return true;
}
function extraCollide(b) {
  if (evtIs('capshuffle') && cap.phase === 'wait' && b.live && capHit(b)) return;
  if (thirdW.visible && !thirdW.leaving && b.live && b.pos.distanceTo(tmpV2.set(thirdW.position.x, 1.4, thirdW.position.z)) < 0.6 + b.r) {
    b.vel.multiplyScalar(-0.3);
    b.live = false;
    b.didHit = true;
    thirdShrug();
  }
  if (tarp.visible && collideBox(b.pos, b.vel, b.r, tarpBox, 0.25, 0.7)) {
    b.live = false;
    sfx.bounce(b.vel.length());
  }
  if (horse.on && collideBox(b.pos, b.vel, b.r, horseBox, 0.4, 0.8)) {
    b.live = false;
    sfx.bounce(b.vel.length());
  }
  if (mower.on) bounceOffSphere(b, visC.copy(mower.position).setY(0.75), 0.95);
  if (coon.on && bounceOffSphere(b, visC.copy(coon.position).setY(0.28), 0.32)) {
    coonDrop();
    coon.mode = 'flee';
    coon.path = route(coon.position, COON_EXIT, 0.3);
    sfx.chitter();
  }
  if (otherW.visible && !otherW.leaving && b.live && b.pos.distanceTo(tmpV2.set(otherW.position.x, 1.5, otherW.position.z)) < 0.65 + b.r) {
    b.vel.multiplyScalar(-0.3);
    b.live = false;
    b.didHit = true;
    joyOther(0.25);
  }
  for (const L of letters) {
    const h = L.hat;
    if (!h || !L.alive || h.userData.fall < 1 || !b.live) continue;
    if (b.pos.distanceTo(h.localToWorld(visC.set(0, 0.17, 0))) < 0.42 + b.r) knockHat(L, b.vel);
  }
}
// what's in your hand
for (const [k, make] of [
  ['egg', makeEgg],
  ['honey', makeHoneyJar],
  ['catcher', makeThrownCatcher],
]) {
  heldLooks[k] = make();
  heldLooks[k].traverse((o) => (o.castShadow = false));
  heldLooks[k].visible = false;
  if (k === 'egg') heldLooks[k].scale.setScalar(1.05);
  if (k === 'catcher') {
    // a whole (small, from here) man, carried sideways
    heldLooks[k].scale.setScalar(0.42);
    heldLooks[k].rotation.z = Math.PI / 2;
    applyPose(heldLooks[k].userData.fig, SPRAWL, 1);
  }
  held.add(heldLooks[k]);
}

// visitors and hats run on their own clocks
state.hatCD = rand(25, 50);
state.horseCD = rand(70, 130);
state.mowCD = rand(50, 80);
state.coonCD = rand(40, 75);
function updateAmbient(dt) {
  if (state.busy) return;
  state.hatCD -= dt;
  if (state.hatCD <= 0) {
    state.hatCD = rand(45, 90);
    const opts = letters.filter((L) => L.alive && !L.hat);
    if (opts.length && !evtIs('rain') && state.phase !== 'rebuilding') dropHat(pick(opts));
  }
  state.horseCD -= dt;
  if (state.horseCD <= 0 && !horse.on) {
    startHorse();
    state.horseCD = rand(150, 260);
  }
  state.mowCD -= dt;
  if (state.mowCD <= 0 && !mower.on) {
    state.mowCD = 4;
    if (pileBalls().filter((b) => !b.heaped).length >= 14 && !evtIs('rain')) {
      startMower();
      state.mowCD = rand(150, 240);
    }
  }
  state.coonCD -= dt;
  if (state.coonCD <= 0 && !coon.on) {
    state.coonCD = 5;
    if (pileBalls().length >= 4) {
      startRaccoon();
      state.coonCD = rand(70, 140);
    }
  }
}
function updateExtras(dt) {
  // letters that die lose their honey, egg and hat
  for (const L of letters) if (!L.alive && (L.honey || L.hat || L.decals?.length)) clearLetterExtras(L);
  for (const L of letters) {
    if (!L.honey) continue;
    L.honey.t += dt;
    const k = easeOut(Math.min(L.honey.t / 4, 1));
    for (const d of L.honey.drips) d.scale.y = Math.max(0.01, d.userData.goal * k * (1 + Math.sin(state.t * 1.3 + d.position.x * 5) * 0.06));
  }
  for (const p of puddles) {
    if (p.t >= 1) continue;
    p.t = Math.min(1, p.t + dt / 1.2);
    p.m.scale.setScalar(0.2 + (p.goal - 0.2) * easeOut(p.t));
  }
  updateStuck();
  updateEggs(dt);
  updateChicks(dt);
  updateFlying(dt);
  updateThrownCatchers(dt);
  updateOther(dt);
  updateHorse(dt);
  updateMower(dt);
  updateRaccoon(dt);
  updateHats(dt);
  updateRain(dt);
  updateKiss(dt);
  // stretch: everybody up, letters too, and the organ plays the only two notes it knows
  state.stretchK = clamp(state.stretchK + (evtIs('stretch') ? dt / 1.6 : -dt / 1.2), 0, 1);
  const sk = easeInOut(state.stretchK);
  crowd.stand = sk;
  letters.forEach((L, i) => (L.stretch = 1 + 0.45 * sk * (0.8 + 0.2 * Math.sin(state.t * 0.9 + i * 0.7))));
  if (evtIs('stretch')) {
    state.waltzT += dt;
    while (state.waltzT >= 0.42) {
      state.waltzT -= 0.42;
      const n = state.waltzN++;
      const lowBar = Math.floor(n / 3) % 2 === 0;
      if (n % 3 === 0) sfx.organNote(lowBar ? 110 : 130.81, 0.38, 0.22);
      else {
        sfx.organNote(440, 0.28, 0.1);
        sfx.organNote(523.25, 0.28, 0.1);
      }
    }
  }
  updateAmbient(dt);
  updateMore(dt);
}


// ===========================================================================
// Even more: beach balls, T-shirts, thrown fans, watermelons, a mustache, a pigeon, nerves,
// a field invader, seagulls, a third Wouter, a pretzel, a blackout, bobbleheads, a cap shuffle,
// and fans who throw your balls back.
// ===========================================================================
Object.assign(EVENTS, {
  beach: { title: 'BEACH BALL', sub: '', dur: 24 },
  tshirt: { title: 'T-SHIRT CANNON', sub: '', dur: 24 },
  throwfan: { title: 'THROW A FAN', sub: '', dur: 32 },
  melon: { title: 'WATERMELON', sub: '', dur: 24 },
  outage: { title: 'POWER OUTAGE', sub: '', dur: 24 },
  bobble: { title: 'BOBBLEHEAD NIGHT', sub: '', dur: 24 },
  capshuffle: { title: 'CAP SHUFFLE', sub: 'Throw at the cap with the ball under it.', dur: 36 },
  thirdwouter: { title: 'WOUTER DE BACKER', sub: 'No opinion about his name.', dur: 26 },
});
const onField = (x, z) => stadium.floorAt(x, z, 0) === null && Math.abs(x) < 12 && z < 8;
const rndColor = (list) => new THREE.Color(pick(list));
const SHIRTS = [0x1b2a4a, 0xb3202e, 0xf2f2ee, 0x2f6b3a, 0xe3c23a, 0x4a4f57, 0x7ab4e0, 0xd9772b];
const SKINS = [0xf3d0b0, 0xe8b98f, 0xd9a074, 0xc68642, 0xa86b3c, 0x8d5524, 0x6b4226, 0x3b2219];
const HAIRS = [0x120d0a, 0x3b2618, 0x5a3a22, 0xb8925a, 0x9a9a9a, 0x7a3a1e];
// any makeHuman person, wrapped so applyPose (and the thrown-person code) can move them
function poseable(h, scale = 0.79) {
  h.root.scale.setScalar(scale);
  h.root.traverse((o) => (o.castShadow = true));
  h.root.userData = { hips: h.hips, torso: h.torso, head: h.head, arms: h.arms, legs: h.legs, pose: { hipY: 1.12, torso: 0, thigh: [0, 0], knee: [0, 0], arm: [0, 0], armZ: [0.12, 0.12], splay: 0 } };
  return h.root;
}
const randomFan = (extra = {}) => makeHuman({ skin: pick(SKINS), shirt: pick(SHIRTS), pants: pick([0x2c3e60, 0x34465f, 0x232a36, 0xa58c62, 0x1e1e1e]), hair: pick(HAIRS), hairStyle: pick(['short', 'side', 'curly', 'bald', 'short']), sleeves: Math.random() < 0.6 ? 'short' : 'long', mood: pick(['neutral', 'happy']), fabricNormal: clothN, ...extra });
// running, for people who run: legs and arms swing, a forward lean
function runPose(fig, ph, amt = 1) {
  const s = Math.sin(ph);
  applyPose(fig, { hipY: 1.08 + Math.abs(Math.cos(ph)) * 0.05, torso: 0.22 * amt, thigh: [s * 0.95 * amt, -s * 0.95 * amt], knee: [Math.max(0, -s) * 1.3 * amt + 0.2, Math.max(0, s) * 1.3 * amt + 0.2], arm: [-s * 0.9 * amt, s * 0.9 * amt], armZ: [0.15, 0.15], splay: 0 }, 1);
}
const LIE_DOWN = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);

// --- Beach ball: huge, light and floaty; the crowd bats it around the stands ---
const BEACH_R = 0.55;
const beachGeo = (() => {
  const g = new THREE.SphereGeometry(BEACH_R, 48, 32);
  const cols = [0xd8282a, 0xf4f1e8, 0x1f5ec2, 0xf2c21a, 0xf4f1e8, 0x2a9a46].map((c) => new THREE.Color(c));
  const p = g.attributes.position;
  const ca = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / BEACH_R;
    let c = cols[Math.floor(((Math.atan2(p.getZ(i), p.getX(i)) / (Math.PI * 2) + 1) % 1) * 6) % 6];
    if (Math.abs(y) > 0.9) c = cols[1];
    ca.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(ca, 3));
  return g;
})();
const beachMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 });
function makeBeachBall() {
  const g = new THREE.Group();
  const m = new THREE.Mesh(beachGeo, beachMat);
  m.castShadow = true;
  g.add(m);
  return g;
}
const beachBalls = [];
function updateBeachBalls() {
  for (const b of beachBalls) {
    const floor = stadium.floorAt(b.pos.x, b.pos.z, b.pos.y);
    if (floor === null || b.vel.y > 0.5 || b.pos.y - floor > b.r + 0.12 || (b.batT ?? -9) > state.t - 0.4) continue;
    // in the stands: somebody bats it up again
    const dz = b.pos.z - WORD_Z;
    const R = Math.hypot(b.pos.x, dz) || 1;
    const rx = b.pos.x / R,
      rz = dz / R;
    b.vel.set(rz * rand(-3, 3) + rx * rand(-0.6, 1.1), rand(5.5, 7.5), -rx * rand(-3, 3) + rz * rand(-0.6, 1.1));
    b.rest = false;
    b.live = false;
    b.age = 0;
    b.batT = state.t;
    crowd.act(b.pos);
    crowd.excite(0.3, 0.6);
    sfx.bounce(6, true);
  }
}

// --- T-shirt cannon: rolled shirts fired at the stands ---
const shirtGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.42, 20).rotateZ(Math.PI / 2);
const bandGeo = new THREE.TorusGeometry(0.113, 0.012, 6, 20).rotateY(Math.PI / 2);
const bandMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.6 });
const shirtMats = [0x1b2a4a, 0xb3202e, 0xf2f2ee].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, normalMap: clothN }));
function makeShirtRoll() {
  const g = new THREE.Group();
  const mat = pick(shirtMats);
  const roll = new THREE.Mesh(shirtGeo, mat);
  roll.castShadow = true;
  g.add(roll);
  for (const x of [-0.1, 0.1]) {
    const b = new THREE.Mesh(bandGeo, bandMat);
    b.position.x = x;
    g.add(b);
  }
  g.userData.mat = mat;
  return g;
}
function makeCannon() {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x3a3f47, roughness: 0.35, metalness: 0.8 });
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.9, 24, 1, true).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x3a3f47, roughness: 0.35, metalness: 0.8, side: THREE.DoubleSide }));
  const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.3, 4, 12).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xc8202a, roughness: 0.4, metalness: 0.3 }));
  tank.position.set(0, -0.17, 0.15);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.08), metal);
  grip.position.set(0, -0.2, 0.32);
  const peek = makeShirtRoll();
  peek.rotation.y = Math.PI / 2;
  peek.position.z = -0.3;
  g.add(tube, tank, grip, peek);
  return g;
}
const shirtOutline = (() => {
  const s = new THREE.Shape();
  [
    [-0.18, -0.3],
    [0.18, -0.3],
    [0.18, 0.12],
    [0.32, 0.04],
    [0.38, 0.16],
    [0.2, 0.3],
    [0.08, 0.3],
    [0, 0.25],
    [-0.08, 0.3],
    [-0.2, 0.3],
    [-0.38, 0.16],
    [-0.32, 0.04],
    [-0.18, 0.12],
  ].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  return new THREE.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: false }).rotateX(-Math.PI / 2);
})();
const shirts = [];
function updateShirts() {
  for (const b of shirts) {
    if (b.done || b.live) continue;
    const floor = stadium.floorAt(b.pos.x, b.pos.z, b.pos.y);
    if (floor !== null) {
      // caught in the stands
      b.done = true;
      b.rest = true;
      b.mesh.visible = false;
      crowd.act(b.pos);
      crowd.excite(0.8, 1.2);
      sfx.cheer(0.6, 1.4);
    } else if (b.rest || (b.pos.y < b.r + 0.02 && b.vel.length() < 1)) {
      // on the field it unrolls
      b.done = true;
      b.rest = true;
      b.mesh.visible = false;
      const flat = new THREE.Mesh(shirtOutline, b.mesh.userData.mat);
      flat.position.set(b.pos.x, groundAt(b.pos.x, b.pos.z) + 0.012, b.pos.z);
      flat.rotation.y = rand(0, 6.28);
      flat.receiveShadow = true;
      scene.add(flat);
    }
  }
}

// --- Watermelon: bursts into rind, flesh and seeds ---
const MELON_R = 0.3;
const melonTex = canvasTex(512, 256, (ctx, w, h) => {
  ctx.fillStyle = '#5f9a3a';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#1f4f1c';
  for (let i = 0; i < 16; i++) {
    const x = (i / 16) * w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    for (let y = 0; y <= h; y += 8) ctx.lineTo(x + Math.sin(y * 0.08 + i) * 6 + 4, y);
    for (let y = h; y >= 0; y -= 8) ctx.lineTo(x + Math.sin(y * 0.08 + i) * 6 + 18, y);
    ctx.fill();
  }
});
const melonMat = new THREE.MeshStandardMaterial({ map: melonTex, roughness: 0.35 });
const melonGeo = new THREE.SphereGeometry(1, 40, 24).scale(MELON_R * 1.2, MELON_R * 0.9, MELON_R * 0.9);
const rindMat = new THREE.MeshStandardMaterial({ color: 0x2f6a2a, roughness: 0.4 });
const fleshMat = new THREE.MeshStandardMaterial({ color: 0xe8384a, roughness: 0.55 });
const seedMat = new THREE.MeshStandardMaterial({ color: 0x120c08, roughness: 0.2 });
const chunkGeoM = new THREE.DodecahedronGeometry(0.08, 0);
const seedGeo = new THREE.SphereGeometry(0.012, 6, 4).scale(1, 0.6, 1.7);
function makeMelon() {
  const g = new THREE.Group();
  const m = new THREE.Mesh(melonGeo, melonMat);
  m.castShadow = true;
  g.add(m);
  return g;
}
function burstMelon(b) {
  b.splatted = true;
  b.rest = true;
  b.mesh.visible = false;
  const at = b.pos.clone();
  const piece = (geo, mat, s, speed) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(at);
    m.scale.setScalar(s);
    m.castShadow = true;
    scene.add(m);
    debris.push({ mesh: m, vel: b.vel.clone().multiplyScalar(0.15).add(new THREE.Vector3(rand(-1, 1), rand(0.6, 1.6), rand(-1, 1)).multiplyScalar(speed)), ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(8), r: 0.05 * s, kind: 'food', sleeping: false });
  };
  for (let i = 0; i < 9; i++) piece(chunkGeoM, rindMat, rand(0.8, 1.5), 3);
  for (let i = 0; i < 9; i++) piece(chunkGeoM, fleshMat, rand(0.7, 1.3), 3.5);
  for (let i = 0; i < 24; i++) piece(seedGeo, seedMat, 1, 4);
  spawnDust(at, 8, 1.2, 0xe8384a);
  sfx.squelch();
}

// --- Throw a fan: the crowd passes someone down to the front row, then tosses them to you ---
const fanSurf = { mode: 'idle', t: 0, fig: null };
const surfQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2 + 0.55);
function makeThrownFan() {
  const wrap = new THREE.Group();
  const fig = poseable(randomFan());
  fig.position.y = -0.95;
  wrap.add(fig);
  wrap.userData.fig = fig;
  return wrap;
}
function startSurf() {
  const phi = rand(-0.6, 0.6);
  const fig = poseable(randomFan({ shirt: pick([0xf2c21a, 0xff7a1a, 0xe8384a, 0xf2f2ee, 0x3fb0e8]) }));
  const wrap = new THREE.Group();
  fig.position.y = -0.95;
  wrap.add(fig);
  wrap.userData.fig = fig;
  scene.add(wrap);
  applyPose(fig, SPRAWL, 1);
  Object.assign(fanSurf, { mode: 'surf', t: 0, wrap, phi, actT: 0 });
}
function updateFanSurf(dt) {
  const s = fanSurf;
  if (s.mode === 'idle' && evtIs('throwfan')) startSurf();
  if (s.mode === 'surf') {
    s.t += dt;
    const k = Math.min(1, s.t / 3.2);
    const R = 22 - k * 8.4;
    const floor = stadium.floorAt(Math.sin(s.phi) * R, WORD_Z - Math.cos(s.phi) * R, 5) ?? 1.1;
    s.wrap.position.set(Math.sin(s.phi) * R, floor + 3.0 + Math.sin(s.t * 9) * 0.06, WORD_Z - Math.cos(s.phi) * R);
    // feet first, leaning back on the crowd's hands so you can see them coming
    s.wrap.quaternion.setFromAxisAngle(UP, -s.phi).multiply(surfQ);
    s.wrap.rotateY(Math.sin(s.t * 3) * 0.15);
    s.wrap.scale.setScalar(1.3);
    // hands go up under them as they pass
    s.actT -= dt;
    if (s.actT <= 0) {
      s.actT = 0.08;
      for (const o of [-0.9, 0, 0.9]) crowd.act(tmpV.set(s.wrap.position.x + o * Math.cos(s.phi) + rand(-0.4, 0.4), floor, s.wrap.position.z + o * Math.sin(s.phi) + rand(-0.6, 0.6)));
    }
    if (k >= 1) {
      s.mode = 'toss';
      s.t = 0;
      s.from = s.wrap.position.clone();
      crowd.excite(0.6, 1);
    }
  } else if (s.mode === 'toss') {
    // tossed out of the front row, over the field, into your hands
    s.t += dt;
    const k = Math.min(1, s.t / 0.9);
    held.getWorldPosition(tmpV2);
    s.wrap.position.lerpVectors(s.from, tmpV2, easeInOut(k));
    s.wrap.position.y += Math.sin(Math.PI * k) * 4;
    s.wrap.rotateX(dt * 6);
    s.wrap.scale.setScalar(1.3 - 0.85 * k);
    if (k >= 1) {
      scene.remove(s.wrap);
      s.mode = 'ready';
      state.heldAppear = 0;
      setHeldLook();
    }
  }
}

// --- The mustache: stuck across two letters, until a hit knocks it off ---
let stache = null;
const stacheGeo = (() => {
  const s = new THREE.Shape();
  s.moveTo(0, 0.12);
  s.bezierCurveTo(0.3, 0.32, 0.75, 0.25, 0.95, 0.02);
  s.bezierCurveTo(1.12, -0.14, 1.32, 0.04, 1.3, 0.24);
  s.bezierCurveTo(1.42, 0.05, 1.22, -0.36, 0.86, -0.2);
  s.bezierCurveTo(0.6, -0.08, 0.28, -0.18, 0, -0.04);
  s.bezierCurveTo(-0.28, -0.18, -0.6, -0.08, -0.86, -0.2);
  s.bezierCurveTo(-1.22, -0.36, -1.42, 0.05, -1.3, 0.24);
  s.bezierCurveTo(-1.32, 0.04, -1.12, -0.14, -0.95, 0.02);
  s.bezierCurveTo(-0.75, 0.25, -0.3, 0.32, 0, 0.12);
  return new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 4, curveSegments: 24 });
})();
const stacheMat = new THREE.MeshStandardMaterial({ color: 0x15100c, roughness: 0.75, normalMap: clothN, normalScale: new THREE.Vector2(1.2, 1.2) });
function stickStache() {
  const pairs = kissPairs();
  if (!pairs.length) return;
  const i = pick(pairs);
  const a = letters[i],
    b = letters[i + 1];
  const m = new THREE.Mesh(stacheGeo, stacheMat);
  m.castShadow = true;
  m.position.set((a.rest.x + b.rest.x) / 2, Math.min(a.rest.y, b.rest.y) - 0.05, Math.max(a.front, b.front) + 0.04);
  m.scale.setScalar(0.01);
  wordGroup.add(m);
  stache = { m, a, b, t: 0 };
  sfx.splat(false);
}
function knockStache(v) {
  if (!stache) return;
  const m = stache.m;
  stache = null;
  scene.attach(m);
  debris.push({ mesh: m, vel: (v ? v.clone().multiplyScalar(0.25) : new THREE.Vector3()).add(new THREE.Vector3(rand(-1, 1), 2.5, 1.5)), ang: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(5), r: 0.06, kind: 'hat', sleeping: false });
}
function updateStache(dt) {
  if (!stache) return;
  stache.t += dt;
  const k = Math.min(1, stache.t / 0.35);
  stache.m.scale.setScalar(Math.max(0.01, k < 1 ? easeOutBack(k) : 1));
  if (!stache.a.alive || !stache.b.alive) knockStache(null);
}

// --- A pigeon on a letter ---
const pigeon = new THREE.Group();
pigeon.on = false;
const pigeonWings = [];
let pigeonHead;
{
  const grey = new THREE.MeshPhysicalMaterial({ color: 0x8b909a, roughness: 0.9, sheen: 0.6, sheenColor: new THREE.Color(0xcfd6e0) });
  const darkG = new THREE.MeshPhysicalMaterial({ color: 0x5c616b, roughness: 0.85, sheen: 0.5, sheenColor: new THREE.Color(0xa0a8b4) });
  const neck = new THREE.MeshPhysicalMaterial({ color: 0x4d6a58, roughness: 0.4, iridescence: 1, iridescenceIOR: 1.6, sheen: 0.4, sheenColor: new THREE.Color(0x8a5aa8) });
  const add = (geo, mat, x, y, z, parent = pigeon) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  add(new THREE.SphereGeometry(1, 20, 14).scale(0.1, 0.09, 0.17), grey, 0, 0.13, 0);
  add(new THREE.SphereGeometry(1, 16, 12).scale(0.065, 0.07, 0.07), neck, 0, 0.2, 0.1);
  pigeonHead = new THREE.Group();
  pigeonHead.position.set(0, 0.26, 0.13);
  pigeon.add(pigeonHead);
  add(new THREE.SphereGeometry(0.048, 16, 12), darkG, 0, 0, 0, pigeonHead);
  const beak = add(new THREE.ConeGeometry(0.012, 0.045, 8).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a2626, roughness: 0.4 }), 0, -0.01, 0.06, pigeonHead);
  beak.castShadow = false;
  for (const sx of [-1, 1]) {
    add(new THREE.SphereGeometry(0.009, 8, 6), new THREE.MeshStandardMaterial({ color: 0xe05a1a, roughness: 0.1 }), sx * 0.033, 0.012, 0.03, pigeonHead);
    const w = new THREE.Group();
    w.position.set(sx * 0.08, 0.17, 0.0);
    add(new THREE.SphereGeometry(1, 14, 10).scale(0.03, 0.06, 0.16), darkG, sx * 0.02, -0.02, -0.03, w);
    pigeon.add(w);
    w.userData.sx = sx;
    pigeonWings.push(w);
    add(new THREE.CylinderGeometry(0.008, 0.008, 0.07, 6), new THREE.MeshStandardMaterial({ color: 0xc4636a, roughness: 0.6 }), sx * 0.03, 0.035, 0.02);
  }
  add(new THREE.BoxGeometry(0.09, 0.015, 0.12), darkG, 0, 0.12, -0.2);
  pigeon.visible = false;
  scene.add(pigeon);
}
const pigeonLocal = new THREE.Vector3();
function landPigeon() {
  const opts = letters.filter((L) => L.alive && !L.hat);
  if (!opts.length) return;
  const L = pick(opts);
  const s = hatSpot(L);
  Object.assign(pigeon, { on: true, L, mode: 'in', t: 0, from: new THREE.Vector3(rand(-10, 10), 22, WORD_Z - 30), stay: rand(18, 32) });
  pigeon.local = new THREE.Vector3(s.x, s.y + 0.02, 0);
  pigeon.visible = true;
}
function pigeonFlyOff() {
  if (!pigeon.on || pigeon.mode === 'out') return;
  pigeon.mode = 'out';
  pigeon.t = 0;
  pigeon.from = pigeon.position.clone();
  pigeon.to = new THREE.Vector3(rand(-14, 14), 24, WORD_Z - 34);
  sfx.flap?.();
}
function updatePigeon(dt) {
  if (!pigeon.on) return;
  pigeon.t += dt;
  const flap = pigeon.mode !== 'perch';
  for (const w of pigeonWings) w.rotation.z = flap ? w.userData.sx * (0.3 + Math.sin(pigeon.t * 28) * 0.9) : w.userData.sx * 0.05;
  if (pigeon.mode === 'in' || pigeon.mode === 'perch') {
    if (!pigeon.L.alive) return pigeonFlyOff();
    pigeon.L.mesh.updateMatrixWorld();
    const perch = pigeon.L.mesh.localToWorld(pigeonLocal.copy(pigeon.local));
    if (pigeon.mode === 'in') {
      const k = Math.min(1, pigeon.t / 2.4);
      pigeon.position.lerpVectors(pigeon.from, perch, easeOut(k));
      pigeon.lookAt(perch.x, pigeon.position.y, perch.z + 0.001);
      if (k >= 1) {
        pigeon.mode = 'perch';
        pigeon.t = 0;
        sfx.coo();
      }
    } else {
      pigeon.position.copy(perch);
      pigeon.rotation.set(0, Math.sin(pigeon.t * 0.6) * 1.2, 0);
      pigeonHead.rotation.x = Math.max(0, Math.sin(pigeon.t * 9)) * 0.8 * (Math.sin(pigeon.t * 0.7) > 0.3 ? 1 : 0);
      if (Math.random() < dt * 0.3) sfx.coo();
      if (pigeon.t > pigeon.stay) pigeonFlyOff();
      // anything coming its way and it's gone
      for (const b of balls) if (b.live && b.pos.distanceTo(pigeon.position) < 4.5) pigeonFlyOff();
    }
  } else if (pigeon.mode === 'out') {
    const k = Math.min(1, pigeon.t / 2.2);
    pigeon.position.lerpVectors(pigeon.from, pigeon.to, easeInOut(k));
    pigeon.position.y += Math.sin(Math.PI * k) * 1.5;
    pigeon.lookAt(pigeon.to);
    if (k >= 1) {
      pigeon.on = false;
      pigeon.visible = false;
    }
  }
}

// --- Nerves: the letters tremble and sweat while you wind up a max-power throw ---
const sweatMat = new THREE.MeshStandardMaterial({ color: 0xcfe9ff, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.75, envMapIntensity: 2 });
const sweatGeo = new THREE.SphereGeometry(0.036, 10, 8).scale(1, 1.35, 0.6);
const drops = [];
state.nerves = 0;
function updateSweat(dt) {
  state.nerves = state.charging ? clamp((state.power - 0.55) / 0.4, 0, 1) : Math.max(0, state.nerves - dt * 3);
  const k = state.nerves;
  if (k > 0 && drops.length < 140) {
    let n = Math.floor(k * 34 * dt + Math.random());
    while (n-- > 0) {
      const L = pick(letters);
      if (!L.alive) continue;
      const x = rand(-L.size.x / 2, L.size.x / 2),
        y = rand(0, L.size.y / 2);
      if (!insideLetter(L, x, y)) continue;
      const d = new THREE.Mesh(sweatGeo, sweatMat);
      d.position.set(x, y, L.front + 0.025);
      d.scale.setScalar(rand(0.6, 1.3));
      L.mesh.add(d);
      drops.push({ d, L, v: rand(0.2, 0.5) });
    }
  }
  for (let i = drops.length - 1; i >= 0; i--) {
    const o = drops[i];
    o.v += dt * 0.8;
    o.d.position.y -= o.v * dt;
    if (!o.L.alive || !insideLetter(o.L, o.d.position.x, o.d.position.y - 0.04)) {
      // it runs off the letter and falls
      scene.attach(o.d);
      debris.push({ mesh: o.d, vel: new THREE.Vector3(0, -0.5, 0.3), ang: new THREE.Vector3(), r: 0.02, kind: 'chip', life: 0.7, baseScale: o.d.scale.clone(), sleeping: false });
      drops.splice(i, 1);
    }
  }
}

// --- A field invader, and the security that tackles him ---
const invader = { on: false };
function makeGuard() {
  const h = makeHuman({ skin: pick(SKINS), shirt: 0xe6c21a, sleeves: 'long', pants: 0x1c1c1f, hair: pick(HAIRS), hairStyle: 'short', collar: false, fabricNormal: clothN });
  const back = canvasTex(256, 96, (ctx, w, hh) => {
    ctx.fillStyle = '#e6c21a';
    ctx.fillRect(0, 0, w, hh);
    ctx.fillStyle = '#111';
    ctx.font = 'bold 44px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SECURITY', w / 2, 62);
  });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.13), new THREE.MeshStandardMaterial({ map: back, roughness: 0.8 }));
  p.position.set(0, 0.46, -0.142);
  p.rotation.y = Math.PI;
  h.torso.add(p);
  return poseable(h, 1);
}
function startInvader() {
  const phi = rand(-0.85, 0.85);
  const runner = poseable(randomFan({ mood: 'happy' }), 1);
  scene.add(runner);
  const start = new THREE.Vector3(Math.sin(phi) * (WALL_R + 1.0), 1.1, WORD_Z - Math.cos(phi) * (WALL_R + 1.0));
  runner.position.copy(start);
  runner.rotation.y = Math.atan2(-start.x, -(start.z - WORD_Z));
  Object.assign(invader, { on: true, mode: 'hop', t: 0, runner, start, land: new THREE.Vector3(Math.sin(phi) * (WALL_R - 1.0), 0, WORD_Z - Math.cos(phi) * (WALL_R - 1.0)), guards: [], path: [], ph: 0 });
  crowd.excite(0.7, 2);
  sfx.cheer(0.7, 2);
}
const fieldSpot = () => {
  for (let i = 0; i < 20; i++) {
    const v = new THREE.Vector3(rand(-9, 9), 0, WORD_Z + rand(-4, 9));
    if (!inPed(v.x, v.z, 1) && Math.hypot(v.x, v.z - WORD_Z) < WALL_R - 1.5) return v;
  }
  return new THREE.Vector3(0, 0, WORD_Z + 5);
};
function updateInvader(dt) {
  const I = invader;
  if (!I.on) return;
  I.t += dt;
  const r = I.runner;
  if (I.mode === 'hop') {
    // over the padded wall and onto the field
    const k = Math.min(1, I.t / 0.8);
    r.position.lerpVectors(I.start, I.land, k);
    r.position.y = (1 - k) * 1.1 + Math.sin(Math.PI * k) * 1.1;
    applyPose(r, { ...POSES.stand, thigh: [-1.2, -0.4], knee: [1.4, 0.6], arm: [-2.6, -2.4], armZ: [0.5, 0.5] }, 1 - Math.exp(-10 * dt));
    if (k >= 1) {
      I.mode = 'run';
      I.path = [fieldSpot()];
      sfx.whistle();
      for (const sx of [-1, 1]) {
        const g = makeGuard();
        g.position.set(sx * 15, 0, WORD_Z + rand(2, 7));
        scene.add(g);
        I.guards.push({ g, ph: rand(0, 6) });
      }
    }
  } else if (I.mode === 'run') {
    // zig-zag around the field, arms up
    I.ph += dt * 13;
    if (walkAlong(r, I.path, 4.1, dt)) I.path = route(r.position, fieldSpot(), 0.5);
    runPose(r, I.ph, 1);
    r.userData.arms.forEach((a) => (a.rotation.x = -2.7 + Math.sin(I.ph) * 0.3));
    for (const G of I.guards) {
      G.ph += dt * 13;
      const p = route(G.g.position, r.position, 0.4);
      walkAlong(G.g, p, 4.4, dt);
      runPose(G.g, G.ph, 1);
      if (G.g.position.distanceTo(r.position) < 0.8 || I.t > 14) {
        I.mode = 'down';
        I.t = 0;
        I.tackler = G.g;
        sfx.bounce(9);
        sfx.cheer(1.3, 3);
        crowd.excite(1.2, 2.5);
        break;
      }
    }
  } else if (I.mode === 'down') {
    // flat on the grass, a guard on top of him
    const k = Math.min(1, I.t / 0.35);
    r.quaternion.setFromAxisAngle(UP, r.rotation.y).multiply(tmpQ.identity().slerp(LIE_DOWN, k));
    r.position.y = 0.15 * k;
    I.tackler.position.lerp(tmpV.copy(r.position).add(tmpV2.set(0.2, 0, 0.1)), 1 - Math.exp(-8 * dt));
    applyPose(r, SPRAWL, 1 - Math.exp(-8 * dt));
    applyPose(I.tackler, { ...POSES.squat, arm: [-1.6, -1.6] }, 1 - Math.exp(-6 * dt));
    for (const G of I.guards)
      if (G.g !== I.tackler) {
        G.ph += dt * 13;
        const arrived = walkAlong(G.g, route(G.g.position, tmpV.copy(r.position).add(tmpV2.set(-0.6, 0, 0.4)), 0.4), 4, dt);
        if (!arrived) runPose(G.g, G.ph, 1);
        else applyPose(G.g, POSES.stand, 0.2);
      }
    if (I.t > 2.6) {
      // escorted off
      I.mode = 'escort';
      I.t = 0;
      r.quaternion.setFromAxisAngle(UP, 0);
      r.position.y = 0;
      const exit = new THREE.Vector3(r.position.x < 0 ? -16 : 16, 0, r.position.z);
      I.exit = exit;
      I.path = route(r.position, exit, 0.4);
    }
  } else if (I.mode === 'escort') {
    I.ph += dt * 6;
    const done = walkAlong(r, I.path, 1.6, dt);
    runPose(r, I.ph, 0.4);
    I.guards.forEach((G, i) => {
      G.g.position.lerp(tmpV.copy(r.position).add(tmpV2.set(0, 0, i ? 0.55 : -0.55)), 1 - Math.exp(-6 * dt));
      G.g.rotation.y = r.rotation.y;
      runPose(G.g, I.ph + i, 0.4);
    });
    if (done) {
      scene.remove(r);
      I.guards.forEach((G) => scene.remove(G.g));
      I.on = false;
    }
  }
}

// --- Seagulls: they come for the food on the field ---
const gulls = [];
const gullWhite = new THREE.MeshPhysicalMaterial({ color: 0xf2f2ef, roughness: 0.9, sheen: 0.5, sheenColor: new THREE.Color(0xffffff) });
const gullGrey = new THREE.MeshStandardMaterial({ color: 0x9aa2ad, roughness: 0.85 });
const gullBlack = new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.6 });
const gullBeak = new THREE.MeshStandardMaterial({ color: 0xe8c23a, roughness: 0.4 });
function makeGull() {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z, parent = g) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  add(new THREE.SphereGeometry(1, 18, 12).scale(0.11, 0.1, 0.24), gullWhite, 0, 0.2, 0);
  const head = new THREE.Group();
  head.position.set(0, 0.32, 0.2);
  g.add(head);
  add(new THREE.SphereGeometry(0.065, 14, 10), gullWhite, 0, 0, 0, head);
  add(new THREE.ConeGeometry(0.016, 0.09, 8).rotateX(Math.PI / 2), gullBeak, 0, -0.01, 0.09, head);
  for (const sx of [-1, 1]) add(new THREE.SphereGeometry(0.009, 6, 5), gullBlack, sx * 0.042, 0.015, 0.03, head);
  const wings = [-1, 1].map((sx) => {
    const w = new THREE.Group();
    w.position.set(sx * 0.08, 0.26, -0.02);
    add(new THREE.BoxGeometry(0.42, 0.015, 0.17).translate(sx * 0.21, 0, 0), gullGrey, 0, 0, 0, w);
    add(new THREE.BoxGeometry(0.12, 0.016, 0.12).translate(sx * 0.45, 0, -0.02), gullBlack, 0, 0, 0, w);
    g.add(w);
    w.userData.sx = sx;
    return w;
  });
  add(new THREE.BoxGeometry(0.12, 0.015, 0.14), gullGrey, 0, 0.22, -0.26);
  for (const sx of [-1, 1]) add(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 6), gullBeak, sx * 0.04, 0.05, 0);
  g.userData = { head, wings };
  return g;
}
const foodOnField = () => debris.filter((d) => (d.kind === 'food' || d.kind === 'shell') && d.sleeping && !d.claimed && !d.eaten && d.mesh.parent === scene && onField(d.mesh.position.x, d.mesh.position.z));
function startGulls() {
  const n = 6;
  for (let i = 0; i < n; i++) {
    const g = makeGull();
    g.position.set(rand(-14, 14), rand(18, 24), WORD_Z + rand(12, 22));
    scene.add(g);
    gulls.push({ g, mode: 'seek', t: rand(0, 1.5), ph: rand(0, 6) });
  }
  sfx.gull();
}
function eat(d) {
  d.eaten = true;
  scene.remove(d.mesh);
  const i = debris.indexOf(d);
  if (i >= 0) debris.splice(i, 1);
}
function updateGulls(dt) {
  for (let i = gulls.length - 1; i >= 0; i--) {
    const G = gulls[i];
    const { head, wings } = G.g.userData;
    G.t += dt;
    G.ph += dt;
    const flying = G.mode === 'fly' || G.mode === 'out' || G.mode === 'seek';
    wings.forEach((w) => (w.rotation.z = flying ? w.userData.sx * Math.sin(G.ph * 14) * 0.7 : w.userData.sx * -0.1));
    if (G.mode === 'seek') {
      if (G.t < 0) continue;
      const food = foodOnField();
      if (!food.length) {
        G.mode = 'out';
        G.t = 0;
        G.from = G.g.position.clone();
        continue;
      }
      let best = food[0],
        bd = Infinity;
      for (const d of food) {
        const dd = d.mesh.position.distanceToSquared(G.g.position);
        if (dd < bd) {
          bd = dd;
          best = d;
        }
      }
      best.claimed = true;
      Object.assign(G, { mode: 'fly', t: 0, from: G.g.position.clone(), food: best, dur: clamp(Math.sqrt(bd) / 7, 0.6, 3) });
    } else if (G.mode === 'fly') {
      const k = Math.min(1, G.t / G.dur);
      const to = tmpV.copy(G.food.mesh.position).add(tmpV2.set(0.15, 0, -0.25));
      to.y = groundAt(to.x, to.z);
      G.g.position.lerpVectors(G.from, to, easeInOut(k));
      G.g.position.y += Math.sin(Math.PI * k) * 1.2;
      G.g.lookAt(to.x, G.g.position.y, to.z + 0.0001);
      if (k >= 1) {
        G.mode = 'eat';
        G.t = 0;
        if (Math.random() < 0.4) sfx.gull();
      }
    } else if (G.mode === 'eat') {
      head.rotation.x = Math.max(0, Math.sin(G.t * 12)) * 0.9;
      if (G.t > 1.3) {
        eat(G.food);
        head.rotation.x = 0;
        G.mode = 'seek';
        G.t = 0;
      }
    } else if (G.mode === 'out') {
      G.g.position.add(tmpV.set(0, 3, -5).multiplyScalar(dt));
      G.g.lookAt(G.g.position.x, G.g.position.y + 0.3, G.g.position.z - 5);
      if (G.t > 7) {
        scene.remove(G.g);
        gulls.splice(i, 1);
      }
    }
  }
}

// --- The third Wouter De Backer, who has no opinion about his name ---
const thirdW = new THREE.Group();
thirdW.k = 0;
thirdW.on = false;
thirdW.leaving = 0;
const thirdBody = makeHuman({ skin: 0xd9a074, shirt: 0x8a8c90, sleeves: 'long', pants: 0x3a4a66, hair: 0x4a3020, hairStyle: 'short', mood: 'neutral', collar: false, fabricNormal: clothN });
{
  thirdW.add(thirdBody.root);
  const tag = new THREE.Mesh(wouterTag.geometry, wouterTag.material);
  tag.position.copy(wouterTag.position);
  tag.rotation.copy(wouterTag.rotation);
  thirdW.add(tag);
  thirdW.traverse((o) => (o.castShadow = true));
  thirdW.visible = false;
  scene.add(thirdW);
}
const THIRD_X = -1.6,
  THIRD_Z = WORD_Z + 3.4;
const thirdOn = () => evtIs('thirdwouter') || ((evtIs('wouter') || evtIs('otherwouter')) && !!state.evt.third);
function thirdShow() {
  Object.assign(thirdW, { visible: true, on: true, k: 0, leaving: 0, shrug: 0 });
  plaqueMat.map = wouterPlaque;
}
function thirdHide() {
  if (!thirdW.visible || !thirdW.on) return;
  thirdW.on = false;
  thirdW.leaving = 0.001;
  plaqueMat.map = plaqueTex;
}
function updateThird(dt) {
  if (!thirdW.visible) return;
  thirdW.k = Math.min(1, thirdW.k + dt / 1.6);
  thirdW.shrug = Math.max(0, (thirdW.shrug || 0) - dt * 1.5);
  const s = Math.sin(Math.min(1, thirdW.shrug) * Math.PI);
  thirdBody.arms.forEach((a, i) => {
    a.rotation.set(0, 0, (i ? 1 : -1) * (0.08 + 0.45 * s));
    thirdBody.elbows[i].rotation.x = -1.1 * s;
  });
  thirdBody.head.rotation.z = 0.12 * s;
  let x;
  if (thirdW.leaving) {
    thirdW.leaving += dt;
    x = THIRD_X - easeInOut(Math.min(thirdW.leaving / 3, 1)) * 12;
    thirdW.rotation.y = -Math.PI / 2;
    if (thirdW.leaving > 3) thirdW.visible = false;
  } else {
    x = THIRD_X - (1 - easeOut(thirdW.k)) * 12;
    thirdW.rotation.y = 0.15;
  }
  thirdW.position.set(x, 0, THIRD_Z);
}
const thirdShrug = () => thirdW.on && (thirdW.shrug = 1);

// --- The mascot: a giant foam pretzel, dancing on top of the padded wall ---
const pretzel = new THREE.Group();
pretzel.on = false;
const pretzelArms = [];
{
  const dough = new THREE.MeshPhysicalMaterial({ color: 0xa8602a, roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.35, normalMap: clothN, normalScale: new THREE.Vector2(0.3, 0.3) });
  const salt = new THREE.MeshStandardMaterial({ color: 0xfaf8f2, roughness: 0.3 });
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
  const black = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2 });
  const body = new THREE.Group();
  body.position.y = 1.55;
  pretzel.add(body);
  const tor = (r, tube, x, y, arc = Math.PI * 2, rz = 0) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 18, 60, arc), dough);
    m.position.set(x, y, 0);
    m.rotation.z = rz;
    m.castShadow = true;
    body.add(m);
    return m;
  };
  tor(0.42, 0.15, -0.36, 0.12);
  tor(0.42, 0.15, 0.36, 0.12);
  tor(0.78, 0.17, 0, 0.18, Math.PI * 1.25, Math.PI * 1.125);
  for (let i = 0; i < 40; i++) {
    const a = Math.random() * Math.PI * 2;
    const loop = Math.random() < 0.5 ? -0.36 : 0.36;
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.035), salt);
    c.position.set(loop + Math.cos(a) * 0.42, 0.12 + Math.sin(a) * 0.42, 0.14);
    c.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3));
    body.add(c);
  }
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 14), white);
    eye.position.set(sx * 0.2, 0.62, 0.12);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), black);
    pupil.position.set(sx * 0.2, 0.6, 0.26);
    body.add(eye, pupil);
    const arm = new THREE.Group();
    arm.position.set(sx * 0.72, 0.05, 0);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 12).translate(0, -0.3, 0), dough);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), white);
    glove.position.y = -0.64;
    arm.add(tube, glove);
    arm.userData.sx = sx;
    body.add(arm);
    pretzelArms.push(arm);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.75, 12), dough);
    leg.position.set(sx * 0.25, 0.42, 0);
    const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.2, 4, 12).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xc8202a, roughness: 0.5 }));
    shoe.position.set(sx * 0.25, 0.08, 0.08);
    pretzel.add(leg, shoe);
  }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 20, Math.PI), black);
  mouth.rotation.z = Math.PI;
  mouth.position.set(0, -0.05, 0.16);
  body.add(mouth);
  pretzel.traverse((o) => (o.castShadow = true));
  pretzel.userData.body = body;
  pretzel.visible = false;
  scene.add(pretzel);
}
function startPretzel() {
  const phi = rand(-0.8, 0.8);
  pretzel.position.set(Math.sin(phi) * WALL_R, 1.45, WORD_Z - Math.cos(phi) * WALL_R);
  pretzel.rotation.y = Math.atan2(-pretzel.position.x, 8 - pretzel.position.z);
  Object.assign(pretzel, { on: true, t: 0, beat: 0, face: pretzel.rotation.y });
  pretzel.visible = true;
  pretzel.scale.setScalar(0.01);
}
function updatePretzel(dt) {
  if (!pretzel.on) return;
  pretzel.t += dt;
  const t = pretzel.t;
  const k = Math.min(1, t / 0.5),
    out = clamp((t - 19) / 0.6, 0, 1);
  pretzel.scale.setScalar(Math.max(0.01, easeOutBack(k) * (1 - out)));
  const body = pretzel.userData.body;
  body.position.y = 1.55 + Math.abs(Math.sin(t * 5.2)) * 0.18;
  body.rotation.z = Math.sin(t * 2.6) * 0.18;
  pretzel.rotation.y = pretzel.face + (Math.sin(t * 0.9) > 0.85 ? (t * 9) % (Math.PI * 2) : Math.sin(t * 2.6) * 0.3);
  pretzelArms.forEach((a, i) => (a.rotation.z = a.userData.sx * (1.2 + Math.sin(t * 5.2 + i * Math.PI) * 0.9)));
  // the organ knows two notes, so the mascot dances to two notes
  pretzel.beat += dt;
  if (pretzel.beat > 0.38 && out === 0) {
    pretzel.beat -= 0.38;
    pretzel.n = (pretzel.n || 0) + 1;
    sfx.organNote(pretzel.n % 4 < 2 ? 440 : 523.25, 0.25, 0.09);
    if (pretzel.n % 8 === 0) crowd.excite(0.35, 0.6);
  }
  if (out >= 1) {
    pretzel.on = false;
    pretzel.visible = false;
  }
}

// --- Power outage: lights go out bank by bank, phones come out ---
state.lights = 1;
state.phones = 0;
function updatePower(dt) {
  const out = evtIs('outage');
  const before = state.lights;
  state.lights = clamp(state.lights + (out ? -dt / 2.6 : dt / 2.4), 0, 1);
  if (out && before === 1 && state.lights < 1) {
    sfx.powerDown();
    sfx.ooh();
  }
  // a clunk each time another bank comes back on
  if (!out && state.lights > before && Math.floor(state.lights * 8) > Math.floor(before * 8)) sfx.thunk();
  state.phones = clamp(state.phones + (out && state.lights < 0.35 ? dt / 2 : -dt / 1.2), 0, 1);
  crowd.phones = state.phones;
  stadium.setPower(state.lights);
  const p = 0.07 + 0.93 * state.lights;
  key.intensity *= p;
  rim.intensity = 1.3 * p;
  hemi.intensity *= 0.25 + 0.75 * state.lights;
  scene.environmentIntensity = 0.85 * (0.18 + 0.82 * state.lights);
  jumbo.children[1].material.color.setScalar(0.03 + 0.97 * state.lights);
}

// --- Bobblehead night ---
state.bobble = 0;

// --- Cap shuffle on the video board ---
const capCanvas = document.createElement('canvas');
capCanvas.width = 640;
capCanvas.height = 360;
const capTex = new THREE.CanvasTexture(capCanvas);
capTex.colorSpace = THREE.SRGBColorSpace;
const cap = { phase: 'off' };
const SLOT_X = [140, 320, 500];
function capRound() {
  Object.assign(cap, { phase: 'show', t: 0, pos: [0, 1, 2], ball: Math.floor(Math.random() * 3), swaps: [], cur: null, guess: -1 });
  for (let i = 0; i < 9; i++) {
    const a = Math.floor(Math.random() * 3);
    let b = Math.floor(Math.random() * 2);
    if (b >= a) b++;
    cap.swaps.push([a, b]);
  }
}
function drawCap(ctx, x, y, lift) {
  ctx.save();
  ctx.translate(x, y - lift);
  const g = ctx.createLinearGradient(0, -70, 0, 10);
  g.addColorStop(0, '#2b3f6e');
  g.addColorStop(1, '#16213e');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 0, 72, 74, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#101830';
  ctx.beginPath();
  ctx.ellipse(38, 4, 70, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c8202a';
  ctx.beginPath();
  ctx.arc(0, -72, 8, 0, 7);
  ctx.fill();
  ctx.restore();
}
function drawBall(ctx, x, y) {
  ctx.fillStyle = '#f4efe2';
  ctx.beginPath();
  ctx.arc(x, y - 26, 26, 0, 7);
  ctx.fill();
  ctx.strokeStyle = '#c8202a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x - 30, y - 26, 22, -0.8, 0.8);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 30, y - 26, 22, Math.PI - 0.8, Math.PI + 0.8);
  ctx.stroke();
}
function updateCapShuffle(dt) {
  const on = evtIs('capshuffle');
  const screen = jumbo.children[1],
    overlay = jumbo.children[2];
  if (!on) {
    if (cap.phase !== 'off') {
      cap.phase = 'off';
      screen.material.map = kissRT.texture;
      overlay.visible = true;
    }
    return;
  }
  if (cap.phase === 'off') {
    capRound();
    screen.material.map = capTex;
    overlay.visible = false;
  }
  cap.t += dt;
  const ctx = capCanvas.getContext('2d');
  const bg = ctx.createLinearGradient(0, 0, 0, 360);
  bg.addColorStop(0, '#0d2a17');
  bg.addColorStop(1, '#1f5a2c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 640, 360);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 262, 640, 4);
  const Y = 262;
  // where each cap is drawn, as slots blend during a swap
  const xs = cap.pos.map((slot) => SLOT_X[slot]);
  const lifts = [0, 0, 0];
  const ys = [Y, Y, Y];
  if (cap.phase === 'show') {
    lifts[cap.ball] = Math.max(0, Math.sin(Math.min(cap.t / 2.2, 1) * Math.PI)) * 90;
    if (cap.t > 2.4) Object.assign(cap, { phase: 'shuffle', t: 0, i: 0 });
  } else if (cap.phase === 'shuffle') {
    const dur = 0.42;
    const [a, b] = cap.swaps[cap.i];
    const k = Math.min(1, cap.t / dur);
    const e = easeInOut(k);
    const ca = cap.pos.indexOf(a),
      cb = cap.pos.indexOf(b);
    xs[ca] = SLOT_X[a] + (SLOT_X[b] - SLOT_X[a]) * e;
    xs[cb] = SLOT_X[b] + (SLOT_X[a] - SLOT_X[b]) * e;
    ys[ca] = Y - Math.sin(Math.PI * k) * 30;
    ys[cb] = Y + Math.sin(Math.PI * k) * 12;
    if (k >= 1) {
      cap.pos[ca] = b;
      cap.pos[cb] = a;
      cap.t = 0;
      if (++cap.i >= cap.swaps.length) cap.phase = 'wait';
    }
  } else if (cap.phase === 'reveal') {
    const k = Math.min(1, cap.t / 0.5);
    lifts[cap.guess] = easeOut(k) * 90;
    if (cap.guess !== cap.ball) lifts[cap.ball] = easeOut(clamp((cap.t - 0.6) / 0.5, 0, 1)) * 90;
    if (cap.t > 3) capRound();
  }
  // the ball sits under its cap
  if (lifts[cap.ball] > 2) drawBall(ctx, xs[cap.ball], Y);
  for (let c = 0; c < 3; c++) drawCap(ctx, xs[c], ys[c], lifts[c]);
  if (cap.phase === 'wait') {
    ctx.fillStyle = 'rgba(255,255,255,' + (0.55 + 0.35 * Math.sin(state.t * 6)) + ')';
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WHICH CAP?', 320, 60);
  }
  capTex.needsUpdate = true;
}
const capLocal = new THREE.Vector3();
function capHit(b) {
  const screen = jumbo.children[1];
  screen.updateMatrixWorld();
  screen.worldToLocal(capLocal.copy(b.pos));
  if (Math.abs(capLocal.z) > 0.35 + b.r / 1.25 || Math.abs(capLocal.x) > 4.15 || Math.abs(capLocal.y) > 2.34) return false;
  const slot = clamp(Math.floor(((capLocal.x + 4.15) / 8.3) * 3), 0, 2);
  cap.guess = cap.pos.indexOf(slot);
  cap.phase = 'reveal';
  cap.t = 0;
  b.vel.multiplyScalar(-0.3);
  b.live = false;
  b.didHit = true;
  sfx.bounce(8);
  if (cap.guess === cap.ball) {
    sfx.cheer(1.4, 3);
    crowd.excite(1.2, 2.5);
    stadium.pulse();
  } else {
    sfx.aww();
  }
  return true;
}

// --- Fans throw your balls back ---
const THROWBACK = new Set(['normal', 'ram', 'r', 'hoop']);
function updateThrowBack() {
  for (const b of balls) {
    if (!b.rest || b.stuck || b.carried || b.pushed || b.flying || !THROWBACK.has(b.kind)) continue;
    const floor = stadium.floorAt(b.pos.x, b.pos.z, b.pos.y);
    if (floor === null) continue;
    if (b.backAt === undefined || b.backAt === null) {
      b.backAt = state.t + rand(1.2, 3.5);
      continue;
    }
    if (state.t < b.backAt) continue;
    b.backAt = null;
    crowd.act(b.pos);
    const tgt = new THREE.Vector3(rand(-7, 7), 0, WORD_Z + rand(4, 11));
    b.pos.y += 0.7;
    const T = 1.4 + b.pos.distanceTo(tgt) / 30;
    b.vel.set((tgt.x - b.pos.x) / T, (tgt.y - b.pos.y) / T + 0.5 * G * T, (tgt.z - b.pos.z) / T);
    b.rest = false;
    b.live = false;
    b.didHit = true;
    b.age = 0;
    sfx.whoosh(0.3);
  }
}

// --- wiring ---
Object.assign(EVENT_FX, {
  beach: { enter() {}, exit() {} },
  tshirt: { enter() {}, exit() {} },
  melon: { enter() {}, exit() {} },
  throwfan: {
    enter() {},
    exit() {
      if (fanSurf.mode === 'surf' || fanSurf.mode === 'toss') scene.remove(fanSurf.wrap);
      fanSurf.mode = 'idle';
    },
  },
  outage: { enter() {}, exit() {} },
  bobble: { enter() {}, exit() {} },
  capshuffle: { enter() {}, exit() {} },
  thirdwouter: {
    enter() {
      thirdShow();
    },
    exit() {
      thirdHide();
    },
  },
});
// the third Wouter sometimes joins the other two
for (const name of ['wouter', 'otherwouter']) {
  const fx = EVENT_FX[name];
  const enter = fx.enter,
    exit = fx.exit;
  fx.enter = function () {
    enter.call(this);
    if (state.evt.third === undefined) state.evt.third = Math.random() < 0.2;
    if (state.evt.third) {
      thirdShow();
      banner('WOUTER DE BACKER', state.evt.both ? 'All three of them.' : 'Both of them.', 2800);
    }
  };
  fx.exit = function () {
    exit.call(this);
    thirdHide();
  };
}
for (const [k, make, sc] of [
  ['beach', makeBeachBall, 0.75],
  ['tshirt', makeCannon, 1],
  ['melon', makeMelon, 1],
  ['throwfan', makeThrownFan, 0.42],
]) {
  heldLooks[k] = make();
  heldLooks[k].traverse((o) => (o.castShadow = false));
  heldLooks[k].visible = false;
  heldLooks[k].scale.setScalar(sc);
  if (k === 'throwfan') {
    heldLooks[k].rotation.z = Math.PI / 2;
    applyPose(heldLooks[k].userData.fig, SPRAWL, 1);
  }
  held.add(heldLooks[k]);
}
function afterThrowMore(b) {
  if (b.kind === 'beach' || b.kind === 'tshirt') {
    // aimed straight; the beach ball floats in slowly, the shirt flies fast and flat
    const tgt = b.tgt;
    const fast = b.kind === 'tshirt';
    b.grav = fast ? 1 : 0.3;
    const T = fast ? b.pos.distanceTo(tgt) / 28 : clamp(b.pos.distanceTo(tgt) / 10, 1.1, 3.2);
    b.vel.set((tgt.x - b.pos.x) / T, (tgt.y - b.pos.y) / T + 0.5 * G * b.grav * T, (tgt.z - b.pos.z) / T);
    b.brk.kx = b.brk.ky = 0;
    b.spin = fast ? 25 : 3;
    if (fast) {
      sfx.cannon();
      b.mesh.lookAt(tmpV.copy(b.pos).add(b.vel));
      b.mesh.rotateY(Math.PI / 2);
    }
    (fast ? shirts : beachBalls).push(b);
  }
  if (b.kind === 'throwfan') {
    b.ph = rand(0, 6.28);
    b.spin = 5;
    b.mesh.scale.setScalar(0.4);
    thrownCatchers.push(b);
    fanSurf.mode = 'idle';
    setHeldLook();
  }
}
state.stacheCD = rand(50, 90);
state.pigeonCD = rand(35, 70);
state.invaderCD = rand(150, 230);
state.pretzelCD = rand(100, 160);
state.gullCD = 5;
function updateAmbientMore(dt) {
  if (state.busy) return;
  state.stacheCD -= dt;
  if (state.stacheCD <= 0) {
    state.stacheCD = rand(70, 130);
    if (!stache && !evtIs('rain') && state.phase === 'play') stickStache();
  }
  state.pigeonCD -= dt;
  if (state.pigeonCD <= 0 && !pigeon.on) {
    state.pigeonCD = rand(45, 90);
    if (!evtIs('rain') && state.phase === 'play') landPigeon();
  }
  state.invaderCD -= dt;
  if (state.invaderCD <= 0 && !invader.on) {
    state.invaderCD = rand(200, 320);
    startInvader();
  }
  state.pretzelCD -= dt;
  if (state.pretzelCD <= 0 && !pretzel.on) {
    state.pretzelCD = rand(150, 240);
    startPretzel();
  }
  state.gullCD -= dt;
  if (state.gullCD <= 0) {
    state.gullCD = 5;
    if (!gulls.length && foodOnField().length >= 4) {
      startGulls();
      state.gullCD = rand(40, 70);
    }
  }
}
function updateMore(dt) {
  updateBeachBalls();
  updateShirts();
  updateFanSurf(dt);
  updateStache(dt);
  updatePigeon(dt);
  updateSweat(dt);
  updateInvader(dt);
  updateGulls(dt);
  updateThird(dt);
  updatePretzel(dt);
  updatePower(dt);
  state.bobble = clamp(state.bobble + (evtIs('bobble') ? dt / 1.5 : -dt / 1.2), 0, 1);
  crowd.bobble = easeInOut(state.bobble);
  updateCapShuffle(dt);
  updateThrowBack();
  updateAmbientMore(dt);
}

// ---------------------------------------------------------------------------
// Frame update
// ---------------------------------------------------------------------------
const restM = new THREE.Matrix4();
const restQ = new THREE.Quaternion();
const restTarget = new THREE.Vector3();

function update(dt) {
  dt = Math.min(dt, 1 / 30);
  if (state.frozen) return;
  state.t += dt;
  const t = state.t;

  // the word: smug idle sway, recoil springs, damage pose
  wordGroup.rotation.y = Math.sin(t * 0.45) * 0.035;
  state.wordScale += (state.wordScaleGoal - state.wordScale) * (1 - Math.exp(-4 * dt));
  const pulse = state.feedPulse > 0 ? Math.sin(state.feedPulse * 14) * 0.04 * state.feedPulse : 0;
  state.feedPulse = Math.max(0, (state.feedPulse || 0) - dt);
  wordGroup.scale.setScalar(state.wordScale * (1 + pulse));
  state.hush = Math.max(0, state.hush - dt);
  letters.forEach((L, i) => {
    if (!L.alive) return;
    L.recoilV += (-60 * L.recoil - 7 * L.recoilV) * dt;
    L.recoil += L.recoilV * dt;
    L.wobble *= Math.exp(-3 * dt);
    L.flash *= Math.exp(-7 * dt);
    const m = L.mesh;
    const ms = L.mScale ?? 1;
    const st = L.stretch || 1;
    const nv = state.nerves ? state.nerves * 0.022 : 0;
    m.position.set(L.rest.x + (L.mOff || 0) + (L.kOff || 0) + (Math.random() - 0.5) * nv, L.rest.y + Math.sin(t * 1.7 + i * 0.8) * 0.05 - ((1 - ms) * L.size.y) / 2 + ((st - 1) * ms * L.size.y) / 2 + (Math.random() - 0.5) * nv, L.rest.z + L.recoil);
    m.rotation.set(L.tiltX + Math.sin(t * 21) * L.wobble * 0.4, Math.sin(t * 17) * L.wobble, L.tiltZ + (L.kLean || 0));
    m.scale.set(ms / Math.sqrt(L.squash), ms * L.squash * st, ms);
    L.feed = Math.max(0, (L.feed || 0) - dt * 0.5);
    L.mat.color.copy(L.base).lerp(SICK, Math.min(L.feed, 1) * 0.75).lerp(BLUSH, Math.max(L.blush || 0, L.kissBlush || 0) * 0.55);
    L.mat.emissive.setRGB(L.flash * 0.9 + L.feed * 0.05, L.flash * 0.45 + L.feed * 0.05, L.flash * 0.2);
  });
  scene.updateMatrixWorld();

  // charging / held ball
  if (state.charging) {
    state.chargeT += dt;
    state.power = powerAt(state.chargeT);
  }
  state.heldAppear = Math.min(1, state.heldAppear + dt / 0.35);
  held.visible = state.heldAppear > 0.02;
  held.position.lerpVectors(HELD_REST, HELD_BACK, state.charging ? easeOut(state.power) : 0);
  held.position.y -= (1 - easeOut(state.heldAppear)) * 0.6;
  if (state.charging && state.power >= HEATER) held.position.x += Math.sin(t * 70) * 0.006;
  held.rotation.y += dt * 0.6;
  const fill = $('fill');
  fill.style.width = (state.power * 100).toFixed(1) + '%';
  fill.classList.toggle('max', state.power >= HEATER);

  // balls
  const SUB = 4;
  const h = dt / SUB;
  for (let i = balls.length - 1; i >= 0; i--) {
    const b = balls[i];
    if (b.rest) continue; // balls are never removed; once still they just stop simulating
    b.age += dt;
    const R0 = b.r;
    if (b.rc && (b.age > 6 || !b.live)) b.rc = false;
    const rcGoal = b.rc ? rcTarget(b) : null;
    for (let s = 0; s < SUB; s++) {
      if (rcGoal) b.vel.lerp(tmpV2.copy(rcGoal).sub(b.pos).normalize().multiplyScalar(RC_SPEED), 1 - Math.exp(-6 * h));
      // CIS: dead straight until it hits something or is well past the word
      if (b.straight && (!b.live || b.pos.z < WORD_Z - 4 || b.age > 2.5)) b.straight = false;
      if (!b.straight && !b.rc) b.vel.y -= G * h * (b.grav ?? 1);
      if (b.live && !b.straight && !b.rc) {
        // the pitch's break, growing through the flight
        b.t += h;
        const br = b.brk;
        const ax = br.kx * Math.pow(Math.min(b.t / br.T, 1.8), br.nx);
        const ay = br.ky * Math.pow(Math.min(b.t / br.T, 1.8), br.ny);
        b.vel.addScaledVector(br.right, ax * h);
        b.vel.y += ay * h;
      }
      b.pos.addScaledVector(b.vel, h);
      if (b.live) extraCollide(b);
      if (b.live && checkLetters(b)) continue;
      if (b.live) checkThroughC(b);
      if (b.live && sun.visible && state.sunT > 0.6) checkSun(b);
      if (hoop.ready) hoopCollide(b);
      if (state.evt || francis.visible || wouter.visible) eventCollide(b);
      const bouncy = b.kind === 'hoop' || b.kind === 'beach';
      if (collideBox(b.pos, b.vel, R0, pedBox, bouncy ? 0.7 : 0.4, 0.85)) {
        if (b.live) sfx.bounce(b.vel.length(), bouncy);
        b.live = false;
      }
      // the field, or a row of seats if it carried into the stands
      const floorY = stadium.floorAt(b.pos.x, b.pos.z, b.pos.y) ?? 0;
      if (b.pos.y < floorY + R0) {
        const impact = -b.vel.y;
        b.pos.y = floorY + R0;
        if (impact > 0.8) {
          b.vel.y = impact * (bouncy ? 0.74 : 0.42);
          b.vel.x *= bouncy ? 0.92 : 0.8;
          b.vel.z *= bouncy ? 0.92 : 0.8;
          if (impact > (bouncy ? 1.2 : 2.5)) sfx.bounce(impact, bouncy);
        } else {
          b.vel.y = 0;
          b.vel.x *= 1 - 1.2 * h;
          b.vel.z *= 1 - 1.2 * h;
        }
        b.live = false;
      }
      // padded backstop wall
      const dx = b.pos.x,
        dz = b.pos.z - WORD_Z;
      const R = Math.hypot(dx, dz);
      // suite glass and the back wall of the upper deck
      if (dz < 0 && Math.abs(Math.atan2(dx, -dz)) < STAND_SPAN) {
        for (const w of stadium.walls) {
          if (b.pos.y > w.y0 && b.pos.y < w.y1 && R > w.R - R0 && R < w.R + 0.4) {
            const nx = -dx / R,
              nz = -dz / R;
            const vn = b.vel.x * nx + b.vel.z * nz;
            if (vn < 0) {
              b.vel.x -= 1.5 * vn * nx;
              b.vel.z -= 1.5 * vn * nz;
            }
            b.pos.x = -nx * (w.R - R0);
            b.pos.z = WORD_Z - nz * (w.R - R0);
            b.live = false;
          }
        }
      }
      if (dz < 0 && R > WALL_R - R0 && R < WALL_R + 0.6 && b.pos.y < 1.4 + R0 && Math.abs(Math.atan2(dx, -dz)) < STAND_SPAN) {
        const nx = -dx / R,
          nz = -dz / R;
        const vn = b.vel.x * nx + b.vel.z * nz;
        if (vn < 0) {
          b.vel.x -= 1.5 * vn * nx;
          b.vel.z -= 1.5 * vn * nz;
        }
        b.pos.x = -nx * (WALL_R - R0);
        b.pos.z = WORD_Z - nz * (WALL_R - R0);
        b.live = false;
      }
    }
    b.mesh.position.copy(b.pos);
    if ((b.kind === 'sandwich' || b.kind === 'sandwich2') && !b.live && !b.splatted) {
      splatSandwich(b);
      continue;
    }
    if (b.kind === 'honey' && !b.live && !b.splatted) {
      breakJar(b);
      continue;
    }
    if (b.kind === 'melon' && !b.live && !b.splatted) {
      burstMelon(b);
      continue;
    }
    if (b.wasLive && !b.live && !b.didHit) onMissWord(b);
    b.wasLive = b.live;
    const sp = Math.hypot(b.vel.x, b.vel.z);
    if (b.pos.y <= R0 + 0.01 && sp > 0.05 && b.kind !== 'r') {
      b.spinAxis.set(b.vel.z, 0, -b.vel.x).normalize();
      b.spin = sp / R0;
    }
    b.mesh.rotateOnWorldAxis(b.spinAxis, b.spin * dt);
    if (b.live && b.age > 0.03) trail(b.pos, 0xffffff, 0.12);
    // at rest on the ground or the plinth: stop simulating, but keep the ball forever
    if (!b.live && sp < 0.06 && Math.abs(b.vel.y) < 0.05 && b.age > 1) {
      const onGround = b.pos.y <= (stadium.floorAt(b.pos.x, b.pos.z, b.pos.y) ?? 0) + R0 + 0.02;
      const onPlinth = Math.abs(b.pos.y - (PED_H + R0)) < 0.03;
      if (onGround || onPlinth) {
        b.rest = true;
        b.vel.set(0, 0, 0);
      }
    }
  }

  updateTempt(dt);

  // debris: chips and letter chunks
  wordGroup.updateMatrixWorld();
  wordGroup.getWorldQuaternion(restQ);
  let rebuilding = 0;
  for (let i = debris.length - 1; i >= 0; i--) {
    const d = debris[i];
    const m = d.mesh;
    if (d.rebuild) {
      const rb = d.rebuild;
      rb.t += dt;
      const k = clamp(rb.t / rb.dur, 0, 1);
      if (k < 1) rebuilding++;
      if (rb.t < 0) continue;
      const e = easeInOut(k);
      restM.compose(d.letter.rest, tmpQ.identity(), tmpV2.set(1, 1, 1)).premultiply(wordGroup.matrixWorld);
      restTarget.copy(d.smp.p).applyMatrix4(restM);
      m.position.lerpVectors(rb.from, restTarget, e);
      m.position.y += Math.sin(Math.PI * e) * 1.4;
      m.quaternion.slerpQuaternions(rb.fromQ, tmpQ.copy(restQ).multiply(d.smp.q), e);
      continue;
    }
    if (!d.sleeping) {
      d.vel.y -= G * dt;
      m.position.addScaledVector(d.vel, dt);
      const w = d.ang.length();
      if (w > 1e-4) {
        tmpQ.setFromAxisAngle(tmpV.copy(d.ang).divideScalar(w), w * dt);
        m.quaternion.premultiply(tmpQ);
      }
      let grounded = false;
      if (m.position.y < d.r) {
        m.position.y = d.r;
        if (d.vel.y < 0) d.vel.y *= -0.3;
        d.vel.x *= 0.7;
        d.vel.z *= 0.7;
        d.ang.multiplyScalar(0.6);
        grounded = true;
      }
      const nrm = collideBox(m.position, d.vel, d.r, pedBox, 0.25, 0.7);
      if (nrm && nrm.y > 0.6) {
        d.ang.multiplyScalar(0.6);
        grounded = true;
      }
      if (grounded && d.vel.lengthSq() < 0.12) {
        d.sleeping = true;
        d.vel.set(0, 0, 0);
      }
    }
    if (d.kind === 'chip') {
      d.life -= dt;
      if (d.life < 0.5) m.scale.copy(d.baseScale).multiplyScalar(Math.max(d.life / 0.5, 0.001));
      if (d.life <= 0) {
        scene.remove(m);
        debris.splice(i, 1);
      }
    }
  }

  // dust puffs
  for (let i = puffs.length - 1; i >= 0; i--) {
    const p = puffs[i];
    p.life += dt;
    const k = p.life / p.max;
    p.sp.position.addScaledVector(p.vel, dt);
    p.vel.multiplyScalar(Math.exp(-2 * dt));
    p.sp.scale.setScalar((p.base ?? 0.3) + k * p.grow);
    p.sp.material.opacity = (p.op ?? 0.5) * (1 - k);
    if (k >= 1) {
      scene.remove(p.sp);
      p.sp.material.dispose();
      puffs.splice(i, 1);
    }
  }

  // demolition flow
  state.phaseT += dt;
  if (state.phase === 'demolished' && state.phaseT > 3.6) startRebuild();
  if (state.phase === 'rebuilding' && state.phaseT > 0.5 && rebuilding === 0) finishRebuild();

  stadium.update(t, dt);
  updateSun(dt);
  updatePlague(dt);
  updateWords(dt);
  updateEvents(dt);
  updateHearts(dt);
  updateExtras(dt);

  // camera shake
  camBase.lerp(camGoal, 1 - Math.exp(-2 * dt));
  state.shake *= Math.exp(-6 * dt);
  camera.position.copy(camBase).add(tmpV.set(rand(-1, 1), rand(-1, 1), 0).multiplyScalar(state.shake));
  camera.lookAt(camTarget);
}

const camGoal = new THREE.Vector3();
let framed = false;
function resize(snap) {
  const w = window.innerWidth,
    h = window.innerHeight;
  renderer.setSize(w, h);
  pipeline.setSize(w, h);
  const aspect = w / h;
  camera.aspect = aspect;
  camera.fov = aspect < 1 ? 62 : 50;
  camera.updateProjectionMatrix();
  const halfW = (wordWidth * state.wordScaleGoal) / 2 + (aspect < 1 ? 1.0 : 1.6);
  // keep the held ball on screen (and out of the way) on narrow phones
  const sx = Math.min(1, aspect * 0.9);
  HELD_REST.set(0.5 * sx, aspect < 1 ? -0.66 : -0.42, -1.6);
  HELD_BACK.set(0.64 * sx, aspect < 1 ? -0.46 : -0.22, -1.45);
  const dist = Math.max(14, halfW / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect));
  camGoal.set(0, 1.8 + (state.wordScaleGoal - 1) * 1.5, WORD_Z + dist);
  if (!framed || snap !== false) camBase.copy(camGoal);
  framed = true;
  camTarget.y = 2.3 + (state.wordScaleGoal - 1) * 1.6;
  camera.position.copy(camBase);
  camera.lookAt(camTarget);
}
window.addEventListener('resize', resize);
resize();
updateHud();
renderSign();

let last = performance.now();
// Once the textures are in, photograph the stadium from home plate so glossy things reflect it.
function captureStadium() {
  envMap.capture(new THREE.Vector3(0, 3.2, WORD_Z + 4.5), [wordGroup, held]);
}
texturesReady().then(() => setTimeout(captureStadium, 50));

let dtFrame = 1 / 60;
function loop(now) {
  dtFrame = Math.min((now - last) / 1000, 0.1);
  update((now - last) / 1000);
  last = now;
  preRender();
  pipeline.render(dtFrame);
  requestAnimationFrame(loop);
}

if (TEST) {
  // Test hook: the page does not animate on its own; a script steps it.
  window.__bvr = {
    THREE,
    step(n = 1, dt = 1 / 60) {
      for (let i = 0; i < n; i++) update(dt);
    },
    render() {
      preRender();
      pipeline.render(1 / 60);
    },
    throwAtLetter(i, power = 1, dy = 0, pitch) {
      if (pitch) state.call = pitch;
      const L = letters[i];
      const inner = L.samples.reduce((a, b) => (Math.hypot(b.p.x, b.p.y - dy) < Math.hypot(a.p.x, a.p.y - dy) ? b : a));
      const p = L.mesh.localToWorld(new THREE.Vector3(inner.p.x, inner.p.y, L.front));
      state.heldAppear = 1;
      throwBall(power, p);
    },
    charge(power) {
      state.charging = true;
      state.power = power;
      state.chargeT = power * 0.8;
    },
    call(name) {
      state.call = name;
      renderSign();
    },
    shakeOff,
    setWord(word) {
      // knock out every letter not in the word (letters stay in RACISM order)
      let j = 0;
      const kill = [];
      letters.forEach((L, i) => {
        if (L.ch === word[j]) j++;
        else kill.push(i);
      });
      window.__bvr.killLetters(kill);
    },
    get word() {
      return state.word;
    },
    hoop: () => hoop,
    throwAtLocal(i, x, y, power = 0.85) {
      const L = letters[i];
      state.heldAppear = 1;
      throwBall(power, L.mesh.localToWorld(new THREE.Vector3(x, y, L.front)));
    },
    dropAt(x, y, z) {
      const mesh = makeBall();
      scene.add(mesh);
      const pos = new THREE.Vector3(x, y, z);
      balls.push({ mesh, pos, vel: new THREE.Vector3(), live: false, heater: false, spinAxis: UP.clone(), spin: 0, age: 0, t: 0, brk: null, rest: false, kind: 'normal', r: BALL_R, straight: false, prevCz: Infinity, rc: false, prevY: y, wasLive: false, didHit: true });
    },
    throwAtSun(power = 1) {
      state.heldAppear = 1;
      throwBall(power, sun.position.clone());
    },
    get plague() {
      return state.plague;
    },
    startEvent: (n, o) => startEvent(n, o),
    throwAt(x, y, z, power = 0.85) {
      state.heldAppear = 1;
      throwBall(power, new THREE.Vector3(x, y, z));
    },
    spawnHat: (i) => dropHat(letters[i]),
    startHorse: () => startHorse(),
    startMower: () => startMower(),
    startRaccoon: () => startRaccoon(),
    crowdCount: () => crowd.count,
    surfAt: (phi) => {
      startSurf();
      fanSurf.phi = phi;
    },
    more: () => ({ fanSurf, stache, pigeon, invader, gulls, cap, pretzel, thirdW, beachBalls, shirts, lights: state.lights }),
    startInvader: () => startInvader(),
    startPretzel: () => startPretzel(),
    startGulls: () => startGulls(),
    landPigeon: () => landPigeon(),
    stickStache: () => stickStache(),
    jumboScreen: () => jumbo.children[1],
    // test only: a tiny dot bright enough to overflow the frame buffer, and a switch for the clamp pass
    inf(on = true) {
      if (!this._inf) {
        this._inf = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1e6, 1e6, 1e6) }));
        this._nan = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), new THREE.ShaderMaterial({ uniforms: { z: { value: 0 } }, vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform float z; void main(){ gl_FragColor = vec4(vec3(z / z), 1.0); }' }));
        scene.add(this._nan);
        scene.add(this._inf);
      }
      this._inf.position.set(0, 2.5, WORD_Z + 1.5);
      this._nan.position.set(0.3, 2.5, WORD_Z + 1.5);
      this._inf.visible = on === true || on === 'inf';
      this._nan.visible = on === true || on === 'nan';
    },
    sanitize: (on) => (pipeline.composer.passes[1].enabled = on),
    cam(px, py, pz, tx, ty, tz) {
      camera.position.set(px, py, pz);
      camera.lookAt(tx, ty, tz);
      camera.updateMatrixWorld();
    },
    extras: () => ({ chicks, thrownCatchers, mower, coon, horse, otherW, stuckBalls, eggBalls, kiss: state.kiss, tarpP: state.tarpP, heapN: state.heapN, hoardN: state.hoardN }),
    endEvent: () => endEvent(),
    get evt() {
      return state.evt;
    },
    wouter: () => wouter,
    mayorPos: () => mayorPos,
    throwThrough(i, power = 1) {
      const L = letters[i];
      state.heldAppear = 1;
      throwBall(power, L.mesh.localToWorld(new THREE.Vector3(0, 0, L.front)));
    },
    killLetters(idx) {
      for (const i of idx) {
        const L = letters[i];
        if (!L.alive) continue;
        L.hp = 0;
        shatterLetter(L, L.mesh.getWorldPosition(new THREE.Vector3()), new THREE.Vector3(0, 0, -20));
      }
    },
    resume() {
      state.frozenAt = 0;
      resume();
    },
    balls,
    state,
    stats,
    letters,
  };
} else {
  requestAnimationFrame((n) => {
    last = n;
    loop(n);
  });
}
