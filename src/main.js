import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { Font } from 'three/examples/jsm/loaders/FontLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import fontJson from './font.json';
import { Sfx } from './sfx.js';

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
state.timeScale = 1;

// AAA progression is saved in this browser only (per viewer, may be missing).
const SAVE_KEY = 'bvr-aaa-v1';
const PROFILE_DEFAULTS = {
  codex: [], codexRead: [],
  xp: 0, level: 1, crates: 1, legendary: 0, skins: ['classic'], equipped: 'classic', ach: {}, words: [],
  throws: 0, misses: 0, restraints: 0, login: { last: null, day: 0 },
  gfx: { bloom: true, flare: true, grain: 0.55, ca: 0.6, fov: 0, preset: 'Ultra', rt: 'Psycho', up: 'Vibes' },
};
const profile = (() => {
  let saved = {};
  try {
    if (!TEST) saved = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}') || {};
  } catch {}
  const p = { ...JSON.parse(JSON.stringify(PROFILE_DEFAULTS)), ...saved };
  p.gfx = { ...PROFILE_DEFAULTS.gfx, ...(saved.gfx || {}) };
  p.login = { ...PROFILE_DEFAULTS.login, ...(saved.login || {}) };
  return p;
})();
let saveTimer;
function saveProfile() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(profile));
    } catch {}
  }, 250);
}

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
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const FOG = new THREE.Color(0x4a3550);
scene.fog = new THREE.Fog(FOG, 40, 130);

const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 400);
scene.add(camera);
const camBase = new THREE.Vector3();
const camTarget = new THREE.Vector3(0, 2.3, WORD_Z);
const camTargetBase = camTarget.clone();

const sfx = new Sfx();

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
const NIGHT = { top: new THREE.Color(0x060a20), mid: new THREE.Color(0x2a2a5c), glow: new THREE.Color(0xe7834e), fog: new THREE.Color(0x4a3550) };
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
const hemi = new THREE.HemisphereLight(0x9db4ff, 0x2f4a24, 0.7);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff1dc, 2.6);
key.position.set(7, 16, WORD_Z + 16);
key.target.position.set(0, 1, WORD_Z);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -14, right: 14, top: 12, bottom: -10, near: 1, far: 60 });
key.shadow.bias = -0.0004;
key.shadow.normalBias = 0.03;
scene.add(key, key.target);
const rim = new THREE.DirectionalLight(0xff9a5c, 1.1);
rim.position.set(-4, 7, WORD_Z - 20);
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
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshStandardMaterial({ map: grass, roughness: 0.95 }));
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
  const dirt = new THREE.Mesh(new THREE.CircleGeometry(6, 72), new THREE.MeshStandardMaterial({ map: dirtTex, roughness: 1 }));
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
// Stands, backstop wall, light towers, crowd
// ---------------------------------------------------------------------------
const crowd = { level: 0, hold: 0 };
const towerLamps = [];
{
  const standMat = new THREE.MeshStandardMaterial({ color: 0x2b3040, roughness: 0.9 });
  const rows = 9;
  const rowR = (i) => WALL_R + 0.9 + i * 1.1;
  const rowY = (i) => 1.0 + i * 0.62;
  for (let i = 0; i < rows; i++) {
    const r = rowR(i);
    const tread = new THREE.Mesh(new THREE.RingGeometry(r - 0.55, r + 0.55, 64, 1, Math.PI / 2 - STAND_SPAN, STAND_SPAN * 2), standMat);
    tread.rotation.x = -Math.PI / 2;
    tread.position.set(0, rowY(i), WORD_Z);
    tread.receiveShadow = true;
    scene.add(tread);
    const riser = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.55, r - 0.55, rowY(i), 64, 1, true, Math.PI - STAND_SPAN, STAND_SPAN * 2), standMat);
    riser.position.set(0, rowY(i) / 2, WORD_Z);
    riser.material.side = THREE.DoubleSide;
    scene.add(riser);
  }
  const backR = rowR(rows - 1) + 0.6;
  const back = new THREE.Mesh(new THREE.CylinderGeometry(backR, backR, 9, 64, 1, true, Math.PI - STAND_SPAN, STAND_SPAN * 2), new THREE.MeshStandardMaterial({ color: 0x1c2030, roughness: 1, side: THREE.DoubleSide }));
  back.position.set(0, 4.5, WORD_Z);
  scene.add(back);

  const wall = new THREE.Mesh(new THREE.CylinderGeometry(WALL_R, WALL_R, 1.4, 72, 1, true, Math.PI - STAND_SPAN, STAND_SPAN * 2), new THREE.MeshStandardMaterial({ color: 0x1d4d35, roughness: 0.8, side: THREE.DoubleSide }));
  wall.position.set(0, 0.7, WORD_Z);
  wall.receiveShadow = true;
  scene.add(wall);
  const cap = new THREE.Mesh(new THREE.TorusGeometry(WALL_R, 0.07, 6, 72, STAND_SPAN * 2), new THREE.MeshStandardMaterial({ color: 0xd9c27a, roughness: 0.6 }));
  cap.rotation.x = Math.PI / 2;
  cap.rotation.z = -Math.PI / 2 - STAND_SPAN;
  cap.position.set(0, 1.4, WORD_Z);
  scene.add(cap);

  // light towers
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x3a3f4a, roughness: 0.7, metalness: 0.4 });
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 3 });
  for (const sx of [-1, 1]) {
    const a = sx * 1.12;
    const r = 27;
    const x = Math.sin(a) * r;
    const z = WORD_Z - Math.cos(a) * r;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 20, 10), poleMat);
    pole.position.set(x, 10, z);
    scene.add(pole);
    const panel = new THREE.Group();
    panel.position.set(x, 20.5, z);
    panel.lookAt(0, 3, WORD_Z + 4);
    towerLamps.push(panel.position.clone());
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.6, 0.4), poleMat);
    panel.add(frame);
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.34, 16), lampMat);
        lamp.position.set(-1.5 + i, -0.8 + j * 0.8, 0.21);
        panel.add(lamp);
      }
    }
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: 0xffe6b8, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    glow.scale.set(16, 16, 1);
    glow.position.set(0, 0, 0.5);
    panel.add(glow);
    scene.add(panel);
  }

  // the crowd: instanced bodies + heads that jump when you land one
  const shirts = ['#c0392b', '#2c3e50', '#e1b12c', '#ecf0f1', '#2980b9', '#8e44ad', '#16a085', '#d35400', '#7f8c8d', '#27ae60', '#e67e22', '#34495e', '#b03a5b', '#1e5aa8'];
  const skins = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#5c3a1e', '#ffdbac', '#3b2219', '#a86b3c'];
  const seats = [];
  for (let i = 0; i < rows; i++) {
    const r = rowR(i);
    const step = 0.78;
    const n = Math.floor((r * STAND_SPAN * 2) / step);
    for (let k = 0; k <= n; k++) {
      if (Math.random() < 0.18) continue;
      const phi = -STAND_SPAN + (k / n) * STAND_SPAN * 2 + rand(-0.01, 0.01);
      seats.push({ x: Math.sin(phi) * r, y: rowY(i), z: WORD_Z - Math.cos(phi) * r, rot: -phi, phase: rand(0, 6.28), freq: rand(9, 13), amp: rand(0.6, 1.2) });
    }
  }
  const bodies = new THREE.InstancedMesh(new THREE.BoxGeometry(0.44, 0.58, 0.32), new THREE.MeshStandardMaterial({ roughness: 0.9 }), seats.length);
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 10, 8), new THREE.MeshStandardMaterial({ roughness: 0.8 }), seats.length);
  const col = new THREE.Color();
  seats.forEach((s, i) => {
    bodies.setColorAt(i, col.set(pick(shirts)).lerp(new THREE.Color(0x777777), 0.25));
    heads.setColorAt(i, col.set(pick(skins)));
  });
  scene.add(bodies, heads);
  crowd.meshes = [bodies, heads];
  const dummy = new THREE.Object3D();
  crowd.update = (t, dt) => {
    if (crowd.hold > 0) crowd.hold -= dt;
    else crowd.level *= Math.exp(-1.6 * dt);
    if (state.hush > 0) crowd.level = 0;
    const L = crowd.level;
    const idle = state.hush > 0 ? 0 : 0.015;
    for (let i = 0; i < seats.length; i++) {
      const s = seats[i];
      const jump = Math.max(0, Math.sin(t * s.freq + s.phase)) * 0.32 * L * s.amp + Math.sin(t * 1.3 + s.phase) * idle;
      dummy.position.set(s.x, s.y + 0.29 + jump, s.z);
      dummy.rotation.set(0, s.rot, 0);
      dummy.updateMatrix();
      bodies.setMatrixAt(i, dummy.matrix);
      dummy.position.y += 0.44;
      dummy.updateMatrix();
      heads.setMatrixAt(i, dummy.matrix);
    }
    bodies.instanceMatrix.needsUpdate = true;
    heads.instanceMatrix.needsUpdate = true;
  };
  crowd.excite = (level, hold) => {
    if (state.hush > 0) return;
    crowd.level = Math.max(crowd.level, level);
    crowd.hold = Math.max(crowd.hold, hold);
  };
}

