// A detailed, jointed person built in code: the Wouters, the catcher, the groundskeeper and the
// figure printed on Francis's cutout. Standing height is about 2.25 units; it faces +z.
//
// Joints: root > hips > torso > head; torso > shoulders (arms[0] left, arms[1] right) > elbows;
// hips > legs[i].hip > legs[i].knee. Arms hang along -y, so rotation.z raises them sideways.
import * as THREE from 'three';

const geoCache = {};
const G = (key, make) => geoCache[key] || (geoCache[key] = make());

export function makeHuman(opts = {}) {
  const o = {
    skin: 0xd9a074,
    shirt: 0x5b6b8c,
    pants: 0x2f3440,
    shoes: 0x1a1512,
    hair: 0x2a1a10,
    hairStyle: 'short', // short, side, curly, bald
    sleeves: 'short', // short, long
    mood: 'neutral', // neutral, angry, happy
    glasses: false,
    collar: true,
    belt: 0x1d1713,
    fabricNormal: null,
    ...opts,
  };
  const fn = o.fabricNormal;
  const cloth = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.88, normalMap: fn, normalScale: new THREE.Vector2(0.5, 0.5) });
  const skin = new THREE.MeshStandardMaterial({ color: o.skin, roughness: 0.52 });
  const face = new THREE.MeshStandardMaterial({ color: o.skin, roughness: 0.5 });
  const shirt = cloth(o.shirt);
  const pants = cloth(o.pants);
  const shoe = new THREE.MeshStandardMaterial({ color: o.shoes, roughness: 0.45 });
  const hair = new THREE.MeshStandardMaterial({ color: o.hair, roughness: 0.62 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.25 });
  const iris = new THREE.MeshStandardMaterial({ color: 0x2b2016, roughness: 0.15 });
  const lip = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.skin).multiplyScalar(0.72), roughness: 0.45 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x15110e, roughness: 0.4 });
  const M = (geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  const root = new THREE.Group();
  const hips = new THREE.Group();
  hips.position.y = 1.12;
  root.add(hips);
  // pelvis and belt
  hips.add(M(G('pelvis', () => new THREE.SphereGeometry(1, 20, 14).scale(0.205, 0.15, 0.145)), pants, 0, -0.03, 0));
  const torso = new THREE.Group();
  torso.position.y = 0.03;
  hips.add(torso);
  if (o.belt !== null) {
    const belt = M(G('belt', () => new THREE.TorusGeometry(0.178, 0.022, 6, 28).rotateX(Math.PI / 2).scale(1, 1, 0.66)), new THREE.MeshStandardMaterial({ color: o.belt, roughness: 0.4 }), 0, 0.02, 0);
    torso.add(belt);
  }
  // torso: a lathe profile flattened front to back, with a chest and shoulder blades
  const torsoGeo = G('torso', () => {
    const prof = [
      [0.172, -0.03],
      [0.18, 0.08],
      [0.168, 0.2],
      [0.185, 0.34],
      [0.212, 0.48],
      [0.222, 0.58],
      [0.205, 0.66],
      [0.13, 0.71],
      [0.06, 0.73],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    return new THREE.LatheGeometry(prof, 32).scale(1, 1, 0.64);
  });
  torso.add(M(torsoGeo, shirt));
  torso.add(M(G('chest', () => new THREE.SphereGeometry(0.15, 20, 14).scale(1.25, 0.8, 0.55)), shirt, 0, 0.5, 0.05));
  if (o.collar) torso.add(M(G('collar', () => new THREE.TorusGeometry(0.068, 0.018, 6, 20).rotateX(Math.PI / 2 - 0.25)), shirt, 0, 0.71, 0.01));
  // neck and head
  torso.add(M(G('neck', () => new THREE.CylinderGeometry(0.052, 0.06, 0.14, 16)), skin, 0, 0.76, 0));
  const head = new THREE.Group();
  head.position.y = 0.8;
  torso.add(head);
  head.add(M(G('skull', () => new THREE.SphereGeometry(0.118, 28, 22).scale(0.9, 1.1, 1.02)), face, 0, 0.17, 0));
  head.add(M(G('jaw', () => new THREE.SphereGeometry(0.092, 24, 16).scale(0.86, 0.72, 0.92)), face, 0, 0.09, 0.03));
  head.add(M(G('cheeks', () => new THREE.SphereGeometry(0.06, 16, 12).scale(1.5, 0.9, 1)), face, 0, 0.12, 0.06));
  head.add(M(G('nose', () => new THREE.ConeGeometry(0.022, 0.055, 10).rotateX(Math.PI / 2 + 0.25)), face, 0, 0.14, 0.13));
  head.add(M(G('noseTip', () => new THREE.SphereGeometry(0.017, 10, 8)), face, 0, 0.122, 0.152));
  for (const sx of [-1, 1]) {
    head.add(M(G('ear', () => new THREE.SphereGeometry(0.03, 12, 10).scale(0.45, 1, 0.75)), face, sx * 0.105, 0.16, -0.005));
    head.add(M(G('eye', () => new THREE.SphereGeometry(0.016, 14, 10)), white, sx * 0.041, 0.183, 0.096));
    head.add(M(G('iris', () => new THREE.SphereGeometry(0.0085, 10, 8)), iris, sx * 0.041, 0.183, 0.11));
  }
  // brows: rotation.z tilts them; angry pulls the inner ends down
  const brows = [-1, 1].map((sx) => {
    const b = M(G('brow', () => new THREE.BoxGeometry(0.046, 0.011, 0.014)), hair, sx * 0.042, 0.212, 0.104);
    b.userData.sx = sx;
    b.rotation.z = o.mood === 'angry' ? sx * 0.35 : o.mood === 'happy' ? -sx * 0.12 : 0;
    head.add(b);
    return b;
  });
  // mouth: an arc of lips, curved up for happy and down for angry
  const mouthGeo = new THREE.TorusGeometry(0.03, 0.008, 6, 14, Math.PI * 0.8);
  mouthGeo.rotateZ(Math.PI * 0.1);
  const mouth = M(mouthGeo, lip, 0, o.mood === 'happy' ? 0.088 : 0.07, 0.112);
  if (o.mood === 'happy') mouth.rotation.z = Math.PI;
  else if (o.mood === 'neutral') mouth.scale.set(1, 0.25, 1);
  head.add(mouth);
  // hair
  if (o.hairStyle !== 'bald') {
    const cap = new THREE.SphereGeometry(0.124, 28, 16, 0, Math.PI * 2, 0, o.hairStyle === 'curly' ? 1.45 : 1.3).scale(0.95, 1.06, 1.08);
    const h = M(cap, hair, 0, 0.18, -0.012);
    if (o.hairStyle === 'side') h.rotation.z = 0.12;
    head.add(h);
    if (o.hairStyle === 'curly') {
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * Math.PI * 2;
        const c = M(G('curl', () => new THREE.SphereGeometry(0.03, 8, 6)), hair, Math.cos(a) * 0.1, 0.24 + Math.sin(i * 1.7) * 0.03, Math.sin(a) * 0.1 - 0.01);
        head.add(c);
      }
    }
  }
  if (o.glasses) {
    const frame = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.3, metalness: 0.4 });
    for (const sx of [-1, 1]) {
      const ring = M(G('lens', () => new THREE.TorusGeometry(0.03, 0.005, 6, 20)), frame, sx * 0.043, 0.182, 0.122);
      head.add(ring);
      const arm = M(G('glassArm', () => new THREE.BoxGeometry(0.004, 0.004, 0.11)), frame, sx * 0.075, 0.185, 0.07);
      head.add(arm);
    }
    head.add(M(G('bridge', () => new THREE.BoxGeometry(0.026, 0.005, 0.005)), frame, 0, 0.19, 0.125));
  }

  // arms
  const sleeveMat = o.sleeves === 'long' ? shirt : skin;
  const elbows = [];
  const arms = [-1, 1].map((sx) => {
    const sh = new THREE.Group();
    sh.position.set(sx * 0.24, 0.625, 0);
    sh.userData.sx = sx;
    sh.add(M(G('shoulder', () => new THREE.SphereGeometry(0.07, 18, 14).scale(1, 0.9, 1)), shirt, -sx * 0.008, -0.01, 0));
    sh.add(M(G('upperArm', () => new THREE.CylinderGeometry(0.06, 0.051, 0.32, 16).translate(0, -0.16, 0)), shirt, sx * 0.008, 0, 0));
    if (o.sleeves === 'short') sh.add(M(G('cuff', () => new THREE.CylinderGeometry(0.064, 0.066, 0.05, 16)), shirt, sx * 0.01, -0.2, 0));
    const el = new THREE.Group();
    el.position.set(sx * 0.015, -0.315, 0);
    sh.add(el);
    el.add(M(G('elbow', () => new THREE.SphereGeometry(0.05, 14, 10)), sleeveMat));
    el.add(M(G('forearm', () => new THREE.CylinderGeometry(0.048, 0.039, 0.29, 16).translate(0, -0.145, 0)), sleeveMat));
    el.add(M(G('hand', () => new THREE.SphereGeometry(0.05, 16, 12).scale(0.72, 1.25, 0.45)), skin, 0, -0.35, 0.005));
    el.add(M(G('thumb', () => new THREE.CapsuleGeometry(0.014, 0.045, 3, 8).rotateZ(0.5)), skin, -sx * 0.03, -0.325, 0.02));
    torso.add(sh);
    elbows.push(el);
    sh.rotation.z = sx * 0.08;
    return sh;
  });

  // legs
  const legs = [-1, 1].map((sx) => {
    const hip = new THREE.Group();
    hip.position.set(sx * 0.105, -0.02, 0);
    hips.add(hip);
    hip.add(M(G('thigh', () => new THREE.CylinderGeometry(0.1, 0.074, 0.5, 18).translate(0, -0.25, 0)), pants));
    const knee = new THREE.Group();
    knee.position.y = -0.48;
    hip.add(knee);
    knee.add(M(G('knee', () => new THREE.SphereGeometry(0.076, 14, 10)), pants));
    knee.add(M(G('shin', () => new THREE.CylinderGeometry(0.072, 0.054, 0.5, 16).translate(0, -0.25, 0)), pants));
    knee.add(M(G('calf', () => new THREE.SphereGeometry(0.068, 14, 10).scale(1, 1.9, 1)), pants, 0, -0.17, -0.012));
    knee.add(M(G('shoe', () => new THREE.CapsuleGeometry(0.052, 0.15, 4, 10).rotateX(Math.PI / 2).scale(1, 0.85, 1)), shoe, 0, -0.565, 0.045));
    return { hip, knee };
  });

  return { root, hips, torso, head, arms, elbows, legs, mats: { skin, face, shirt, pants, hair, dark }, brows, mouth, chest: new THREE.Vector3(0, 1.62, 0.15) };
}
