// Rendering pipeline, textures and the environment map.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js';
import nightHdri from './night-hdri.js';

const ASSETS = './assets/';
const loader = new THREE.TextureLoader();
const pending = [];

// A tiling texture from assets/tex. Color maps are sRGB, everything else is linear data.
export function tex(renderer, name, { srgb = false, repeat = [1, 1] } = {}) {
  let done;
  pending.push(new Promise((res) => (done = res)));
  const t = loader.load(ASSETS + 'tex/' + name, () => done(), undefined, () => done());
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// Resolves once every texture requested so far has loaded.
export const texturesReady = () => Promise.all(pending.splice(0));

// Box-projected UVs so a texture keeps its real-world scale on any box or extrusion.
export function worldUV(geo, scale = 1) {
  const p = geo.attributes.position;
  const n = geo.attributes.normal;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)),
      ay = Math.abs(n.getY(i)),
      az = Math.abs(n.getZ(i));
    let u, v;
    if (ax >= ay && ax >= az) [u, v] = [p.getZ(i), p.getY(i)];
    else if (ay >= az) [u, v] = [p.getX(i), p.getZ(i)];
    else [u, v] = [p.getX(i), p.getY(i)];
    uv[i * 2] = u * scale;
    uv[i * 2 + 1] = v * scale;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

// Night sky light from a CC0 HDRI (Poly Haven via @pmndrs/assets), plus a captured view of the
// stadium itself so metal and glossy surfaces reflect the real lights and stands.
export function createEnvironment(renderer, scene) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = { hdri: null, rt: null };
  new EXRLoader().load(nightHdri, (t) => {
    t.mapping = THREE.EquirectangularReflectionMapping;
    env.hdri = t;
    if (!scene.environment) scene.environment = pmrem.fromEquirectangular(t).texture;
  });
  const cubeRT = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType });
  const cubeCam = new THREE.CubeCamera(0.3, 400, cubeRT);
  env.capture = (at, hide = []) => {
    cubeCam.position.copy(at);
    const vis = hide.map((o) => o.visible);
    hide.forEach((o) => (o.visible = false));
    cubeCam.update(renderer, scene);
    hide.forEach((o, i) => (o.visible = vis[i]));
    const next = pmrem.fromCubemap(cubeRT.texture);
    if (env.rt) env.rt.dispose();
    env.rt = next;
    scene.environment = next.texture;
  };
  return env;
}

// A pixel that overflowed the half-float buffer (a razor-thin highlight) or went NaN would be smeared
// across the whole frame by the bloom, flashing it black. Clamp it here, before the bloom sees it.
const SanitizeShader = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      if (any(isnan(c)) || c.r != c.r || c.g != c.g || c.b != c.b) c = vec3(0.0);
      if (any(isinf(c))) c = vec3(24.0);
      gl_FragColor = vec4(clamp(c, 0.0, 24.0), 1.0);
    }`,
};

const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uVig: { value: 0.3 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes; uniform float uVig; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = (vUv - 0.5) * vec2(1.0, 0.82);
      c.rgb *= mix(1.0 - uVig, 1.0, smoothstep(0.78, 0.18, length(d)));
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb += vec3(-0.010, 0.002, 0.016) * (1.0 - l) + vec3(0.016, 0.006, -0.012) * l;
      c.rgb += (hash(floor(vUv * uRes) + fract(uTime * 7.0) * 97.0) - 0.5) * 0.022;
      gl_FragColor = c;
    }`,
};

export function createPipeline(renderer, scene, camera) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new ShaderPass(SanitizeShader));
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.32, 0.4, 1.6);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);
  return {
    composer,
    bloom,
    grade,
    setSize(w, h) {
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(w, h);
      grade.uniforms.uRes.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
    },
    render(dt = 1 / 60) {
      grade.uniforms.uTime.value += dt;
      composer.render(dt);
    },
  };
}