// ---------------------------------------------------------------------------
// The concept of racism: big, ugly 3D letters on a museum plinth
// ---------------------------------------------------------------------------
const font = new Font(fontJson);
const LETTER_COLOR = new THREE.Color(0x8c8156);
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
    const mat = new THREE.MeshStandardMaterial({ color: LETTER_COLOR.clone(), roughness: 0.82, metalness: 0.05, emissive: new THREE.Color(0) });
    const chunkMat = new THREE.MeshStandardMaterial({ color: LETTER_COLOR.clone(), roughness: 0.9, flatShading: true });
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
  const mat = new THREE.MeshStandardMaterial({ map: marble, roughness: 0.45 });
  const add = (w, h, d, y) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(0, y, WORD_Z);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  };
  add(pedW, PED_H, PED_D, PED_H / 2);
  add(pedW + 0.24, 0.12, PED_D + 0.24, PED_H - 0.06);
  add(pedW + 0.3, 0.18, PED_D + 0.3, 0.09);

  const plaqueTex = canvasTex(1024, 256, (ctx, w, h) => {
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
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.35, metalness: 0.6 }));
  plaque.position.set(0, PED_H * 0.48, WORD_Z + PED_D / 2 + 0.006);
  scene.add(plaque);
}

// ---------------------------------------------------------------------------
// Baseballs
// ---------------------------------------------------------------------------
const ballGeo = new THREE.SphereGeometry(BALL_R, 32, 16);
const ballMat = new THREE.MeshStandardMaterial({ color: 0xf3eee2, roughness: 0.55 });
const seamMat = new THREE.MeshStandardMaterial({ color: 0xc8202a, roughness: 0.6 });

// Ball skins from loot crates. Metal ones reflect a soft studio environment.
const envTex = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
const sm = (color, rough = 0.55, metal = 0, emissive = 0, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, emissive, envMap: metal > 0.3 ? envTex : null, ...extra });
const galaxyTex = canvasTex(256, 128, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#0b0626');
  g.addColorStop(1, '#1d0b40');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  for (const [c, n] of [
    ['rgba(160,80,255,0.35)', 5],
    ['rgba(60,220,255,0.25)', 4],
  ])
    for (let i = 0; i < n; i++) {
      const x = rand(0, w),
        y = rand(0, h),
        r = rand(18, 50);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, c);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    }
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 260; i++) ctx.fillRect(rand(0, w), rand(0, h), rand(0.5, 1.6), rand(0.5, 1.6));
});
const prismTex = canvasTex(256, 16, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, w, 0);
  for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, `hsl(${i * 60},95%,60%)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
const SKINS = {
  classic: { name: 'Classic', rarity: 'common', ball: ballMat, seam: seamMat, sw: '#f3eee2' },
  sandlot: { name: 'Sandlot', rarity: 'common', ball: sm(0xd8c49a, 0.85), seam: sm(0x7a3020), sw: '#d8c49a' },
  grass: { name: 'Grass-Stained', rarity: 'common', ball: sm(0xc7d39f, 0.8), seam: sm(0x9c2020), sw: '#c7d39f' },
  midnight: { name: 'Midnight', rarity: 'common', ball: sm(0x23283d, 0.6), seam: sm(0xe8e8e8), sw: '#23283d' },
  chrome: { name: 'Chrome', rarity: 'rare', ball: sm(0xe8e8e8, 0.12, 1), seam: sm(0x2244ff, 0.3, 0.5), sw: 'linear-gradient(135deg,#fff,#888 50%,#eee)' },
  ice: { name: 'Ice', rarity: 'rare', ball: sm(0xbfe7ff, 0.15, 0, 0x163a52), seam: sm(0xffffff), sw: '#bfe7ff' },
  neon: { name: 'Neon', rarity: 'rare', ball: sm(0x141414, 0.4), seam: sm(0x000000, 0.4, 0, 0xff2bd6), sw: 'radial-gradient(#141414 55%,#ff2bd6)' },
  lava: { name: 'Lava', rarity: 'epic', ball: sm(0x2b0c04, 0.8, 0, 0x7a1e04), seam: sm(0x000000, 0.5, 0, 0xffb020), sw: 'radial-gradient(#ff7a1a,#2b0c04)' },
  obsidian: { name: 'Obsidian', rarity: 'epic', ball: sm(0x0b0b12, 0.05, 0.6), seam: sm(0x000000, 0.4, 0, 0x9b5cff), sw: 'radial-gradient(#3a2a5a,#0b0b12)' },
  galaxy: { name: 'Galaxy', rarity: 'epic', ball: sm(0xffffff, 0.5, 0, 0x555555, { map: galaxyTex, emissiveMap: galaxyTex }), seam: sm(0x000000, 0.4, 0, 0x7cf0ff), sw: 'radial-gradient(#6a3cff,#0b0626)' },
  gold: { name: '24K Gold', rarity: 'legendary', ball: sm(0xffc43a, 0.2, 1), seam: sm(0x7a1010, 0.4, 0.4), sw: 'linear-gradient(135deg,#fff3b0,#ffc43a 45%,#a8730f)' },
  disco: { name: 'Disco', rarity: 'legendary', ball: sm(0xdfe3ff, 0.05, 1, 0, { flatShading: true }), seam: sm(0x000000, 0.4, 0, 0xff66cc), sw: 'conic-gradient(#fff,#99a,#fff,#ccd,#fff)' },
  prism: { name: 'Prismatic', rarity: 'legendary', ball: sm(0xffffff, 0.3, 0, 0x444444, { map: prismTex, emissiveMap: prismTex }), seam: sm(0xffffff), sw: 'linear-gradient(90deg,red,orange,yellow,lime,cyan,blue,violet)' },
};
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
  if (state.word === 'R') return 'r';
  if (state.ram) return 'ram';
  if (state.hoops) return 'hoop';
  return 'normal';
}
function makeProjectile(kind) {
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
  const sk = SKINS[profile.equipped] || SKINS.classic;
  const g = new THREE.Group();
  const s = new THREE.Mesh(ballGeo, murky ? murkMat : sk.ball);
  s.castShadow = true;
  g.add(s, new THREE.Mesh(seamGeo, murky ? murkSeam : sk.seam));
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
  if (state.modal) return;
  if (state.kc) {
    if (state.kc.t > 0.3) endKillcam();
    return;
  }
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
    snark('offer', 0.7);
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
  if (state.charging || state.busy || state.frozen || state.modal || state.word === 'AI') return;
  if (state.call === 'racist') {
    stats.restraint++;
    updateHud();
    const r = signEl.getBoundingClientRect();
    popAt('RESTRAINT +1', r.left + r.width / 2, r.top - 18, 'good');
    sfx.restraint();
    sfx.cheer(0.35, 1.4);
    crowd.excite(0.45, 0.5);
    aaa('restraint');
    newCall(false);
  } else {
    aaa('shake');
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
  balls.push({ mesh, pos: origin, vel, live: true, heater: power >= HEATER, spinAxis, spin: state.call === 'changeup' ? 12 : 45, spent: 0, age: 0, t: 0, brk, pitch: state.call, rest: false, kind, r: (kind === 'hoop' ? HOOP_R : BALL_R) * (cm ? CM_SCALE : 1), straight: state.straight, prevCz: Infinity, rc, prevY: origin.y, wasLive: true, didHit: false });

  sfx.whoosh(power * (P.speed / SPEED_MAX));
  onThrowWord(P, power, rc);
  aaa('throw');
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
  aaa('swish');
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
  onHitWord(L, L.hp - (ball.heater ? 2 : 1) <= 0);
  aaa('hit', { heater: ball.heater, pitch: ball.pitch, contact });
  const dmg = ball.heater ? 2 : 1;
  L.hp -= dmg;
  sfx.hit(ball.heater);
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
    const label = { ram: pick(['+16 GB!', 'DDR5!', 'MORE RAM!']), r: 'R!', hoop: pick(['BRICK!', 'OFF THE RIM!', 'BOARDS!']) }[ball.kind];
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
  aaa('shatter', { L });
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
  aaa('demolish');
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
  aaa('rebuild');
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
  aaa('throw');
  aaa('tempt');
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
const SUN_R = 6;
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
  sun.position.set(0, -30, WORD_Z - 75);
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
    if (['RA', 'RAM', 'CIS', 'R'].includes(w) || WORD_MODES[w]) aaa('word', { w });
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
    sun.position.y = -30 + k * 58;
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
  key.intensity = 2.6 + day * 1.1;
  hemi.intensity = 0.7 + day * 0.8;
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
  aaa('sun');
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
  setTimeout(() => snark('plague'), 1800);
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
    aaa('bucket');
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
  aaa('note');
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
  aaa('miss');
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
// The AAA layer: XP for everything, level-ups, achievements, damage numbers,
// a battle pass, loot crates, daily login rewards, a slow-mo killcam,
// post-processing, and a graphics menu that mostly lies.
// ===========================================================================

// --- post-processing: bloom, then grain + chromatic aberration + vignette ---
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.45, 0.5, 0.86);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const fx = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, grain: { value: 0 }, ca: { value: 0 }, vig: { value: 0.55 }, kc: { value: 0 }, res: { value: new THREE.Vector2(1, 1) } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float time; uniform float grain; uniform float ca; uniform float vig; uniform float kc; uniform vec2 res;
    varying vec2 vUv;
    float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time * 61.7) * 43758.5453); }
    void main(){
      vec2 d = vUv - 0.5; float r2 = dot(d, d);
      vec2 off = d * (ca * 0.014 + kc * 0.02) * (0.3 + r2 * 2.5);
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      c += (rnd(floor(vUv * res)) - 0.5) * grain * 0.1;
      float v = smoothstep(0.95, 0.15, r2 * (1.6 + kc * 1.5));
      c *= mix(1.0, v, vig + kc * 0.3);
      c = mix(c, vec3(dot(c, vec3(0.299, 0.587, 0.114))), kc * 0.35);
      gl_FragColor = vec4(c, 1.0);
    }`,
});
composer.addPass(fx);

