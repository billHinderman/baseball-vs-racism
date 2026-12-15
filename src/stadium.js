// The ballpark behind home plate: lower bowl, suites, upper deck, roof and lights, plus the crowd.
// Fans are sculpted in code and posed on the GPU, so thousands of them can clap, cheer and stand.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export function buildStadium({ scene, T, WORD_Z, WALL_R, SPAN, softDot, state }) {
  const LOWER = { rows: 16, r0: WALL_R + 1.0, dr: 1.05, y0: 1.1, dy: 0.55 };
  const UPPER = { rows: 12, r0: 31.4, dr: 1.0, y0: 15.7, dy: 0.72 };
  const lowR = (i) => LOWER.r0 + i * LOWER.dr;
  const lowY = (i) => LOWER.y0 + i * LOWER.dy;
  const upR = (j) => UPPER.r0 + j * UPPER.dr;
  const upY = (j) => UPPER.y0 + j * UPPER.dy;
  const LOW_END = lowR(LOWER.rows - 1) + 0.525;
  const SUITE_R = LOW_END + 0.7;
  const SUITE_Y0 = lowY(LOWER.rows - 1);
  const SUITE_Y1 = 13.9;
  const FASCIA_R = LOW_END - 0.25;
  const UP_END = upR(UPPER.rows - 1) + 0.525;
  const ROOF = { r0: 33.6, y0: 25.2, r1: 45, y1: 27.6 };
  const at = (phi, R, y, out = new THREE.Vector3()) => out.set(Math.sin(phi) * R, y, WORD_Z - Math.cos(phi) * R);

  // A band swept around the bowl between two profile points (radius, height), with real-scale UVs.
  function band(r0, y0, r1, y1, segs = 140, span = SPAN, faceIn = true) {
    const pos = [],
      nrm = [],
      uv = [],
      idx = [];
    const len = Math.hypot(r1 - r0, y1 - y0);
    const a = new THREE.Vector3(),
      b = new THREE.Vector3(),
      a2 = new THREE.Vector3(),
      n = new THREE.Vector3(),
      tp = new THREE.Vector3(),
      tq = new THREE.Vector3();
    for (let k = 0; k <= segs; k++) {
      const phi = -span + (k / segs) * span * 2;
      at(phi, r0, y0, a);
      at(phi, r1, y1, b);
      at(phi + 0.001, r0, y0, a2);
      tp.subVectors(a2, a).normalize();
      tq.subVectors(b, a).normalize();
      n.crossVectors(tp, tq).normalize();
      // face up, or in toward the field
      const inward = tmp.set(-Math.sin(phi), 0, Math.cos(phi));
      if (n.y < -0.01 || (Math.abs(n.y) <= 0.01 && n.dot(inward) < 0 === faceIn)) n.negate();
      const arc = phi * (r0 + r1) * 0.5;
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
      nrm.push(n.x, n.y, n.z, n.x, n.y, n.z);
      uv.push(arc, 0, arc, len);
      if (k < segs) {
        const i = k * 2;
        idx.push(i, i + 1, i + 2, i + 1, i + 3, i + 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    // make every triangle face along its normal
    const ia = g.index.array;
    for (let t = 0; t < ia.length; t += 3) {
      const p0 = tmp.fromBufferAttribute(g.attributes.position, ia[t]);
      const e1 = tp.fromBufferAttribute(g.attributes.position, ia[t + 1]).sub(p0);
      const e2 = tq.fromBufferAttribute(g.attributes.position, ia[t + 2]).sub(p0);
      const fn = e1.cross(e2);
      if (fn.dot(n.fromBufferAttribute(g.attributes.normal, ia[t])) < 0) {
        const s = ia[t + 1];
        ia[t + 1] = ia[t + 2];
        ia[t + 2] = s;
      }
    }
    return g;
  }
  const tmp = new THREE.Vector3();
  const add = (geo, mat, { cast = false, receive = true } = {}) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = cast;
    m.receiveShadow = receive;
    scene.add(m);
    return m;
  };

  // --- materials (CC0 photo textures from ambientCG) ---
  const cr = { repeat: [0.25, 0.25] };
  const concrete = new THREE.MeshStandardMaterial({ color: 0xb9b6b0, map: T('concrete_c.jpg', { srgb: true, ...cr }), normalMap: T('concrete_n.jpg', cr), roughnessMap: T('concrete_r.jpg', cr), roughness: 1 });
  const darkConcrete = concrete.clone();
  darkConcrete.color.set(0x6d6a66);
  const fr = { repeat: [0.8, 0.8] };
  const padding = new THREE.MeshStandardMaterial({ color: 0x14365a, normalMap: T('fabric_n.jpg', fr), roughnessMap: T('fabric_r.jpg', fr), roughness: 1, side: THREE.DoubleSide });
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa1aa, roughness: 0.3, metalness: 0.9 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x2a2e35, roughness: 0.5, metalness: 0.7 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xe8b21a, roughness: 0.6 });

  // --- lower bowl: treads and risers ---
  {
    const parts = [band(WALL_R + 0.02, 0, WALL_R + 0.02, LOWER.y0, 140, SPAN, true)];
    parts.push(band(WALL_R + 0.02, LOWER.y0, lowR(0) - 0.525, LOWER.y0));
    for (let i = 0; i < LOWER.rows; i++) {
      const R = lowR(i);
      if (i > 0) parts.push(band(R - 0.525, lowY(i - 1), R - 0.525, lowY(i)));
      parts.push(band(R - 0.525, lowY(i), R + 0.525, lowY(i)));
    }
    parts.push(band(LOW_END, SUITE_Y0, SUITE_R, SUITE_Y0));
    add(mergeGeometries(parts), concrete);
  }
  // padded wall with a cap rail
  {
    const wall = add(band(WALL_R, 0, WALL_R, 1.4, 160), padding);
    wall.castShadow = true;
    const cap = add(new THREE.TorusGeometry(WALL_R, 0.06, 8, 160, SPAN * 2), steel);
    cap.rotation.x = Math.PI / 2;
    cap.rotation.z = -Math.PI / 2 - SPAN;
    cap.position.set(0, 1.42, WORD_Z);
  }

  // --- aisles, steps and handrails ---
  const aisles = { low: [], up: [] };
  for (let k = 1; k < 12; k++) aisles.low.push(-SPAN + (k / 12) * SPAN * 2);
  for (let k = 1; k < 16; k++) aisles.up.push(-SPAN + (k / 16) * SPAN * 2);
  const inAisle = (phi, R, list) => list.some((a) => Math.abs((phi - a) * R) < 0.62);
  {
    const stepGeo = new THREE.BoxGeometry(0.95, 1, 0.52);
    const noseGeo = new THREE.BoxGeometry(0.95, 0.02, 0.05);
    const postGeo = new THREE.CylinderGeometry(0.025, 0.025, 1, 8);
    const steps = [],
      noses = [],
      posts = [],
      rails = [];
    const m = new THREE.Matrix4(),
      q = new THREE.Quaternion(),
      s = new THREE.Vector3(),
      p = new THREE.Vector3();
    const deck = (list, rowsN, rr, yy, dy) => {
      for (const a of list) {
        q.setFromAxisAngle(UPv, -a);
        for (let i = 0; i < rowsN; i++) {
          const R = rr(i);
          if (i > 0) {
            at(a, R - 0.525 - 0.26, yy(i - 1) + dy / 4, p);
            steps.push(m.compose(p, q, s.set(1, dy / 2, 1)).clone());
            at(a, R - 0.525 - 0.5, yy(i - 1) + dy / 2 + 0.01, p);
            noses.push(m.compose(p, q, s.set(1, 1, 1)).clone());
          }
          at(a, R - 0.5, yy(i) + 0.01, p);
          noses.push(m.compose(p, q, s.set(1, 1, 1)).clone());
          if (i % 2 === 0) {
            at(a, R, yy(i) + 0.5, p);
            posts.push(m.compose(p, q, s.set(1, 1, 1)).clone());
          }
        }
        rails.push([at(a, rr(0), yy(0) + 1.0), at(a, rr(rowsN - 1), yy(rowsN - 1) + 1.0)]);
      }
    };
    deck(aisles.low, LOWER.rows, lowR, lowY, LOWER.dy);
    deck(aisles.up, UPPER.rows, upR, upY, UPPER.dy);
    const inst = (geo, mat, list) => {
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((mm, i) => im.setMatrixAt(i, mm));
      im.receiveShadow = true;
      scene.add(im);
      return im;
    };
    inst(stepGeo, concrete, steps);
    inst(noseGeo, yellow, noses);
    inst(postGeo, steel, posts);
    const railGeos = rails.map(([a, b]) => {
      const g = new THREE.CylinderGeometry(0.03, 0.03, a.distanceTo(b), 8);
      g.translate(0, a.distanceTo(b) / 2, 0);
      const dir = b.clone().sub(a).normalize();
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UPv, dir));
      g.translate(a.x, a.y, a.z);
      return g;
    });
    add(mergeGeometries(railGeos), steel);
  }

  // --- suites: a glass wall with lit boxes behind it ---
  let glass;
  {
    const winTex = canvasTex(1024, 256, (ctx, w, h) => {
      ctx.fillStyle = '#0c0e12';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) {
        const x = i * 256 + 10;
        const g = ctx.createLinearGradient(0, 20, 0, h - 20);
        g.addColorStop(0, '#f6d9a8');
        g.addColorStop(0.6, '#c99a62');
        g.addColorStop(1, '#5a3d22');
        ctx.fillStyle = g;
        ctx.fillRect(x, 24, 236, h - 48);
        // people inside the suite
        for (let k = 0; k < 4 + Math.floor(Math.random() * 4); k++) {
          const px = x + 20 + Math.random() * 196;
          ctx.fillStyle = `rgba(30,20,14,${0.55 + Math.random() * 0.3})`;
          ctx.beginPath();
          ctx.arc(px, 130 + Math.random() * 30, 13, 0, 7);
          ctx.fill();
          ctx.fillRect(px - 20, 148 + Math.random() * 20, 40, 90);
        }
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(x, 24, 236, 40);
        ctx.fillStyle = '#16181d';
        ctx.fillRect(x + 116, 24, 4, h - 48);
      }
    });
    winTex.wrapS = THREE.RepeatWrapping;
    winTex.repeat.set(1 / 10, 1 / 4.3);
    glass = new THREE.MeshStandardMaterial({ map: winTex, emissiveMap: winTex, emissive: 0xffffff, emissiveIntensity: 0.9, roughness: 0.08, metalness: 0.2 });
    add(band(SUITE_R, SUITE_Y0, SUITE_R, SUITE_Y1, 160), glass);
    // the underside of the upper deck and its front fascia
    add(band(FASCIA_R, SUITE_Y1, SUITE_R + 0.6, SUITE_Y1, 160), darkConcrete);
    add(band(FASCIA_R, SUITE_Y1, FASCIA_R, SUITE_Y1 + 0.25, 160), darkConcrete);
  }
  // LED ribbon board along the upper deck fascia
  const ribbonMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPulse: { value: 0 }, uPower: { value: 1 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform float uTime; uniform float uPulse; uniform float uPower; varying vec2 vUv;
      void main(){
        vec2 cell = floor(vec2(vUv.x * 14.0, vUv.y * 30.0));
        vec2 f = fract(vec2(vUv.x * 14.0, vUv.y * 30.0));
        float led = smoothstep(0.5, 0.25, length(f - 0.5));
        float x = vUv.x * 0.25 - uTime * 0.35;
        vec3 navy = vec3(0.02, 0.05, 0.22), red = vec3(0.6, 0.03, 0.04), white = vec3(0.9);
        float band1 = step(0.5, fract(x));
        float chev = step(0.5, fract(x * 3.0 + abs(vUv.y - 0.5) * 2.0));
        vec3 c = mix(navy, red, band1);
        c = mix(c, white * 0.6, chev * 0.35);
        c += uPulse * vec3(1.0, 0.8, 0.3) * step(0.5, fract(uTime * 6.0));
        gl_FragColor = vec4(c * (0.35 + led * 1.9) * uPower + vec3(0.01), 1.0);
      }`,
  });
  add(band(FASCIA_R, SUITE_Y1 + 0.25, FASCIA_R, SUITE_Y1 + 1.35, 200), ribbonMat, { receive: false });
  add(band(FASCIA_R, SUITE_Y1 + 1.35, FASCIA_R, SUITE_Y1 + 1.6, 160), darkConcrete);
  {
    const rail = add(new THREE.TorusGeometry(FASCIA_R + 0.2, 0.035, 6, 200, SPAN * 2), steel);
    rail.rotation.x = Math.PI / 2;
    rail.rotation.z = -Math.PI / 2 - SPAN;
    rail.position.set(0, SUITE_Y1 + 2.4, WORD_Z);
  }

  // --- upper deck ---
  {
    const parts = [band(FASCIA_R, SUITE_Y1 + 1.6, upR(0) - 0.525, SUITE_Y1 + 1.6), band(upR(0) - 0.525, SUITE_Y1 + 1.6, upR(0) - 0.525, upY(0))];
    for (let j = 0; j < UPPER.rows; j++) {
      const R = upR(j);
      if (j > 0) parts.push(band(R - 0.525, upY(j - 1), R - 0.525, upY(j)));
      parts.push(band(R - 0.525, upY(j), R + 0.525, upY(j)));
    }
    parts.push(band(UP_END, upY(UPPER.rows - 1), UP_END, ROOF.y1 + 0.2));
    add(mergeGeometries(parts), concrete);
  }

  // --- roof canopy with banks of stadium lights along its front edge ---
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff1d8, emissiveIntensity: 6, roughness: 0.4 });
  const glows = [];
  const banks = [];
  {
    add(band(ROOF.r0, ROOF.y0, ROOF.r1, ROOF.y1, 140), darkSteel);
    const under = add(band(ROOF.r0, ROOF.y0 - 0.02, ROOF.r1, ROOF.y1 - 0.02, 140, SPAN, false), darkSteel);
    under.material = darkSteel.clone();
    under.material.side = THREE.BackSide;
    add(band(ROOF.r0, ROOF.y0 - 0.8, ROOF.r0, ROOF.y0 + 0.1, 160), darkSteel);
    // columns holding the roof up, at the back of the upper deck
    const colGeo = new THREE.CylinderGeometry(0.22, 0.22, ROOF.y1 - upY(UPPER.rows - 1), 10);
    for (let k = 0; k <= 10; k++) {
      const c = new THREE.Mesh(colGeo, darkSteel);
      at(-SPAN + (k / 10) * SPAN * 2, UP_END - 0.4, (ROOF.y1 + upY(UPPER.rows - 1)) / 2, c.position);
      scene.add(c);
    }
    const bankGeo = new THREE.BoxGeometry(1.6, 0.55, 0.25);
    const frameGeo = new THREE.BoxGeometry(1.75, 0.7, 0.2);
    const nB = 26;
    for (let k = 0; k < nB; k++) {
      const phi = -SPAN + ((k + 0.5) / nB) * SPAN * 2;
      const g = new THREE.Group();
      at(phi, ROOF.r0 - 0.25, ROOF.y0 - 0.55, g.position);
      g.rotation.y = -phi;
      g.rotation.x = -0.35;
      const f = new THREE.Mesh(frameGeo, darkSteel);
      f.position.z = -0.05;
      const bankMat = lampMat.clone();
      const l = new THREE.Mesh(bankGeo, bankMat);
      g.add(f, l);
      scene.add(g);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: 0xffe9c4, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      glow.scale.set(3.2, 3.2, 1);
      at(phi, ROOF.r0 - 0.7, ROOF.y0 - 0.6, glow.position);
      scene.add(glow);
      glows.push(glow);
      banks.push({ mat: bankMat, glow, th: Math.random() });
    }
  }
  // the outfield behind the pitcher: bleachers and light towers, mostly seen in reflections
  {
    const ofMat = new THREE.MeshStandardMaterial({ color: 0x232833, roughness: 0.9 });
    const of = new THREE.Mesh(new THREE.CylinderGeometry(75, 75, 14, 64, 1, true, -1.1, 2.2), ofMat);
    of.material.side = THREE.BackSide;
    of.position.set(0, 7, WORD_Z + 6);
    scene.add(of);
    for (const a of [-0.9, -0.3, 0.3, 0.9]) {
      const x = Math.sin(a) * 72,
        z = WORD_Z + 6 + Math.cos(a) * 72;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.7, 30, 8), darkSteel);
      pole.position.set(x, 15, z);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(7, 4, 0.5), lampMat);
      panel.position.set(x, 31, z);
      panel.lookAt(0, 0, WORD_Z);
      scene.add(pole, panel);
    }
  }

  // --- seats ---
  const seatSpots = [];
  const FOCUS = new THREE.Vector2(0, WORD_Z + 10);
  const addRow = (R, y, list, deck, rowIdx) => {
    const step = 0.68 / R;
    for (let phi = -SPAN + 0.4 / R; phi <= SPAN - 0.4 / R; phi += step) {
      if (inAisle(phi, R, list)) continue;
      const p = at(phi, R - 0.1, y);
      const face = Math.atan2(FOCUS.x - p.x, FOCUS.y - p.z);
      seatSpots.push({ p, face, phi, deck, row: rowIdx });
    }
  };
  for (let i = 0; i < LOWER.rows; i++) addRow(lowR(i), lowY(i), aisles.low, 0, i);
  for (let j = 0; j < UPPER.rows; j++) addRow(upR(j), upY(j), aisles.up, 1, j);
  {
    const pan = new THREE.BoxGeometry(0.48, 0.06, 0.42).translate(0, 0.5, -0.12);
    const back = new THREE.BoxGeometry(0.48, 0.5, 0.05).rotateX(-0.12).translate(0, 0.84, -0.35);
    const leg = new THREE.BoxGeometry(0.04, 0.5, 0.36).translate(0.24, 0.25, -0.15);
    const leg2 = leg.clone().translate(-0.48, 0, 0);
    const seatGeo = mergeGeometries([pan, back, leg, leg2]);
    const seatMat = new THREE.MeshStandardMaterial({ color: 0x1a3d7a, roughness: 0.38, normalMap: T('plastic_n.jpg'), roughnessMap: T('plastic_r.jpg') });
    const seats = new THREE.InstancedMesh(seatGeo, seatMat, seatSpots.length);
    const m = new THREE.Matrix4(),
      q = new THREE.Quaternion();
    seatSpots.forEach((s, i) => {
      q.setFromAxisAngle(UPv, s.face);
      seats.setMatrixAt(i, m.compose(s.p, q, ONE));
    });
    seats.castShadow = true;
    seats.receiveShadow = true;
    scene.add(seats);
  }

  // --- the crowd ---
  const crowd = buildCrowd(scene, seatSpots, state);

  const update = (t, dt) => {
    ribbonMat.uniforms.uTime.value = t;
    ribbonMat.uniforms.uPulse.value = Math.max(0, ribbonMat.uniforms.uPulse.value - dt * 1.5);
    crowd.update(t, dt);
  };
  const pulse = () => (ribbonMat.uniforms.uPulse.value = 1);
  // 1 = every light on; banks drop out one by one as it falls toward 0
  const setPower = (k) => {
    for (const b of banks) {
      const on = k > b.th * 0.92 + 0.04;
      b.mat.emissiveIntensity = on ? 6 : 0.02;
      b.glow.material.opacity = on ? 0.16 : 0;
    }
    lampMat.emissiveIntensity = 6 * k;
    ribbonMat.uniforms.uPower.value = k;
    glass.emissiveIntensity = 0.08 + 0.82 * k;
  };

  // Where a ball lands in the stands: the height of the floor under (x, z) at height y, or null on the field.
  function floorAt(x, z, y) {
    const dz = z - WORD_Z;
    const R = Math.hypot(x, dz);
    if (R < WALL_R || dz > 0 || Math.abs(Math.atan2(x, -dz)) > SPAN) return null;
    if (y > SUITE_Y1 + 1.2 && R > FASCIA_R) {
      if (R < upR(0) - 0.525) return SUITE_Y1 + 1.6;
      return upY(clamp(Math.floor((R - (UPPER.r0 - 0.525)) / UPPER.dr), 0, UPPER.rows - 1));
    }
    if (R < lowR(0) - 0.525) return LOWER.y0;
    if (R > LOW_END) return SUITE_Y0;
    return lowY(clamp(Math.floor((R - (LOWER.r0 - 0.525)) / LOWER.dr), 0, LOWER.rows - 1));
  }
  // vertical surfaces a ball can bounce off: the suite glass and the back wall
  const walls = [
    { R: SUITE_R, y0: SUITE_Y0, y1: SUITE_Y1 },
    { R: UP_END, y0: SUITE_Y1, y1: ROOF.y1 },
  ];

  return { crowd, update, pulse, setPower, floorAt, walls, glows, ROOF, FASCIA_R, SUITE_Y1 };
}

const UPv = new THREE.Vector3(0, 1, 0);
const ONE = new THREE.Vector3(1, 1, 1);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ===========================================================================
// Fans
// ===========================================================================
// Bones: 0 torso, 1 head, 2/3 upper arm L/R, 4/5 forearm L/R, 6/7 thigh L/R, 8/9 shin L/R, 10 pelvis.
// Color classes: 0 skin, 1 shirt, 2 pants, 3 hair, 4 cap, 5 shoe, 6 eyes/mouth, 7 sleeve-or-skin,
// 8 cup, 10 long hair, 11 foam finger, 12 brows.
function fanGeometry(hi) {
  const sg = hi ? 12 : 7;
  const parts = [];
  const P = (geo, bone, cls) => {
    geo.deleteAttribute('uv');
    const n = geo.attributes.position.count;
    const bc = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      bc[i * 2] = bone;
      bc[i * 2 + 1] = cls;
    }
    geo.setAttribute('aBC', new THREE.BufferAttribute(bc, 2));
    parts.push(geo.index ? geo : geo);
  };
  const sph = (r, s = sg) => new THREE.SphereGeometry(r, s, Math.max(4, Math.round(s * 0.7)));
  const cyl = (r0, r1, h, s = sg) => new THREE.CylinderGeometry(r0, r1, h, s, 1);
  for (const sd of [-1, 1]) {
    const L = sd < 0;
    P(new THREE.CapsuleGeometry(0.05, 0.13, 2, hi ? 8 : 5).rotateX(Math.PI / 2).translate(0.12 * sd, 0.05, 0.05), L ? 8 : 9, 5);
    P(cyl(0.064, 0.052, 0.52).translate(0.12 * sd, 0.36, 0), L ? 8 : 9, 2);
    P(sph(0.068).translate(0.12 * sd, 0.62, 0), L ? 8 : 9, 2);
    P(cyl(0.09, 0.072, 0.5).translate(0.12 * sd, 0.87, 0), L ? 6 : 7, 2);
    P(sph(0.08).translate(0.235 * sd, 1.775, 0), L ? 2 : 3, 1);
    P(cyl(0.058, 0.05, 0.33).translate(0.25 * sd, 1.625, 0), L ? 2 : 3, 1);
    P(sph(0.049, hi ? 8 : 5).translate(0.255 * sd, 1.46, 0), L ? 4 : 5, 7);
    P(cyl(0.047, 0.04, 0.3).translate(0.255 * sd, 1.31, 0), L ? 4 : 5, 7);
    P(sph(0.05, hi ? 8 : 5).scale(0.75, 1.15, 0.5).translate(0.255 * sd, 1.1, 0), L ? 4 : 5, 0);
    if (hi) {
      P(sph(0.028, 6).scale(0.45, 1, 0.75).translate(0.105 * sd, 2.04, -0.005), 1, 0);
      P(new THREE.SphereGeometry(0.014, 6, 4).translate(0.04 * sd, 2.07, 0.102), 1, 6);
      P(new THREE.BoxGeometry(0.038, 0.01, 0.012).translate(0.04 * sd, 2.098, 0.104), 1, 12);
    }
  }
  P(sph(1).scale(0.2, 0.13, 0.14).translate(0, 1.1, 0), 10, 2);
  const prof = [
    [0.17, 1.06],
    [0.18, 1.2],
    [0.17, 1.33],
    [0.19, 1.48],
    [0.214, 1.62],
    [0.22, 1.72],
    [0.19, 1.81],
    [0.1, 1.86],
    [0.001, 1.875],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  P(new THREE.LatheGeometry(prof, hi ? 14 : 8).scale(1, 1, 0.62), 0, 1);
  P(cyl(0.052, 0.058, 0.13).translate(0, 1.9, 0), 1, 0);
  P(sph(0.115).scale(0.92, 1.1, 1).translate(0, 2.05, 0.005), 1, 0);
  P(sph(0.09).scale(0.85, 0.7, 0.9).translate(0, 1.97, 0.03), 1, 0);
  if (hi) {
    P(new THREE.ConeGeometry(0.02, 0.05, 6).rotateX(Math.PI / 2).translate(0, 2.03, 0.12), 1, 0);
    P(new THREE.BoxGeometry(0.045, 0.009, 0.01).translate(0, 1.985, 0.11), 1, 6);
  } else {
    P(new THREE.BoxGeometry(0.03, 0.012, 0.01).translate(-0.04, 2.07, 0.1), 1, 6);
    P(new THREE.BoxGeometry(0.03, 0.012, 0.01).translate(0.04, 2.07, 0.1), 1, 6);
  }
  P(new THREE.SphereGeometry(0.126, sg, Math.round(sg * 0.6), 0, Math.PI * 2, 0, 1.3).scale(0.96, 1.05, 1.06).translate(0, 2.06, -0.014), 1, 3);
  P(new THREE.CapsuleGeometry(0.1, 0.2, 2, hi ? 8 : 5).scale(1.15, 1, 0.55).translate(0, 1.92, -0.08), 1, 10);
  P(new THREE.SphereGeometry(0.13, sg, Math.round(sg * 0.6), 0, Math.PI * 2, 0, 1.45).translate(0, 2.065, -0.006), 1, 4);
  P(new THREE.BoxGeometry(0.19, 0.012, 0.13).rotateX(0.12).translate(0, 2.1, 0.15), 1, 4);
  // a phone, held up with its flashlight on during a blackout
  P(new THREE.BoxGeometry(0.06, 0.11, 0.014).translate(0.255, 1.04, 0.05), 5, 13);
  // props in the right hand: a cup, or a foam finger
  P(cyl(0.04, 0.032, 0.12, hi ? 10 : 6).translate(0.255, 1.08, 0.05), 5, 8);
  P(new THREE.BoxGeometry(0.11, 0.24, 0.05).translate(0.255, 0.97, 0.0), 5, 11);
  P(new THREE.BoxGeometry(0.035, 0.13, 0.035).translate(0.255, 0.8, 0.0), 5, 11);
  const g = mergeGeometries(parts.map((p) => (p.index ? p : p)));
  g.computeBoundingSphere();
  return g;
}

const FAN_GLSL = /* glsl */ `
attribute vec2 aBC;
attribute vec4 iA; // skin rgb, hair style (0 bald, 1 short, 2 long)
attribute vec4 iB; // shirt rgb, wears a cap
attribute vec4 iC; // pants rgb, long sleeves
attribute vec4 iD; // hair rgb, prop (0 none, 1 cup, 2 foam finger)
attribute vec4 iE; // cap rgb, mood (how easily they get going)
attribute vec4 iF; // phase, tempo, angle around the bowl, unused
uniform float uTime; uniform float uExcite; uniform float uStand; uniform float uWave; uniform float uCalm;
uniform float uBobble; uniform float uPhones;
varying vec3 vFanCol; varying float vFanRough; varying vec3 vFanEmit;
mat3 rX(float a){ float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }
mat3 rY(float a){ float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
mat3 rZ(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.); }
void fanPose(in vec3 P, in vec3 N, out vec3 oP, out vec3 oN) {
  float bone = aBC.x, cls = aBC.y;
  float t = uTime, ph = iF.x, rate = iF.y, phi = iF.z, mood = iE.w;
  float vis = 1.0;
  if (abs(cls - 3.0) < 0.5) vis = step(0.5, iA.w);
  else if (abs(cls - 10.0) < 0.5) vis = step(1.5, iA.w);
  else if (abs(cls - 4.0) < 0.5) vis = iB.w;
  else if (abs(cls - 8.0) < 0.5) vis = 1.0 - step(0.5, abs(iD.w - 1.0));
  else if (abs(cls - 11.0) < 0.5) vis = 1.0 - step(0.5, abs(iD.w - 2.0));
  float phone = uPhones * step(mood, 0.82);
  if (abs(cls - 13.0) < 0.5) vis = step(0.5, phone);
  // a one-off action (throwing a ball back, batting a beach ball, catching a shirt): iF.w is when it started
  float at = t - iF.w;
  float act = (at > 0.0 && at < 1.1) ? sin(at / 1.1 * 3.1416) : 0.0;

  float E = clamp(uExcite, 0.0, 1.5) * (1.0 - uCalm);
  float w = uWave * pow(max(0.0, cos(phi * 2.4 - t * 2.6)), 10.0);
  float cheer = smoothstep(0.3 + mood * 0.7, 0.55 + mood * 0.7, E);
  float clap = smoothstep(0.05, 0.22, E) * (1.0 - cheer);
  float standE = smoothstep(0.8 + mood * 0.45, 1.05 + mood * 0.45, E);
  float stand = clamp(max(max(max(uStand, w), standE), act), 0.0, 1.0);
  float up = clamp(max(max(cheer, w), uStand * 0.85), 0.0, 1.0);
  float idle = 1.0 - max(clap, up);
  float bounce = cheer * max(0.0, sin(t * 7.0 * rate + ph)) * 0.09 * (0.4 + stand);

  vec3 p = P, n = N;
  float sd = (bone == 2.0 || bone == 4.0 || bone == 6.0 || bone == 8.0) ? -1.0 : 1.0;
  if (bone > 5.5 && bone < 9.5) {
    vec3 hip = vec3(0.12 * sd, 1.12, 0.0), knee = vec3(0.12 * sd, 0.62, 0.0);
    float ta = mix(-1.5708, 0.0, stand);
    float sa = mix(1.5708, 0.0, stand) + 0.12 * (1.0 - stand) * sin(t * 0.4 * rate + ph * 2.0);
    if (bone > 7.5) { mat3 R = rX(sa); p = R * (p - knee) + knee; n = R * n; }
    mat3 R2 = rY(sd * 0.14 * (1.0 - stand)) * rX(ta);
    p = R2 * (p - hip) + hip; n = R2 * n;
  }
  if (bone > 1.5 && bone < 5.5) {
    vec3 sh = vec3(0.24 * sd, 1.775, 0.0), el = vec3(0.255 * sd, 1.46, 0.0);
    float osc = sin(t * 10.0 * rate + ph);
    float rx = mix(-0.5, -0.08, stand), rz = 0.1, ef = mix(0.95, 0.15, stand);
    rx = mix(rx, -0.95, clap); rz = mix(rz, -0.36 + 0.16 * osc, clap); ef = mix(ef, 1.5, clap);
    float pump = 0.25 * sin(t * 6.0 * rate + ph) * cheer;
    rx = mix(rx, -2.85 + pump, up); rz = mix(rz, 0.36, up); ef = mix(ef, 0.25, up);
    if (sd > 0.0) {
      rx = mix(rx, -2.55, phone); rz = mix(rz, 0.12, phone); ef = mix(ef, 0.45, phone);
      rx = mix(rx, -3.0 + 2.4 * clamp(at / 1.1, 0.0, 1.0), act); ef = mix(ef, 0.3, act);
    }
    if (bone > 3.5) { mat3 R = rX(-ef); p = R * (p - el) + el; n = R * n; }
    mat3 R2 = rZ(sd * rz) * rX(rx);
    p = R2 * (p - sh) + sh; n = R2 * n;
  }
  if (bone > 0.5 && bone < 1.5) {
    vec3 nk = vec3(0.0, 1.86, 0.0);
    p = (p - nk) * (1.0 + 0.95 * uBobble) + nk;
    float bob = uBobble * 0.28 * sin(t * 7.0 * rate + ph);
    float yaw = 0.45 * sin(t * 0.17 * rate + ph * 1.3) * idle + 0.12 * sin(t * 0.05 + ph) + bob * 0.7;
    float pitch = -0.04 + 0.06 * sin(t * 0.23 + ph) - 0.28 * up + bob;
    mat3 R = rY(yaw) * rX(pitch); p = R * (p - nk) + nk; n = R * n;
  }
  if (bone < 5.5) {
    vec3 sp = vec3(0.0, 1.12, 0.0);
    float lean = mix(0.1, 0.02, stand) + 0.06 * clap - 0.08 * up + 0.04 * sin(t * 0.3 + ph) * idle;
    mat3 R = rY(0.1 * sin(t * 0.11 * rate + ph) * idle) * rX(lean);
    p = R * (p - sp) + sp; n = R * n;
  }
  p += mix(vec3(0.0, -0.5, -0.05), vec3(0.0, 0.0, 0.17), stand) + vec3(0.0, bounce, 0.0);
  if (vis < 0.5) p = vec3(0.0, 1.0, 0.0);
  oP = p; oN = n;

  vec3 col = vec3(1.0); float rough = 0.85;
  if (cls < 0.5) { col = iA.rgb; rough = 0.5; }
  else if (cls < 1.5) col = iB.rgb;
  else if (cls < 2.5) col = iC.rgb;
  else if (cls < 3.5) { col = iD.rgb; rough = 0.6; }
  else if (cls < 4.5) col = iE.rgb;
  else if (cls < 5.5) { col = vec3(0.05); rough = 0.5; }
  else if (cls < 6.5) { col = vec3(0.015); rough = 0.3; }
  else if (cls < 7.5) { col = mix(iA.rgb, iB.rgb, iC.w); rough = mix(0.5, 0.85, iC.w); }
  else if (cls < 8.5) { col = vec3(0.8, 0.06, 0.05); rough = 0.35; }
  else if (cls < 10.5) { col = iD.rgb; rough = 0.6; }
  else if (cls < 11.5) { col = iE.rgb; rough = 0.7; }
  else if (cls < 12.5) col = iD.rgb * 0.7;
  else { col = vec3(0.05); rough = 0.2; }
  vFanCol = col; vFanRough = rough;
  vFanEmit = abs(cls - 13.0) < 0.5 ? vec3(5.0, 5.3, 5.8) * phone : vec3(0.0);
}
`;

function buildCrowd(scene, spots, state) {
  const U = { uTime: { value: 0 }, uExcite: { value: 0 }, uStand: { value: 0 }, uWave: { value: 0 }, uCalm: { value: 0 }, uBobble: { value: 0 }, uPhones: { value: 0 } };
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\n' + FAN_GLSL)
      .replace('#include <beginnormal_vertex>', 'vec3 fanP; vec3 objectNormal; fanPose(position, normal, fanP, objectNormal);\n#ifdef USE_TANGENT\nvec3 objectTangent = vec3(tangent.xyz);\n#endif')
      .replace('#include <begin_vertex>', 'vec3 transformed = fanP;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vFanCol; varying float vFanRough; varying vec3 vFanEmit;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vFanEmit;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vFanCol;')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = vFanRough;');
  };
  mat.customProgramCacheKey = () => 'fan';
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + FAN_GLSL).replace('#include <begin_vertex>', 'vec3 fanP, fanN; fanPose(position, normal, fanP, fanN); vec3 transformed = fanP;');
  };
  depth.customProgramCacheKey = () => 'fan-depth';

  const C = (h) => new THREE.Color(h);
  const SKIN = ['#f3d0b0', '#e8b98f', '#d9a074', '#c68642', '#a86b3c', '#8d5524', '#6b4226', '#4f3020', '#3b2219', '#f7dcc4'].map(C);
  const TEAM = ['#1b2a4a', '#1b2a4a', '#b3202e', '#f2f2ee', '#1b2a4a'].map(C);
  const OTHER = ['#4a4f57', '#111214', '#2f6b3a', '#e3c23a', '#d9772b', '#7ab4e0', '#c96f9a', '#5b3f8a', '#9a9a96', '#e6e1d4', '#8a1c1c', '#2b5aa8'].map(C);
  const PANTS = ['#2c3e60', '#34465f', '#3d4f6e', '#232a36', '#a58c62', '#1e1e1e', '#6b6b6b', '#4b5a73'].map(C);
  const HAIR = ['#120d0a', '#1e140e', '#3b2618', '#5a3a22', '#7a5532', '#b8925a', '#9a9a9a', '#d0c8bc', '#7a3a1e'].map(C);
  const CAPS = ['#1b2a4a', '#1b2a4a', '#b3202e', '#f2f2ee', '#111214'].map(C);

  const entries = [];
  const make = (geo, list) => {
    const n = list.length;
    const A = new Float32Array(n * 4),
      B = new Float32Array(n * 4),
      Cc = new Float32Array(n * 4),
      D = new Float32Array(n * 4),
      E = new Float32Array(n * 4),
      F = new Float32Array(n * 4);
    const mesh = new THREE.InstancedMesh(geo, mat, n);
    const m = new THREE.Matrix4(),
      q = new THREE.Quaternion(),
      s = new THREE.Vector3();
    list.forEach((sp, i) => {
      const kid = Math.random() < 0.06;
      const sc = kid ? rand(0.7, 0.8) : rand(0.93, 1.06);
      q.setFromAxisAngle(UPv, sp.face + rand(-0.12, 0.12));
      mesh.setMatrixAt(i, m.compose(sp.p, q, s.set(sc, sc, sc)));
      const hairStyle = Math.random() < 0.08 ? 0 : Math.random() < 0.35 ? 2 : 1;
      const skin = pick(SKIN),
        shirt = Math.random() < 0.55 ? pick(TEAM) : pick(OTHER);
      const old = Math.random() < 0.12;
      const hair = old ? pick(HAIR.slice(6, 8)) : pick(HAIR.slice(0, 6).concat([HAIR[8]]));
      const capped = Math.random() < 0.3 ? 1 : 0;
      const prop = Math.random() < 0.08 ? 1 : Math.random() < 0.05 ? 2 : 0;
      A.set([skin.r, skin.g, skin.b, hairStyle], i * 4);
      B.set([shirt.r, shirt.g, shirt.b, capped], i * 4);
      const pants = pick(PANTS);
      Cc.set([pants.r, pants.g, pants.b, Math.random() < 0.35 ? 1 : 0], i * 4);
      D.set([hair.r, hair.g, hair.b, prop], i * 4);
      const cap = pick(CAPS);
      E.set([cap.r, cap.g, cap.b, Math.random()], i * 4);
      F.set([rand(0, 6.283), rand(0.8, 1.25), sp.phi, -99], i * 4);
      entries.push({ mesh, i, p: sp.p });
    });
    geo.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4));
    geo.setAttribute('iB', new THREE.InstancedBufferAttribute(B, 4));
    geo.setAttribute('iC', new THREE.InstancedBufferAttribute(Cc, 4));
    geo.setAttribute('iD', new THREE.InstancedBufferAttribute(D, 4));
    geo.setAttribute('iE', new THREE.InstancedBufferAttribute(E, 4));
    geo.setAttribute('iF', new THREE.InstancedBufferAttribute(F, 4));
    mesh.customDepthMaterial = depth;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    mesh.boundingSphere.radius += 3;
    scene.add(mesh);
    return mesh;
  };
  const filled = spots.filter((s) => Math.random() < (s.deck ? 0.84 : 0.9));
  const near = filled.filter((s) => s.deck === 0 && s.row < 10);
  const far = filled.filter((s) => !(s.deck === 0 && s.row < 10));
  const hi = make(fanGeometry(true), near);
  const lo = make(fanGeometry(false), far);

  const crowd = { level: 0, hold: 0, stand: 0, wave: 0, meshes: [hi, lo], count: filled.length, uniforms: U };
  crowd.seats = filled.map((s) => ({ x: s.p.x, y: s.p.y + 0.4, z: s.p.z }));
  crowd.update = (t, dt) => {
    if (crowd.hold > 0) crowd.hold -= dt;
    else crowd.level *= Math.exp(-1.6 * dt);
    if (state.hush > 0) crowd.level = 0;
    U.uTime.value = t;
    U.uExcite.value = crowd.level;
    U.uStand.value = crowd.stand || 0;
    U.uWave.value = crowd.wave || 0;
    U.uBobble.value = crowd.bobble || 0;
    U.uPhones.value = crowd.phones || 0;
    U.uCalm.value += ((state.hush > 0 ? 1 : 0) - U.uCalm.value) * Math.min(1, dt * 3);
  };
  // the fan nearest a point does one thing: throws, bats or reaches
  crowd.act = (pos) => {
    let best = null,
      bd = Infinity;
    for (const e of entries) {
      const d = e.p.distanceToSquared(pos);
      if (d < bd) {
        bd = d;
        best = e;
      }
    }
    if (!best || bd > 9) return;
    const a = best.mesh.geometry.attributes.iF;
    a.array[best.i * 4 + 3] = U.uTime.value;
    a.needsUpdate = true;
  };
  crowd.excite = (level, hold) => {
    if (state.hush > 0) return;
    crowd.level = Math.max(crowd.level, level);
    crowd.hold = Math.max(crowd.hold, hold);
  };
  return crowd;
}
