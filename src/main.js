import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { Font } from 'three/examples/jsm/loaders/FontLoader.js';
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
const MAX_HP = 3;
const HEATER = 0.96; // release power at or above this does double damage
const WALL_R = 12.3;
const STAND_SPAN = 1.31; // radians either side of straight-back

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
{
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(220, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: new THREE.Color(0x060a20) },
        mid: { value: new THREE.Color(0x2a2a5c) },
        glow: { value: new THREE.Color(0xe7834e) },
        fogc: { value: FOG },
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
  );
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
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, color: 0xffffff, transparent: true, opacity: 0.7, fog: false, depthWrite: false })));
}

// ---------------------------------------------------------------------------
// Lights
// ---------------------------------------------------------------------------
scene.add(new THREE.HemisphereLight(0x9db4ff, 0x2f4a24, 0.7));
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
  const dummy = new THREE.Object3D();
  crowd.update = (t, dt) => {
    if (crowd.hold > 0) crowd.hold -= dt;
    else crowd.level *= Math.exp(-1.6 * dt);
    const L = crowd.level;
    for (let i = 0; i < seats.length; i++) {
      const s = seats[i];
      const jump = Math.max(0, Math.sin(t * s.freq + s.phase)) * 0.32 * L * s.amp + Math.sin(t * 1.3 + s.phase) * 0.015;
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
  L.hp = MAX_HP;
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
  L.mat.color.copy(LETTER_COLOR);
  L.chunkMat.color.copy(LETTER_COLOR);
  L.mesh.visible = true;
}

function tintLetter(L) {
  const k = 1 - Math.max(L.hp, 0) / MAX_HP;
  L.mat.color.copy(LETTER_COLOR).lerp(CHARRED, k * 0.6);
  L.chunkMat.color.copy(L.mat.color);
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
function makeBall() {
  const g = new THREE.Group();
  const s = new THREE.Mesh(ballGeo, ballMat);
  s.castShadow = true;
  g.add(s, new THREE.Mesh(seamGeo, seamMat));
  return g;
}

const held = makeBall();
held.children[0].castShadow = false;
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
const stats = { throws: 0, hits: 0, demolished: 0 };
function updateHud() {
  $('s-throws').textContent = stats.throws;
  $('s-hits').textContent = stats.hits;
  $('s-demo').textContent = stats.demolished;
}
function pop(text, worldPos, cls = '') {
  const v = tmpV.copy(worldPos).project(camera);
  const el = document.createElement('div');
  el.className = 'pop ' + cls;
  el.textContent = text;
  el.style.left = ((v.x + 1) / 2) * window.innerWidth + 'px';
  el.style.top = ((1 - v.y) / 2) * window.innerHeight + 'px';
  $('pops').appendChild(el);
  setTimeout(() => el.remove(), 1200);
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
const state = { t: 0, phase: 'play', phaseT: 0, charging: false, chargeT: 0, power: 0, heldAppear: 1, shake: 0 };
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
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  e.preventDefault();
  sfx.ensure();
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

function throwBall(power, target) {
  held.updateMatrixWorld(true);
  const origin = held.getWorldPosition(new THREE.Vector3());
  const tgt = target ? target.clone() : aimPoint(aimNdc, new THREE.Vector3());
  // Velocity that lands exactly on the aim point at full power; weaker throws fall short.
  const d = tgt.sub(origin);
  const T = d.length() / SPEED_MAX;
  const vel = d.multiplyScalar(1 / T);
  vel.y += 0.5 * G * T;
  vel.multiplyScalar(0.36 + 0.64 * power);

  const mesh = makeBall();
  mesh.position.copy(origin);
  scene.add(mesh);
  const spinAxis = new THREE.Vector3().crossVectors(vel, UP).normalize();
  balls.push({ mesh, pos: origin, vel, live: true, heater: power >= HEATER, spinAxis, spin: 45, spent: 0, age: 0 });
  if (balls.length > 14) removeBall(balls[0]);

  stats.throws++;
  updateHud();
  sfx.whoosh(power);
  state.heldAppear = 0;
  state.power = 0;
}

function removeBall(b) {
  scene.remove(b.mesh);
  balls.splice(balls.indexOf(b), 1);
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
    if (Math.abs(lp.x) > L.size.x / 2 + BALL_R || Math.abs(lp.y) > L.size.y / 2 + BALL_R || Math.abs(lp.z) > L.size.z / 2 + BALL_R) continue;
    const r = BALL_R * 0.8;
    if (!(insideLetter(L, lp.x, lp.y) || insideLetter(L, lp.x + r, lp.y) || insideLetter(L, lp.x - r, lp.y) || insideLetter(L, lp.x, lp.y + r) || insideLetter(L, lp.x, lp.y - r))) continue;
    hitLetter(L, ball, lp.clone());
    return true;
  }
  return false;
}

function hitLetter(L, ball, lp) {
  const speed = ball.vel.length();
  const ballVel = ball.vel.clone();
  ball.live = false;

  const local = new THREE.Vector3(lp.x, lp.y, L.front);
  const contact = L.mesh.localToWorld(local.clone());
  const n = new THREE.Vector3(0, 0, 1).transformDirection(L.mesh.matrixWorld);
  ball.pos.copy(contact).addScaledVector(n, BALL_R + 0.03);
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
    pop(ball.heater ? 'HEATER!' : pick(['CRACK!', 'THWACK!', 'DENT!', 'BONK!']), contact, ball.heater ? 'hot' : '');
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
    m.scale.copy(smp.scale);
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
  pop("IT'S BACK.", new THREE.Vector3(0, PED_H + HOVER + 2.6, WORD_Z), 'big');
  banner('It keeps coming back.', 'Keep throwing.', 2800);
}

// ---------------------------------------------------------------------------
// Frame update
// ---------------------------------------------------------------------------
const restM = new THREE.Matrix4();
const restQ = new THREE.Quaternion();
const restTarget = new THREE.Vector3();

function update(dt) {
  dt = Math.min(dt, 1 / 30);
  state.t += dt;
  const t = state.t;

  // the word: smug idle sway, recoil springs, damage pose
  wordGroup.rotation.y = Math.sin(t * 0.45) * 0.035;
  letters.forEach((L, i) => {
    if (!L.alive) return;
    L.recoilV += (-60 * L.recoil - 7 * L.recoilV) * dt;
    L.recoil += L.recoilV * dt;
    L.wobble *= Math.exp(-3 * dt);
    L.flash *= Math.exp(-7 * dt);
    const m = L.mesh;
    m.position.set(L.rest.x, L.rest.y + Math.sin(t * 1.7 + i * 0.8) * 0.05, L.rest.z + L.recoil);
    m.rotation.set(L.tiltX + Math.sin(t * 21) * L.wobble * 0.4, Math.sin(t * 17) * L.wobble, L.tiltZ);
    m.scale.set(1 / Math.sqrt(L.squash), L.squash, 1);
    L.mat.emissive.setRGB(L.flash * 0.9, L.flash * 0.45, L.flash * 0.2);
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
    b.age += dt;
    for (let s = 0; s < SUB; s++) {
      b.vel.y -= G * h;
      b.pos.addScaledVector(b.vel, h);
      if (b.live && checkLetters(b)) continue;
      if (collideBox(b.pos, b.vel, BALL_R, pedBox, 0.4, 0.85)) {
        if (b.live) sfx.bounce(b.vel.length());
        b.live = false;
      }
      if (b.pos.y < BALL_R) {
        const impact = -b.vel.y;
        b.pos.y = BALL_R;
        if (impact > 0.8) {
          b.vel.y = impact * 0.42;
          b.vel.x *= 0.8;
          b.vel.z *= 0.8;
          if (impact > 2.5) sfx.bounce(impact);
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
      if (dz < 0 && R > WALL_R - BALL_R && R < WALL_R + 0.6 && b.pos.y < 1.4 + BALL_R && Math.abs(Math.atan2(dx, -dz)) < STAND_SPAN) {
        const nx = -dx / R,
          nz = -dz / R;
        const vn = b.vel.x * nx + b.vel.z * nz;
        if (vn < 0) {
          b.vel.x -= 1.5 * vn * nx;
          b.vel.z -= 1.5 * vn * nz;
        }
        b.pos.x = -nx * (WALL_R - BALL_R);
        b.pos.z = WORD_Z - nz * (WALL_R - BALL_R);
        b.live = false;
      }
    }
    b.mesh.position.copy(b.pos);
    const sp = Math.hypot(b.vel.x, b.vel.z);
    if (b.pos.y <= BALL_R + 0.01 && sp > 0.05) {
      b.spinAxis.set(b.vel.z, 0, -b.vel.x).normalize();
      b.spin = sp / BALL_R;
    }
    b.mesh.rotateOnWorldAxis(b.spinAxis, b.spin * dt);
    if (!b.live) b.spent += dt;
    const far = Math.hypot(b.pos.x, b.pos.z - WORD_Z) > 70 || b.pos.y < -5;
    if (b.spent > 4 || far || b.age > 12) {
      const k = b.spent > 4 ? 1 - (b.spent - 4) / 0.4 : 0;
      if (k <= 0) removeBall(b);
      else b.mesh.scale.setScalar(k);
    }
  }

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
    p.sp.scale.setScalar(0.3 + k * p.grow);
    p.sp.material.opacity = 0.5 * (1 - k);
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

  // camera shake
  state.shake *= Math.exp(-6 * dt);
  camera.position.copy(camBase).add(tmpV.set(rand(-1, 1), rand(-1, 1), 0).multiplyScalar(state.shake));
  camera.lookAt(camTarget);
}

function resize() {
  const w = window.innerWidth,
    h = window.innerHeight;
  renderer.setSize(w, h);
  const aspect = w / h;
  camera.aspect = aspect;
  camera.fov = aspect < 1 ? 62 : 50;
  camera.updateProjectionMatrix();
  const halfW = wordWidth / 2 + (aspect < 1 ? 1.0 : 1.6);
  // keep the held ball on screen (and out of the way) on narrow phones
  const sx = Math.min(1, aspect * 0.9);
  HELD_REST.set(0.5 * sx, aspect < 1 ? -0.66 : -0.42, -1.6);
  HELD_BACK.set(0.64 * sx, aspect < 1 ? -0.46 : -0.22, -1.45);
  const dist = Math.max(14, halfW / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect));
  camBase.set(0, 1.8, WORD_Z + dist);
  camera.position.copy(camBase);
  camera.lookAt(camTarget);
}
window.addEventListener('resize', resize);
resize();
updateHud();

let last = performance.now();
function loop(now) {
  update((now - last) / 1000);
  last = now;
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}

if (TEST) {
  // Test hook: the page does not animate on its own; a script steps it.
  window.__bvr = {
    step(n = 1, dt = 1 / 60) {
      for (let i = 0; i < n; i++) update(dt);
    },
    render() {
      renderer.render(scene, camera);
    },
    throwAtLetter(i, power = 1, dy = 0) {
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