// Lens flares: screen-space ghosts from the light towers and the sun.
const GHOSTS = [
  [0, 190, 'rgba(255,240,205,.5)'],
  [0.35, 42, 'rgba(120,200,255,.22)'],
  [0.7, 74, 'rgba(255,160,90,.15)'],
  [1.15, 28, 'rgba(160,255,180,.22)'],
  [1.5, 120, 'rgba(140,120,255,.11)'],
  [1.9, 54, 'rgba(255,220,120,.17)'],
];
const flareEls = [0, 1, 2].map(() =>
  GHOSTS.map(([, size, col]) => {
    const el = document.createElement('i');
    el.style.width = el.style.height = size + 'px';
    el.style.background = `radial-gradient(circle, ${col}, rgba(0,0,0,0) 70%)`;
    $('flares').appendChild(el);
    return el;
  })
);
function updateFlares() {
  const W = window.innerWidth,
    H = window.innerHeight,
    cx = W / 2,
    cy = H / 2;
  [towerLamps[0], towerLamps[1], sun.visible ? sun.position : null].forEach((p, i) => {
    let fade = 0,
      x = 0,
      y = 0;
    if (profile.gfx.flare && p) {
      const v = tmpV.copy(p).project(camera);
      if (v.z < 1 && Math.abs(v.x) < 1.15 && Math.abs(v.y) < 1.15) {
        x = ((v.x + 1) / 2) * W;
        y = ((1 - v.y) / 2) * H;
        fade = clamp(1.25 - Math.hypot(x - cx, y - cy) / Math.hypot(cx, cy), 0.3, 1) * (state.frozen ? 0 : 1);
      }
    }
    flareEls[i].forEach((el, j) => {
      const [f, size] = GHOSTS[j];
      el.style.transform = `translate(${x + (cx - x) * f - size / 2}px, ${y + (cy - y) * f - size / 2}px)`;
      el.style.opacity = fade.toFixed(2);
    });
  });
}
function updatePost(dt) {
  const g = profile.gfx;
  fx.uniforms.time.value += dt;
  fx.uniforms.grain.value = g.grain;
  fx.uniforms.ca.value = g.ca;
  fx.uniforms.kc.value = state.kcK || 0;
  renderer.getDrawingBufferSize(fx.uniforms.res.value);
  bloom.enabled = g.bloom;
  updateFlares();
}

// --- slow-mo killcam ---
function killcam(L, dur = 1.25) {
  const target = L.mesh.getWorldPosition(new THREE.Vector3());
  if (state.kc) {
    state.kc.target.copy(target);
    state.kc.dur = Math.max(state.kc.dur, state.kc.t + dur * 0.8);
    return;
  }
  state.kc = { t: 0, dur, target };
  $('kc-label').textContent = 'KILLCAM';
  setTimeout(() => snark('killcam', 0.25), 300);
  document.body.classList.add('killcam');
  sfx.killcam();
  sfx.muffle(true);
}
function endKillcam() {
  state.kc = null;
  document.body.classList.remove('killcam');
  sfx.muffle(false);
}
function updateKillcam(dt) {
  const kc = state.kc;
  let k = 0;
  if (kc) {
    kc.t += dt;
    k = clamp(Math.min(kc.t / 0.15, (kc.dur - kc.t) / 0.3), 0, 1);
    if (kc.t >= kc.dur) endKillcam();
  }
  state.kcK = k;
  state.timeScale = 1 - 0.82 * k;
  if (state.baseFov) {
    camera.fov = state.baseFov - 15 * k;
    camera.updateProjectionMatrix();
  }
  camTarget.copy(camTargetBase);
  if (kc) camTarget.lerp(kc.target, 0.55 * k);
}

// --- XP, levels, damage numbers ---
const need = (lv) => 100 + lv * 40;
function addXP(n) {
  if (n <= 0) return;
  profile.xp += n;
  const el = document.createElement('span');
  el.className = 'xpg';
  el.textContent = '+' + n + ' XP';
  $('xpgains').appendChild(el);
  setTimeout(() => el.remove(), 1100);
  while (profile.xp >= need(profile.level) && profile.level < 100) {
    profile.xp -= need(profile.level);
    profile.level++;
    levelUp(profile.level);
  }
  renderXP();
  saveProfile();
}
function renderXP() {
  const nd = need(profile.level);
  $('lv').textContent = 'LV ' + profile.level;
  $('xpfill').style.width = Math.min(100, (profile.xp / nd) * 100).toFixed(1) + '%';
  $('xptext').textContent = `${profile.xp} / ${nd} XP`;
  $('pass-tier').textContent = profile.level;
  const c = profile.crates + profile.legendary;
  $('crate-count').textContent = c;
  $('btn-crates').classList.toggle('has', c > 0);
}
function dmgNumber(contact, heater) {
  const base = Math.round(rand(820, 1480));
  const n = heater ? Math.round(base * rand(3.1, 3.8)) : base;
  pop((heater ? 'CRIT -' : '-') + n.toLocaleString('en-US'), contact.clone().add(tmpV2.set(rand(-0.5, 0.5), 0.7, 0)), heater ? 'dmg crit' : 'dmg');
}

// --- battle pass ---
const FREE_COSMETIC = ['Player Card: "Pitch Perfect"', 'Title: "The Closer"', 'Spray: Foam Finger', 'Banner: Ballpark Dusk', '+0% XP Boost', 'Emote: Tip Cap', 'Title: "Utility Player"', 'Sticker: Rally Cap', 'Title: "Bullpen Legend"', 'Frame: Chalk Line'];
const PREMIUM = ['Skin: Diamond Ball', 'Emote: Bat Flip', 'Premium Crate x3', 'Title: "Whale"', 'Skin: Holo Ball', 'Finisher: Fireworks', '+10% XP Boost', 'Announcer: Deluxe', 'Trail: Money Rain', 'Title: "Day One Supporter"'];
function freeReward(t) {
  if (t % 10 === 0) return { kind: 'legendary', label: 'Legendary Crate' };
  if (t % 3 === 0) return { kind: 'crate', label: 'Crate' };
  return { kind: 'cosmetic', label: FREE_COSMETIC[t % FREE_COSMETIC.length] };
}
function levelUp(lv) {
  const r = freeReward(lv);
  if (r.kind === 'crate') profile.crates++;
  if (r.kind === 'legendary') profile.legendary++;
  $('lu-n').textContent = lv;
  $('lu-r').textContent = 'Tier ' + lv + ' reward: ' + r.label;
  const el = $('levelup');
  el.classList.remove('go');
  void el.offsetWidth;
  el.classList.add('go');
  sfx.levelUp();
  if (lv >= 10) unlock('level10');
  lexUnlock('foster');
  if (lv >= 5) lexUnlock('frank');
  if (lv >= 7) lexUnlock('oneil');
  snark('levelup', 0.3);
}

// --- achievements ---
const ACH = {
  open: ['Welcome, Rookie', 'Open the game.'],
  login: ['Daily Grind', 'Claim a daily reward.'],
  throw1: ['First Pitch', 'Throw a ball.'],
  hit1: ['Contact!', 'Hit a letter.'],
  shatter1: ['Shattered', 'Shatter a letter.'],
  demolish1: ['Demolition Crew', 'Knock down every letter.'],
  rebuild1: ['It Keeps Coming Back', 'Watch it rebuild.'],
  heater: ['Heat Check', 'Land a max-power throw.'],
  curve: ['Uncle Charlie', 'Hit with a curveball.'],
  change: ['Pulled the String', 'Hit with a changeup.'],
  slider: ['Sweeper', 'Hit with a slider.'],
  sinker: ['Worm Killer', 'Hit with a sinker.'],
  restraint1: ['Self Control', 'Shake off the tempting pitch.'],
  restraint5: ['Iron Will', 'Shake it off five times.'],
  tempt: ['Fed the Beast', 'Throw the tempting pitch. You made it worse.'],
  swish: ['Nothing But Net', 'Throw through the C.'],
  sun: ['Sunburn', 'Hit the sun god.'],
  word1: ['Wordsmith', 'Find a hidden word.'],
  word5: ['Lexicographer', 'Find five hidden words.'],
  bucket: ['Buckets', 'Score through the hoop.'],
  note: ['Perfect Pitch', 'Play a note on the C.'],
  miss10: ['Participation Trophy', 'Miss ten times.'],
  hoarder: ['Hoarder', 'Have 50 balls on the field.'],
  throws100: ['Arm Day', 'Throw 100 balls.'],
  crate1: ['Unboxing', 'Open a crate.'],
  legendary: ['Whale Watching', 'Pull a legendary.'],
  level10: ['Double Digits', 'Reach level 10.'],
};
const TROPHY =
  '<svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V17h3v3H8v-3h3v-2.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1.2 1.8A5 5 0 0 1 7 8V7zm10 0v1c0 .6-.1 1.2-.2 1.8A2 2 0 0 0 18 8V7h-1z"/></svg>';
const toastQ = [];
let toastBusy = false;
function unlock(id) {
  if (!ACH[id] || profile.ach[id]) return;
  profile.ach[id] = 1;
  toastQ.push({ t1: 'Achievement unlocked', t2: ACH[id][0], t3: ACH[id][1] + ' +100 XP', g: 'G 10', icon: TROPHY, cls: '' });
  runToasts();
  addXP(100);
  snark('ach', 0.2);
}
function runToasts() {
  if (toastBusy || !toastQ.length) return;
  toastBusy = true;
  const T = toastQ.shift();
  const el = document.createElement('div');
  el.className = 'toast ' + T.cls;
  el.innerHTML = `<div class="trophy">${T.icon}</div><div class="tx"><div class="t1"></div><div class="t2"></div><div class="t3"></div></div><div class="g"></div>`;
  el.querySelector('.t1').textContent = T.t1;
  el.querySelector('.t2').textContent = T.t2;
  el.querySelector('.t3').textContent = T.t3;
  el.querySelector('.g').textContent = T.g;
  $('toasts').appendChild(el);
  if (T.cls === 'codex') sfx.lexChirp();
  else sfx.achievement();
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => {
      el.remove();
      toastBusy = false;
      runToasts();
    }, 350);
  }, 2600);
}

// Every game event feeds the machine.
function aaa(name, d = {}) {
  banter(name, d);
  switch (name) {
    case 'throw':
      profile.throws++;
      addXP(5);
      unlock('throw1');
      if (profile.throws >= 100) unlock('throws100');
      if (balls.length >= 50) unlock('hoarder');
      break;
    case 'hit': {
      addXP(25);
      dmgNumber(d.contact, d.heater);
      unlock('hit1');
      if (d.heater) unlock('heater');
      const a = { curveball: 'curve', changeup: 'change', slider: 'slider', sinker: 'sinker' }[d.pitch];
      if (a) unlock(a);
      break;
    }
    case 'shatter':
      addXP(100);
      unlock('shatter1');
      killcam(d.L);
      break;
    case 'demolish':
      addXP(500);
      unlock('demolish1');
      if (state.kc) {
        state.kc.dur = Math.max(state.kc.dur, 2.2);
        $('kc-label').textContent = 'FINAL BLOW';
      }
      break;
    case 'rebuild':
      unlock('rebuild1');
      break;
    case 'restraint':
      profile.restraints++;
      addXP(150);
      unlock('restraint1');
      if (profile.restraints >= 5) unlock('restraint5');
      break;
    case 'shake':
      addXP(1);
      break;
    case 'tempt':
      unlock('tempt');
      break;
    case 'swish':
      addXP(75);
      unlock('swish');
      break;
    case 'sun':
      addXP(200);
      unlock('sun');
      break;
    case 'word':
      if (!profile.words.includes(d.w)) {
        profile.words.push(d.w);
        addXP(200);
      }
      unlock('word1');
      if (profile.words.length >= 5) unlock('word5');
      break;
    case 'bucket':
      addXP(50);
      unlock('bucket');
      break;
    case 'miss':
      profile.misses++;
      addXP(1);
      if (profile.misses >= 10) unlock('miss10');
      break;
    case 'note':
      addXP(5);
      unlock('note');
      break;
  }
  saveProfile();
}

// --- modals ---
const RENDER = {};
function openModal(kind) {
  sfx.ensure();
  state.modal = kind;
  state.charging = false;
  document.body.classList.remove('charging');
  $('modal').className = 'on ' + kind;
  const p = $('panel');
  p.innerHTML = '';
  RENDER[kind](p);
  if (kind === 'login' || kind === 'gfx' || kind === 'pass') snark(kind, 0.85);
  p.querySelector('.x')?.addEventListener('click', closeModal);
}
function closeModal() {
  if (crateSpin) return;
  state.modal = null;
  $('modal').className = '';
}
$('modal').addEventListener('pointerdown', (e) => {
  if (e.target.id === 'modal') closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.modal) closeModal();
});
$('btn-pass').addEventListener('click', () => openModal('pass'));
$('btn-crates').addEventListener('click', () => openModal('crates'));
$('btn-gfx').addEventListener('click', () => openModal('gfx'));

// Daily login: pops up every session.
const LOGIN_REWARDS = [
  ['1 Crate', 'crate', 1],
  ['250 XP', 'xp', 250],
  ['1 Crate', 'crate', 1],
  ['500 XP', 'xp', 500],
  ['2 Crates', 'crate', 2],
  ['750 XP', 'xp', 750],
  ['Legendary Crate', 'legendary', 1],
];
const dayKey = (d) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
function loginInfo() {
  const L = profile.login;
  if (L.last === dayKey(new Date())) return { day: L.day, claimed: true };
  return { day: L.last === dayKey(new Date(Date.now() - 864e5)) ? (L.day % 7) + 1 : 1, claimed: false };
}
RENDER.login = (p) => {
  const { day, claimed } = loginInfo();
  p.innerHTML = `<button class="x" aria-label="Close">&times;</button>
    <div class="ph"><b>DAILY LOGIN REWARDS</b><span>Season 1: Reckoning · Day ${day} of 7</span></div>
    <div class="days">${LOGIN_REWARDS.map(
      ([label, kind], i) => `<div class="day ${i + 1 < day || (claimed && i + 1 === day) ? 'got' : i + 1 === day ? 'today' : ''}"><span>DAY ${i + 1}</span><div class="ico ${kind}"></div><em>${label}</em></div>`
    ).join('')}</div>
    <button class="cta" id="claim" ${claimed ? 'disabled' : ''}>${claimed ? 'Claimed. Come back tomorrow!' : 'CLAIM'}</button>
    <div class="fine">Miss a day and your streak resets. We'll know.</div>`;
  const btn = p.querySelector('#claim');
  btn.onclick = () => {
    sfx.ensure();
    const [label, kind, n] = LOGIN_REWARDS[day - 1];
    if (kind === 'xp') addXP(n);
    else if (kind === 'crate') profile.crates += n;
    else profile.legendary += n;
    profile.login = { last: dayKey(new Date()), day };
    sfx.coin();
    unlock('login');
    renderXP();
    saveProfile();
    btn.disabled = true;
    btn.textContent = '+' + label + '!';
    p.querySelector('.day.today')?.classList.replace('today', 'got');
    setTimeout(closeModal, 900);
  };
};

// Crates and the locker.
const RARITY_W = [
  ['common', 58],
  ['rare', 28],
  ['epic', 11],
  ['legendary', 3],
];
function rollSkin(legendary) {
  let rarity = 'legendary';
  if (!legendary) {
    let r = Math.random() * 100;
    for (const [name, w] of RARITY_W) {
      if ((r -= w) < 0) {
        rarity = name;
        break;
      }
    }
  }
  return pick(Object.keys(SKINS).filter((k) => k !== 'classic' && SKINS[k].rarity === rarity));
}
const cardHTML = (id, owned = true) => {
  const s = SKINS[id];
  return `<div class="card r-${s.rarity} ${owned ? '' : 'locked'} ${profile.equipped === id ? 'eq' : ''}" data-id="${id}"><i style="background:${owned ? s.sw : '#2a2d36'}"></i><b>${owned ? s.name : '???'}</b><span>${s.rarity}</span></div>`;
};
function equip(id) {
  profile.equipped = id;
  heldLooks.normal.children[0].material = SKINS[id].ball;
  heldLooks.normal.children[1].material = SKINS[id].seam;
  saveProfile();
}
let crateSpin = null;
RENDER.crates = (p) => {
  p.innerHTML = `<button class="x" aria-label="Close">&times;</button>
    <div class="ph"><b>CRATES &amp; LOCKER</b><span>Ball skins only. No gameplay advantage. Probably.</span></div>
    <div class="reel"><div class="strip" id="strip"></div><div class="pin"></div></div>
    <div class="crate-row"><button class="cta" id="open-c"></button><button class="cta gold" id="open-l"></button><button class="ghost" id="skip" hidden>SKIP</button></div>
    <div class="result" id="result">&nbsp;</div>
    <div class="sub" id="locker-h"></div>
    <div class="locker" id="locker"></div>
    <div class="fine">Drop rates: Common 58% · Rare 28% · Epic 11% · Legendary 3%</div>`;
  const strip = p.querySelector('#strip');
  strip.innerHTML = Array.from({ length: 12 }, () => cardHTML(rollSkin(false))).join('');
  const buttons = () => {
    p.querySelector('#open-c').textContent = `OPEN CRATE · ${profile.crates}`;
    p.querySelector('#open-l').textContent = `OPEN LEGENDARY · ${profile.legendary}`;
    p.querySelector('#open-c').disabled = !profile.crates || !!crateSpin;
    p.querySelector('#open-l').disabled = !profile.legendary || !!crateSpin;
  };
  const locker = () => {
    const ids = Object.keys(SKINS);
    p.querySelector('#locker-h').textContent = `LOCKER · ${profile.skins.length}/${ids.length} · tap a skin to equip`;
    p.querySelector('#locker').innerHTML = ids.map((id) => cardHTML(id, profile.skins.includes(id))).join('');
  };
  p.querySelector('#locker').addEventListener('click', (e) => {
    const c = e.target.closest('.card');
    if (!c || c.classList.contains('locked')) return;
    equip(c.dataset.id);
    locker();
  });
  const open = (legendary) => {
    if (crateSpin || (legendary ? profile.legendary < 1 : profile.crates < 1)) return;
    if (legendary) profile.legendary--;
    else profile.crates--;
    renderXP();
    saveProfile();
    const win = rollSkin(legendary);
    const ids = Array.from({ length: 40 }, (_, i) => (i === 34 ? win : rollSkin(false)));
    strip.innerHTML = ids.map((id) => cardHTML(id)).join('');
    strip.style.transition = 'none';
    strip.style.transform = 'translateX(0)';
    void strip.offsetWidth;
    const cw = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
    const x = 34 * cw - (strip.parentElement.clientWidth / 2 - cw / 2) + rand(-cw * 0.3, cw * 0.3);
    strip.style.transition = 'transform 4.2s cubic-bezier(.08,.62,.1,1)';
    strip.style.transform = `translateX(${-x}px)`;
    p.querySelector('#result').innerHTML = '&nbsp;';
    const timers = [];
    for (let i = 1; i <= 34; i++) timers.push(setTimeout(() => sfx.reelTick(), 4200 * (1 - Math.pow(1 - i / 34, 1 / 3.2))));
    const reveal = () => {
      if (!crateSpin) return;
      timers.forEach(clearTimeout);
      clearTimeout(crateSpin.done);
      crateSpin = null;
      strip.style.transition = 'none';
      strip.style.transform = `translateX(${-x}px)`;
      strip.children[34].classList.add('win');
      const s = SKINS[win];
      const dupe = profile.skins.includes(win);
      const res = p.querySelector('#result');
      res.className = 'result r-' + s.rarity;
      res.textContent = dupe ? `${s.name} (${s.rarity}). Duplicate: +50 XP` : `${s.name}! ${s.rarity.toUpperCase()}. Equipped.`;
      sfx.reveal(s.rarity);
      lexUnlock('stone');
      setTimeout(() => snark(s.rarity === 'legendary' ? 'legendary' : s.rarity === 'common' ? 'common' : 'shiny', 0.85), 400);
      if (dupe) addXP(50);
      else {
        profile.skins.push(win);
        equip(win);
      }
      unlock('crate1');
      if (s.rarity === 'legendary') unlock('legendary');
      p.querySelector('#skip').hidden = true;
      buttons();
      locker();
    };
    crateSpin = { done: setTimeout(reveal, 4350) };
    setTimeout(() => {
      if (crateSpin) p.querySelector('#skip').hidden = false;
    }, 1000);
    p.querySelector('#skip').onclick = reveal;
    buttons();
  };
  p.querySelector('#open-c').onclick = () => open(false);
  p.querySelector('#open-l').onclick = () => open(true);
  buttons();
  locker();
};

// Battle pass: 100 tiers, and the premium track is greyed out forever.
RENDER.pass = (p) => {
  const lv = profile.level;
  p.innerHTML = `<button class="x" aria-label="Close">&times;</button>
    <div class="ph"><b>BATTLE PASS</b><span>Season 1: Reckoning · Tier ${lv}/100 · ${need(lv) - profile.xp} XP to next tier · Season ends in 23d 11h</span></div>
    <div class="lanes"><span>FREE</span><span>PREMIUM</span></div>
    <div class="bp-track" id="track">${Array.from({ length: 100 }, (_, i) => {
      const t = i + 1;
      const f = freeReward(t);
      return `<div class="tier ${t <= lv ? 'done' : ''} ${t === lv ? 'cur' : ''}"><span class="tn">${t}</span><div class="rw free ${f.kind}">${f.label}</div><div class="rw prem"><i class="lock"></i>${PREMIUM[t % PREMIUM.length]}</div></div>`;
    }).join('')}</div>
    <button class="cta locked" id="prem">PREMIUM TRACK: LOCKED</button>`;
  const track = p.querySelector('#track');
  requestAnimationFrame(() => (track.scrollLeft = Math.max(0, track.children[lv - 1].offsetLeft - 120)));
  const nope = (e) => popAt('Premium is locked. It is not for sale. This is a parody.', e.clientX, e.clientY - 20, 'good');
  p.querySelector('#prem').onclick = nope;
  track.addEventListener('click', (e) => e.target.closest('.prem') && nope(e));
};

// Graphics: a few of these do something.
const PICKS = {
  preset: ['Low', 'Medium', 'High', 'Ultra', 'Cinematic', 'Psycho'],
  rt: ['Off', 'On', 'Psycho'],
  up: ['Native', 'DLSS Quality', 'FSR Perf', 'Vibes'],
};
RENDER.gfx = (p) => {
  const g = profile.gfx;
  const pickRow = (label, key) => `<div class="srow"><label>${label}</label><div class="opts">${PICKS[key].map((o) => `<button class="${g[key] === o ? 'on' : ''}" data-k="${key}" data-v="${o}">${o}</button>`).join('')}</div></div>`;
  const toggle = (label, key) => `<div class="srow"><label>${label}</label><div class="opts"><button class="${g[key] ? 'on' : ''}" data-t="${key}">${g[key] ? 'On' : 'Off'}</button></div></div>`;
  const slider = (label, key, min, max, step) => `<div class="srow"><label>${label}</label><input type="range" min="${min}" max="${max}" step="${step}" value="${g[key]}" data-s="${key}"></div>`;
  p.innerHTML = `<button class="x" aria-label="Close">&times;</button>
    <div class="ph"><b>GRAPHICS</b><span>Estimated VRAM usage: 23.4 GB / 8 GB</span></div>
    <div class="set">
      ${pickRow('Quality preset', 'preset')}${pickRow('Ray tracing', 'rt')}${pickRow('Upscaling', 'up')}
      ${toggle('Bloom', 'bloom')}${toggle('Lens flare', 'flare')}
      ${slider('Film grain', 'grain', 0, 1, 0.05)}${slider('Chromatic aberration', 'ca', 0, 1, 0.05)}${slider('Field of view', 'fov', -10, 25, 1)}
      <div class="srow"><label>Motion blur</label><div class="note">Cinematic (always on)</div></div>
      <div class="srow"><label>Hair physics</label><div class="note">N/A: no hair detected</div></div>
    </div>
    <button class="cta" id="apply">APPLY</button>`;
  p.querySelector('.set').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.k) {
      g[b.dataset.k] = b.dataset.v;
      b.parentElement.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
    } else if (b.dataset.t) {
      g[b.dataset.t] = !g[b.dataset.t];
      b.classList.toggle('on', g[b.dataset.t]);
      b.textContent = g[b.dataset.t] ? 'On' : 'Off';
    }
    saveProfile();
  });
  p.querySelector('.set').addEventListener('input', (e) => {
    const k = e.target.dataset.s;
    if (!k) return;
    g[k] = Number(e.target.value);
    if (k === 'fov') resize(false);
    saveProfile();
  });
  p.querySelector('#apply').onclick = (e) => {
    popAt('Settings applied. Some changes require a restart.', e.clientX, e.clientY - 30, 'good');
    closeModal();
  };
};

// ===========================================================================
// LEX, your Codex Companion: a hovering drone that interrupts with lore.
// The lore is real baseball integration history, delivered with far too much drama.
// Facts checked against SABR, the National Baseball Hall of Fame, MLB.com and others.
// ===========================================================================
const CODEX = [
  {
    id: 'walker', year: 1884, title: 'Fleet Walker',
    lex: 'BEHOLD! In the age of 1884, a catcher named Moses Fleetwood Walker strode onto a major league field for Toledo. The first openly Black major leaguer in all the land!',
    record: 'Moses Fleetwood "Fleet" Walker debuted for the Toledo Blue Stockings of the American Association on May 1, 1884, and played 42 games that season. SABR research suggests William Edward White played one game in 1879 while passing as white, which makes Walker the first openly Black major leaguer.',
  },
  {
    id: 'colorline', year: 1887, title: 'The Color Line',
    lex: 'Yet DARKNESS FELL. An unwritten pact kept Black players out of the majors for six decades. No rule was ever written down. Nobody needed one. Ominous!',
    record: 'After Walker, no openly Black player appeared in the American or National League until 1947. There was no official rule; owners kept the majors white through an informal understanding often called the "gentlemen\'s agreement."',
  },
  {
    id: 'foster', year: 1920, title: "Rube Foster's League",
    lex: 'Then came Rube Foster, who walked into a Kansas City YMCA already HOLDING THE CHARTER. If they will not let you in... build your OWN league!',
    record: 'On February 13, 1920, Rube Foster and other team owners founded the Negro National League at the Paseo YMCA in Kansas City. Foster arrived with the league charter already drawn up, and he insisted on Black ownership of its clubs.',
  },
  {
    id: 'manley', year: 1935, title: 'Effa Manley',
    lex: 'Hark! Effa Manley! Co-owner of the Newark Eagles, champion of 1946, civil rights activist, and the first woman EVER elected to the Hall of Fame!',
    record: 'Effa Manley co-owned the Newark Eagles with her husband Abe from 1935 to 1948, and the Eagles won the 1946 Negro World Series. She was active in civil rights causes and later lobbied for Negro Leaguers to reach Cooperstown. In 2006 she became the first woman elected to the National Baseball Hall of Fame.',
  },
  {
    id: 'guts', year: 1945, title: 'Guts Enough',
    lex: 'You RESISTED! So did Jackie Robinson. Branch Rickey said he needed a ballplayer "with guts enough not to fight back." Restraint, as a WEAPON. Chills. Actual chills. I am a drone.',
    record: 'When Dodgers president Branch Rickey recruited Jackie Robinson in August 1945, he warned him of the abuse ahead. Robinson asked whether Rickey wanted a player afraid to fight back; Rickey said he wanted one with the guts not to. Robinson agreed, and after his first seasons he spoke out freely.',
  },
  {
    id: 'robinson', year: 1947, title: 'No. 42',
    lex: 'APRIL 15, 1947! EBBETS FIELD! Jackie Robinson takes first base for Brooklyn and the color line SHATTERS, much like that letter you just shattered!',
    record: 'Jackie Robinson debuted for the Brooklyn Dodgers on April 15, 1947, at Ebbets Field. Fifty years later, MLB retired his No. 42 across every team, and since 2004 every April 15 has been Jackie Robinson Day.',
  },
  {
    id: 'doby', year: 1947, title: 'Larry Doby',
    lex: 'Eleven weeks after Robinson, Larry Doby integrated the American League! Remember him! Few do! That is what the Codex is FOR!',
    record: 'Larry Doby debuted for Cleveland on July 5, 1947, the first Black player in the American League. Cleveland had bought his contract from the Newark Eagles days earlier. He faced the same hostility as Robinson with far less recognition.',
  },
  {
    id: 'paige', year: 1948, title: 'Satchel Paige',
    lex: 'A HEATER! The legendary Satchel Paige threw heat for decades in the Negro Leagues before the majors let him in, at forty-two, the oldest rookie EVER. Then he won a World Series!',
    record: 'Satchel Paige debuted for Cleveland on July 9, 1948, at 42, the oldest debut in AL or NL history. He went 6-1 with a 2.48 ERA, and Cleveland won the World Series. In 1965, at 59, he threw three scoreless innings for the Kansas City A\'s.',
  },
  {
    id: 'stone', year: 1953, title: 'Toni Stone',
    lex: 'In 1953, Toni Stone took second base for the Indianapolis Clowns, replacing a young Hank Aaron! The first woman to play regularly in a men\'s major league!',
    record: 'Toni Stone signed with the Indianapolis Clowns of the Negro American League in 1953 to play second base, the spot Hank Aaron had left. She was the first woman to play regularly in the Negro Leagues; Connie Morgan and Mamie "Peanut" Johnson followed.',
  },
  {
    id: 'green', year: 1959, title: 'The Last Team',
    lex: 'It came back. It does that. Twelve years after Robinson, Pumpsie Green FINALLY integrated the Boston Red Sox, the very last team to do so!',
    record: 'The Red Sox were the last of the 16 pre-expansion clubs to integrate. Pumpsie Green made his debut for them on July 21, 1959, more than twelve years after Robinson\'s. The team had worked out Robinson in 1945 and declined to sign him.',
  },
  {
    id: 'oneil', year: 1962, title: "Buck O'Neil",
    lex: "Buck O'Neil! Negro Leagues star, the first Black coach in American or National League history, and the beating heart of the Negro Leagues Baseball Museum!",
    record: "Buck O'Neil played and managed for the Kansas City Monarchs. In 1962 the Cubs added him to their coaching staff, the first Black coach in AL or NL history. He helped establish the Negro Leagues Baseball Museum in Kansas City in 1990 and was elected to the Hall of Fame in 2022.",
  },
  {
    id: 'aaron', year: 1974, title: "Hank Aaron's Mail",
    lex: 'You fed it. In 1973, hatred fed on Hank Aaron\'s chase of Babe Ruth\'s record. Bags of hate mail! He hit 715 anyway. He never fed it back.',
    record: 'Chasing Babe Ruth\'s home run record, Hank Aaron received roughly 900,000 letters in 1973. Most were supportive, but many were racist or threatening, and the FBI investigated threats. He hit No. 715 on April 8, 1974.',
  },
  {
    id: 'frank', year: 1975, title: 'Frank Robinson',
    lex: 'OPENING DAY, 1975! Frank Robinson manages Cleveland as baseball\'s first Black manager, bats himself second, and HOMERS IN HIS FIRST AT-BAT. You could not write this! Someone did! History!',
    record: 'On April 8, 1975, Frank Robinson debuted as player-manager for Cleveland, the first Black manager in MLB history. Batting second as designated hitter, he homered in his first at-bat in a 5-3 win over the Yankees.',
  },
  {
    id: 'major', year: 2020, title: 'Major League, At Last',
    lex: 'In 2020, Major League Baseball declared the seven Negro Leagues of 1920 to 1948 to be MAJOR LEAGUES. A "longtime oversight," they called it. A CENTURY-long one!',
    record: 'On December 16, 2020, MLB elevated seven Negro Leagues that played between 1920 and 1948 to major league status, covering about 3,400 players. Commissioner Rob Manfred called it correcting a longtime oversight.',
  },
  {
    id: 'gibson', year: 2024, title: 'Josh Gibson, Batting King',
    lex: 'And in 2024 the record books were REWRITTEN! Josh Gibson became baseball\'s all-time career batting leader at .372, passing Ty Cobb!',
    record: 'In May 2024, MLB folded Negro Leagues statistics into its official record after a three-year research project. Josh Gibson became the career leader in batting average (.372), slugging (.718) and OPS (1.177), and holds the single-season batting record, .466 in 1943.',
  },
];
const CODEX_BY_ID = Object.fromEntries(CODEX.map((e) => [e.id, e]));
profile.codex = profile.codex || [];
profile.codexRead = profile.codexRead || [];
const LEX_INTRO = 'GREETINGS, PITCHER! I am LEX, your Codex Companion! The Codex holds the TRUE history of this game\'s great foe. I will share it with you. Often. Whether you like it or not!';
const LEX_NAGS = [
  'Have you checked your Codex? You have UNREAD ENTRIES. I can see them. I can always see them.',
  'Reminder! The Codex is available from the top menu. Lore enjoyers are winners!',
  'Did you know? Everything I say is in the Codex. Including this. Well, not this.',
];

// --- the drone ---
const drone = new THREE.Group();
const droneEye = new THREE.MeshStandardMaterial({ color: 0x0b2a33, emissive: 0x36d1ff, emissiveIntensity: 1.2 });
const droneTip = new THREE.MeshStandardMaterial({ color: 0x330000, emissive: 0xff3b3b, emissiveIntensity: 2 });
{
  const shell = new THREE.MeshStandardMaterial({ color: 0x9aa6b2, roughness: 0.45, metalness: 0.1 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a1f2a, roughness: 0.5 });
  const teal = new THREE.MeshStandardMaterial({ color: 0x0f3a44, emissive: 0x2ad1c9, emissiveIntensity: 1.2 });
  drone.add(new THREE.Mesh(new THREE.SphereGeometry(0.085, 32, 20), shell));
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.087, 0.007, 8, 40), teal);
  band.rotation.x = Math.PI / 2;
  drone.add(band);
  const socket = new THREE.Mesh(new THREE.CircleGeometry(0.05, 32), dark);
  socket.position.z = 0.078;
  const iris = new THREE.Mesh(new THREE.CircleGeometry(0.03, 32), droneEye);
  iris.position.z = 0.0795;
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.011, 20), dark);
  pupil.position.z = 0.0805;
  drone.add(socket, iris, pupil);
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.07, 6), dark);
  stalk.position.set(0.02, 0.11, 0);
  stalk.rotation.z = -0.25;
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.01, 10, 8), droneTip);
  tip.position.set(0.03, 0.145, 0);
  drone.add(stalk, tip);
  for (const sx of [-1, 1]) {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.03, 12), dark);
    pod.rotation.z = Math.PI / 2;
    pod.position.x = sx * 0.1;
    const rotor = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.004, 6, 20), teal);
    rotor.position.set(sx * 0.1, 0.02, 0);
    rotor.rotation.x = Math.PI / 2;
    rotor.name = 'rotor';
    drone.add(pod, rotor);
  }
  drone.visible = false;
  camera.add(drone);
}

const LEX = { queue: [], cur: null, k: 0, idleT: 0, introduced: false, sinceThrow: 0 };
function lexSay(text, id) {
  if (LEX.cur?.text === text || LEX.queue.some((q) => q.text === text)) return;
  LEX.queue.push({ text, id });
  if (LEX.queue.length > 3) LEX.queue.shift();
}
function lexUnlock(id) {
  if (!CODEX_BY_ID[id] || profile.codex.includes(id)) return;
  profile.codex.push(id);
  saveProfile();
  renderCodexBtn();
  lexSay(CODEX_BY_ID[id].lex, id);
}
function lexTimed() {
  const next = CODEX.find((e) => !profile.codex.includes(e.id));
  if (next) return lexUnlock(next.id);
  const unread = profile.codex.length - profile.codexRead.length;
  lexSay(unread > 0 ? LEX_NAGS[0] : pick(LEX_NAGS.slice(1)));
}
function lexDone() {
  LEX.cur = null;
  $('lex').classList.remove('on');
  setTimeout(() => snark('lex', 0.45), 600);
}
$('lex').addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  const c = LEX.cur;
  if (!c) return;
  if (c.shown < c.text.length) {
    c.shown = c.text.length;
    $('lex-text').textContent = c.text;
  } else lexDone();
});
const droneHidden = new THREE.Vector3(),
  droneShown = new THREE.Vector3();
function updateLex(dt) {
  const busy = !!(state.modal || state.frozen || state.kc);
  // start the next line when nothing else is in the way
  if (!LEX.cur && !busy && LEX.queue.length) {
    const q = LEX.queue.shift();
    LEX.cur = { ...q, shown: 0, hold: 0 };
    $('lex-text').textContent = '';
    $('lex').classList.add('on');
    sfx.lexChirp();
    if (q.id) {
      const e = CODEX_BY_ID[q.id];
      toastQ.push({ t1: 'New Codex Entry', t2: `${e.year} · ${e.title}`, t3: 'Read it in the Codex', g: '', icon: BOOK, cls: 'codex' });
      runToasts();
    }
  }
  const c = LEX.cur;
  if (c && !busy) {
    if (c.shown < c.text.length) {
      const before = Math.floor(c.shown);
      c.shown = Math.min(c.text.length, c.shown + dt * 42);
      const n = Math.floor(c.shown);
      if (n !== before) {
        $('lex-text').textContent = c.text.slice(0, n);
        if (n % 3 === 0) sfx.lexBlip();
      }
    } else if ((c.hold += dt) > 3.5 + c.text.length * 0.02) lexDone();
  }
  // timed interruptions
  if (!busy && !LEX.cur && !LEX.queue.length && LEX.introduced) {
    LEX.idleT += dt;
    if (LEX.idleT > 45) {
      LEX.idleT = 0;
      lexTimed();
    }
  } else LEX.idleT = 0;
  // idle snark
  LEX.sinceThrow += dt;
  if (LEX.sinceThrow > 30 && !busy) {
    LEX.sinceThrow = 0;
    snark('idle', 1);
  }
  // fly the drone in and out
  LEX.k = clamp(LEX.k + (c ? dt * 2.6 : -dt * 2.2), 0, 1);
  drone.visible = LEX.k > 0.001;
  if (drone.visible) {
    const ax = Math.min(1, camera.aspect / 1.6);
    droneHidden.set(-1.7 * ax - 0.4, 0.45, -1.5);
    droneShown.set(-0.8 * ax, camera.aspect < 1 ? 0.3 : 0.25, -1.5);
    const e = c ? easeOutBack(LEX.k) : easeInOut(LEX.k);
    drone.position.lerpVectors(droneHidden, droneShown, e);
    const t = state.t + performance.now() / 1000;
    drone.position.y += Math.sin(t * 2.3) * 0.012;
    drone.rotation.set(Math.sin(t * 1.7) * 0.08, Math.sin(t * 1.1) * 0.25 + 0.15, Math.sin(t * 2) * 0.06);
    const talking = c && c.shown < c.text.length;
    droneEye.emissiveIntensity = talking ? 1.3 + Math.abs(Math.sin(t * 22)) * 1.6 : 1.5;
    droneTip.emissiveIntensity = Math.sin(t * 6) > 0 ? 2.5 : 0.3;
    drone.children.forEach((m) => m.name === 'rotor' && (m.rotation.z += dt * 30));
  }
}
const BOOK = '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M5 3h11a3 3 0 0 1 3 3v14a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V4a1 1 0 0 1 1-1zm1 15a1 1 0 0 0 1 1h10v-2H7a1 1 0 0 0-1 1zm3-11v2h7V7H9z"/></svg>';
function renderCodexBtn() {
  const unread = profile.codex.filter((id) => !profile.codexRead.includes(id)).length;
  $('codex-count').textContent = unread;
  $('btn-codex').classList.toggle('has', unread > 0);
}
$('btn-codex').addEventListener('click', () => openModal('codex'));
RENDER.codex = (p) => {
  const unlocked = CODEX.filter((e) => profile.codex.includes(e.id));
  let sel = unlocked.find((e) => !profile.codexRead.includes(e.id)) || unlocked[0];
  p.innerHTML = `<button class="x" aria-label="Close">&times;</button>
    <div class="ph"><b>CODEX</b><span>${unlocked.length} of ${CODEX.length} entries · narrated by LEX, your Codex Companion</span></div>
    <div class="codex"><div class="clist" id="clist"></div><div class="cread" id="cread"></div></div>
    <div class="fine">Facts checked against <a href="https://sabr.org/bioproj/" target="_blank" rel="noopener">SABR</a>, the <a href="https://baseballhall.org/" target="_blank" rel="noopener">National Baseball Hall of Fame</a> and <a href="https://www.mlb.com/history/negro-leagues" target="_blank" rel="noopener">MLB.com</a>. Keep throwing to unlock more.</div>`;
  const list = p.querySelector('#clist');
  const read = p.querySelector('#cread');
  const draw = () => {
    list.innerHTML = CODEX.map((e) => {
      const has = profile.codex.includes(e.id);
      const unread = has && !profile.codexRead.includes(e.id);
      return `<button class="citem ${has ? '' : 'locked'} ${sel && sel.id === e.id ? 'on' : ''}" data-id="${e.id}" ${has ? '' : 'disabled'}><span>${has ? e.year : '????'}</span>${has ? e.title : 'Locked'}${unread ? '<i></i>' : ''}</button>`;
    }).join('');
    if (!sel) {
      read.innerHTML = '<div class="empty">No entries yet. LEX will be thrilled to change that.</div>';
      return;
    }
    if (!profile.codexRead.includes(sel.id)) profile.codexRead.push(sel.id);
    saveProfile();
    renderCodexBtn();
    read.innerHTML = '<div class="cy"></div><h3></h3><p class="lexq"></p><div class="rl">The record</div><p class="rec"></p>';
    read.querySelector('.cy').textContent = sel.year;
    read.querySelector('h3').textContent = sel.title;
    read.querySelector('.lexq').textContent = 'LEX: ' + sel.lex;
    read.querySelector('.rec').textContent = sel.record;
  };
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.citem');
    if (!b || b.disabled) return;
    sel = CODEX_BY_ID[b.dataset.id];
    draw();
  });
  draw();
};
renderCodexBtn();

// ===========================================================================
// The player character has opinions. Subtitles, read aloud by the browser's voice.
// ===========================================================================
const SNARK = {
  throw: ['Here goes nothing.', 'Watch this.', "This one's personal.", 'I trained my whole life for this. Mostly on my couch.'],
  hit: ['Got it.', "That's gonna leave a mark.", 'Right in the ideology.', 'Direct hit. Society is healing.', 'Bonk.'],
  miss: ['The wind. It was the wind.', 'I meant to do that.', 'That was a warning shot.', 'Who moved the word?', 'Okay, the plinth deserved that one.'],
  shatter: ['Get wrecked, concept.', 'And stay down.', 'One letter closer.', "That's what you get for being a bad idea."],
  demolish: ['Six letters. Zero chance.', "Is that it? Are we done? We're not done, are we.", 'Somebody get this plinth a broom.'],
  rebuild: ['Oh, come on.', 'Of course it came back. It always comes back.', 'The respawn timer on racism is way too short.'],
  offer: ['Absolutely not.', "Three times the damage? That's how they get you.", 'Hard pass.', "I'm not falling for that."],
  restraint: ['Not today.', 'Nice try, catcher.', 'Growth.', 'Look at me, being the bigger person.'],
  tempt: ['Why did I do that.', 'Okay, that made it worse. Noted.', 'In my defense, the button was glowing.'],
  levelup: ['Level up. For throwing balls at a word.', 'Wow. Numbers.', 'Can I turn these off?'],
  ach: ['Another trophy. My shelf is crying.', 'An achievement for that? Really?', "I'm being congratulated for existing."],
  common: ['A slightly different ball. Thrilling.', 'Common. Like my hopes.'],
  shiny: ['Okay, that one is kind of nice.', 'Ooh. Fancy.'],
  legendary: ["Okay, I'll admit it. That's shiny.", 'LEGENDARY? For me? I mean. Whatever.'],
  killcam: ['Why is everything slow.', 'Cinematic.', "I didn't need to see that again."],
  lex: ["That's actually important. Why are you saying it like a movie trailer?", 'Real history. Real people. Less fog machine, please.', "Okay, that one's genuinely good. Still. Inside voice.", 'You could just say it normally, you know.', 'Who gave the drone a thesaurus?'],
  login: ["I've been here thirty seconds. Daily reward?", 'Ah. The calendar of obligation.'],
  gfx: ['Ray tracing on a baseball. Sure.', 'Motion blur: always on. Of course it is.'],
  pass: ['A hundred tiers. I have a job.', 'Premium track locked. Shocking.'],
  idle: ['Are we throwing or what?', "The word's still there, by the way.", "I'm just gonna stand here then."],
  word: ['Did the word just change?', 'Spelling bee, but violent.'],
  sun: ['I just hit the sun. That feels like a mistake.'],
  plague: ['Why are there BUGS?', 'Locusts. Classic.'],
  swish: ['Wrong sport. Right result.'],
  bucket: ['Buckets.', 'And one.'],
  intro: ['Oh no. A companion.'],
};
const LOUD = new Set(['demolish', 'rebuild', 'tempt', 'sun', 'plague', 'login', 'gfx', 'pass', 'legendary', 'intro', 'lex']);
let lastSnark = -1e9;
const tts = { voice: null };
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices();
    tts.voice = vs.find((v) => /^en[-_]US/i.test(v.lang) && /(david|alex|fred|daniel|guy|male)/i.test(v.name)) || vs.find((v) => /^en/i.test(v.lang)) || null;
  } catch {}
}
if ('speechSynthesis' in window) {
  pickVoice();
  try {
    speechSynthesis.addEventListener('voiceschanged', pickVoice);
  } catch {}
}
function speak(text) {
  if (TEST || sfx.muted || !('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (tts.voice) u.voice = tts.voice;
    u.rate = 1.04;
    u.pitch = 0.72;
    u.volume = 0.95;
    speechSynthesis.speak(u);
  } catch {}
}
function snark(kind, chance = 1) {
  const now = performance.now();
  if (!SNARK[kind] || Math.random() > chance) return;
  if (!LOUD.has(kind) && (now - lastSnark < 6000 || (LEX.cur && LEX.cur.shown < LEX.cur.text.length))) return;
  lastSnark = now;
  const line = pick(SNARK[kind]);
  const el = $('say');
  $('say-text').textContent = line;
  el.classList.remove('on');
  void el.offsetWidth;
  el.classList.add('on');
  clearTimeout(snark.t);
  snark.t = setTimeout(() => el.classList.remove('on'), 2400 + line.length * 45);
  speak(line);
}
$('mute').addEventListener('click', () => {
  if (sfx.muted) {
    try {
      speechSynthesis.cancel();
    } catch {}
  }
});

// What triggers lore and snark.
function banter(name, d = {}) {
  switch (name) {
    case 'throw':
      LEX.sinceThrow = 0;
      lexUnlock('walker');
      snark('throw', 0.08);
      break;
    case 'hit':
      lexUnlock('colorline');
      if (d.heater) lexUnlock('paige');
      else if (d.pitch && d.pitch !== 'fastball') lexUnlock('doby');
      snark('hit', 0.3);
      break;
    case 'shatter':
      lexUnlock('robinson');
      snark('shatter', 0.5);
      break;
    case 'demolish':
      if (profile.codex.includes('major')) lexUnlock('gibson');
      lexUnlock('major');
      snark('demolish');
      break;
    case 'rebuild':
      lexUnlock('green');
      snark('rebuild');
      break;
    case 'restraint':
      lexUnlock('guts');
      snark('restraint', 0.8);
      break;
    case 'tempt':
      lexUnlock('aaron');
      snark('tempt');
      break;
    case 'word':
      lexUnlock('manley');
      snark('word', 0.7);
      break;
    case 'miss':
      snark('miss', 0.3);
      break;
    case 'sun':
      snark('sun');
      break;
    case 'swish':
      snark('swish', 0.8);
      break;
    case 'bucket':
      snark('bucket', 0.6);
      break;
  }
}

renderXP();
setTimeout(() => openModal('login'), 700);
setTimeout(() => unlock('open'), 1600);
// LEX introduces himself once the login calendar is out of the way
setTimeout(function intro() {
  if (state.modal) return setTimeout(intro, 800);
  LEX.introduced = true;
  lexSay(LEX_INTRO);
  setTimeout(() => snark('intro'), 5200);
}, 2400);

// ---------------------------------------------------------------------------
// Frame update
// ---------------------------------------------------------------------------
const restM = new THREE.Matrix4();
const restQ = new THREE.Quaternion();
const restTarget = new THREE.Vector3();

function update(realDt) {
  realDt = Math.min(realDt, 1 / 30);
  updateKillcam(realDt);
  simUpdate(realDt * state.timeScale);
  updateLex(realDt);
  updatePost(realDt);
}

function simUpdate(dt) {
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
    m.position.set(L.rest.x + (L.mOff || 0), L.rest.y + Math.sin(t * 1.7 + i * 0.8) * 0.05 - ((1 - ms) * L.size.y) / 2, L.rest.z + L.recoil);
    m.rotation.set(L.tiltX + Math.sin(t * 21) * L.wobble * 0.4, Math.sin(t * 17) * L.wobble, L.tiltZ);
    m.scale.set(ms / Math.sqrt(L.squash), ms * L.squash, ms);
    L.feed = Math.max(0, (L.feed || 0) - dt * 0.5);
    L.mat.color.copy(L.base).lerp(SICK, Math.min(L.feed, 1) * 0.75).lerp(BLUSH, (L.blush || 0) * 0.55);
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
      if (!b.straight && !b.rc) b.vel.y -= G * h;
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
      if (b.live && checkLetters(b)) continue;
      if (b.live) checkThroughC(b);
      if (b.live && sun.visible && state.sunT > 0.6) checkSun(b);
      if (hoop.ready) hoopCollide(b);
      if (collideBox(b.pos, b.vel, R0, pedBox, b.kind === 'hoop' ? 0.7 : 0.4, 0.85)) {
        if (b.live) sfx.bounce(b.vel.length(), b.kind === 'hoop');
        b.live = false;
      }
      if (b.pos.y < R0) {
        const impact = -b.vel.y;
        b.pos.y = R0;
        if (impact > 0.8) {
          b.vel.y = impact * (b.kind === 'hoop' ? 0.74 : 0.42);
          b.vel.x *= b.kind === 'hoop' ? 0.92 : 0.8;
          b.vel.z *= b.kind === 'hoop' ? 0.92 : 0.8;
          if (impact > (b.kind === 'hoop' ? 1.2 : 2.5)) sfx.bounce(impact, b.kind === 'hoop');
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
      const onGround = b.pos.y <= R0 + 0.02;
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

  crowd.update(t, dt);
  updateSun(dt);
  updatePlague(dt);
  updateWords(dt);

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
  const aspect = w / h;
  camera.aspect = aspect;
  camera.fov = (aspect < 1 ? 62 : 50) + (profile.gfx.fov || 0);
  state.baseFov = camera.fov;
  camera.updateProjectionMatrix();
  composer.setSize(w, h);
  composer.setPixelRatio(renderer.getPixelRatio());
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
  camTargetBase.copy(camTarget);
  camera.position.copy(camBase);
  camera.lookAt(camTarget);
}
window.addEventListener('resize', resize);
resize();
updateHud();
renderSign();

let last = performance.now();
function loop(now) {
  update((now - last) / 1000);
  last = now;
  composer.render();
  requestAnimationFrame(loop);
}

if (TEST) {
  // Test hook: the page does not animate on its own; a script steps it.
  window.__bvr = {
    step(n = 1, dt = 1 / 60) {
      for (let i = 0; i < n; i++) update(dt);
    },
    render() {
      composer.render();
    },
    profile,
    addXP: (n) => addXP(n),
    openModal: (k) => openModal(k),
    closeModal: () => closeModal(),
    lex: () => LEX,
    snark: (k) => snark(k),
    lexTimed: () => lexTimed(),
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
