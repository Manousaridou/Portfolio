/* The glass cube on the left: pearly, distorting glass body with stained-glass flowers. One face per chapter. */
import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2, HALF = 1.55, ROUND = .1;
const GLASS = { red: '#e8432e', amber: '#f3a51c', lime: '#9ac43a', green: '#2c9a45', teal: '#27b3a0', sky: '#39a6dd', blue: '#2c6bd1', rose: '#f2a195', wine: '#c5224b' };
const FLOWERS = [['lime', 'red'], ['green', 'rose'], ['red', 'teal'], ['amber', 'sky'], ['sky', 'amber']];
const DOTS = ['lime', 'teal', 'blue', 'sky', 'amber', 'wine'];
const PEARL = [[0, '#fff4ec'], [.25, '#ffc7ae'], [.5, '#86e4dc'], [.74, '#8cc6f2'], [1, '#d2bcff']];   // white, peach, aqua, sky, lilac
const R_DOT = .2, R_EYE = .17;

/* Neighbouring sections sit on neighbouring faces */
const NORMALS = [[0, 0, 1], [1, 0, 0], [0, 1, 0], [0, 0, -1], [-1, 0, 0], [0, -1, 0]].map(v => new T.Vector3(...v));
const FACING = [[0, 0], [0, Math.PI / 2], [-Math.PI / 2, 0], [0, Math.PI], [0, -Math.PI / 2], [Math.PI / 2, 0]];
const Z = new T.Vector3(0, 0, 1), TILT = new T.Quaternion().setFromEuler(new T.Euler(.4, -.52, 0));
/* Soft uneven ripples, like hand-rolled glass */
function ripples(N, bumps, rMin, rMax, strength, seed) {
  let a = seed; const rnd = () => (a = a * 16807 % 2147483647) / 2147483647, h = new Float32Array(N * N);
  for (let b = 0; b < bumps; b++) {
    const cx = Math.floor(rnd() * N), cy = Math.floor(rnd() * N), r = rMin + rnd() * (rMax - rMin), amp = (rnd() - .5) * 2, R = Math.ceil(r * 2.5);
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) h[((cy + y) % N + N) % N * N + ((cx + x) % N + N) % N] += amp * Math.exp(-(x * x + y * y) / (r * r));
  }
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), img = g.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (h[y * N + (x + 1) % N] - h[y * N + (x - 1 + N) % N]) * strength, dy = (h[(y + 1) % N * N + x] - h[(y - 1 + N) % N * N + x]) * strength;
    const l = Math.hypot(dx, dy, 1), k = (y * N + x) * 4;
    img.data.set([(-dx / l * .5 + .5) * 255, (-dy / l * .5 + .5) * 255, (1 / l * .5 + .5) * 255, 255], k);
  }
  g.putImageData(img, 0, 0);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}

function petal(cx, cy, sx, sy) {
  const d = .24, rp = .21, R = .225, D = d * Math.SQRT2, px = cx + sx * d, py = cy + sy * d;
  const a = (rp * rp - R * R + D * D) / (2 * D), al = Math.acos(a / rp), be = Math.atan2(Math.sqrt(rp * rp - a * a), D - a), phi = Math.atan2(-sy, -sx), pts = [];
  for (let k = 0; k <= 30; k++) { const t = phi + al + (TAU - 2 * al) * k / 30; pts.push(new T.Vector2(px + rp * Math.cos(t), py + rp * Math.sin(t))); }
  for (let k = 1; k < 10; k++) { const t = phi + Math.PI + be - 2 * be * k / 10; pts.push(new T.Vector2(cx + R * Math.cos(t), cy + R * Math.sin(t))); }
  return new T.Shape(pts);
}
function dome(r, h) {
  const R = (r * r + h * h) / (2 * h), g = new T.SphereGeometry(R, 36, 10, 0, TAU, 0, Math.asin(r / R));
  return g.rotateX(Math.PI / 2).translate(0, 0, h - R);
}

function bodyGeometry() {                                 // rounded box with enough points for a smooth colour gradient
  const S = 24, E = 4, inner = HALF - ROUND, g = new T.BoxGeometry(2, 2, 2, S, S, S), P = g.attributes.position, C = [], v = new T.Vector3(), q = new T.Vector3();
  const flat = 1 - 2 * E / S, map = s => { const m = Math.abs(s); return Math.sign(s) * (m <= flat ? m / flat * inner : inner + (m - flat) / (1 - flat) * ROUND); };
  const dir = new T.Vector3(.55, .62, .35).normalize(), stops = PEARL.map(([t, c]) => [t, new T.Color(c)]);
  for (let i = 0; i < P.count; i++) {
    v.set(map(P.getX(i)), map(P.getY(i)), map(P.getZ(i))); q.copy(v).clampScalar(-inner, inner); v.sub(q).normalize();
    g.attributes.normal.setXYZ(i, v.x, v.y, v.z); q.addScaledVector(v, ROUND); P.setXYZ(i, q.x, q.y, q.z);
    const t = Math.min(1, Math.max(0, (q.dot(dir) / 2.3 + 1) / 2)), k = Math.max(1, stops.findIndex(s => t <= s[0])), [t0, c0] = stops[k - 1], [t1, c1] = stops[k];
    const c = c0.clone().lerp(c1, (t - t0) / (t1 - t0)); C.push(c.r, c.g, c.b);
  }
  return g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
}

export function createCube(canvas, faces) {                // faces: which face each slide belongs to
  /* Every slide is a quarter turn: over the edge to a new section, or in place within the same one */
  const L = faces.length, STEPS = [new T.Quaternion()], QUARTER = new T.Quaternion().setFromAxisAngle(Z, -Math.PI / 2);
  for (let k = 1; k <= L; k++) {
    const last = STEPS[k - 1], f = faces[k % L];
    const step = f === faces[k - 1] ? QUARTER.clone() : new T.Quaternion().setFromUnitVectors(NORMALS[f].clone().applyQuaternion(last), Z);
    STEPS.push(step.multiply(last));
  }
  const ROLL = 2 * Math.atan2(STEPS[L].z, STEPS[L].w);      // the whole loop leaves the cube rolled by this much
  const stepAt = k => new T.Quaternion().setFromAxisAngle(Z, ROLL * Math.floor(k / L)).multiply(STEPS[((k % L) + L) % L]);
  const poseAt = p => { const k = Math.floor(p); return TILT.clone().multiply(stepAt(k).slerp(stepAt(k + 1), p - k)); };

  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, .1, 100);
  /* The canvas is transparent, but the glass needs something to refract: a backdrop that exists only for the glass */
  const paper = new T.MeshBasicMaterial({ side: T.BackSide, depthWrite: false, toneMapped: false }), sky = new T.Mesh(new T.SphereGeometry(40, 16, 8), paper);
  sky.renderOrder = -1; sky.frustumCulled = false; sky.onBeforeRender = r => { paper.colorWrite = r.getRenderTarget() !== null; }; scene.add(sky);
  const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
  scene.add(new T.HemisphereLight(0xffffff, 0xd8dade, .6));
  [[0xffc6a8, 1.6, -7, 2, 3], [0x9fe8ff, 1.6, 7, -1, 2], [0xfff2d2, 2.2, 2.5, 4.5, 9]].forEach(([c, i, ...p]) => { const l = new T.DirectionalLight(c, i); l.position.set(...p); scene.add(l); });

  const bump = ripples(256, 140, 6, 22, .9, 7), wave = bump.clone(); bump.repeat.set(3, 3); wave.repeat.set(1, 1);
  const pearl = new T.MeshPhysicalMaterial({
    vertexColors: true, metalness: 0, roughness: .19, transmission: 1, thickness: 2, dispersion: 6, ior: 1.46,
    attenuationColor: new T.Color('#f4fbff'), attenuationDistance: 3, iridescence: 1, iridescenceIOR: 1.4, iridescenceThicknessRange: [260, 900],
    clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.5, normalMap: wave, normalScale: new T.Vector2(.55, .55),
  });
  const rim = pearl.clone(); rim.vertexColors = false; rim.normalMap = null; rim.color.set('#fff6f0'); rim.thickness = .3;

  const cube = new T.Group(), body = new T.Mesh(bodyGeometry(), pearl); scene.add(cube); cube.add(body);
  const bright = {}, flat = {}, rims = [];
  const put = (list, key, g, M) => { const n = g.index ? g.toNonIndexed() : g.clone(); (list[key] ??= []).push(n.applyMatrix4(M)); };
  const Q = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  const petals = Q.map(q => petal(0, 0, ...q)), thick = petals.map(s => new T.ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelOffset: -.05, bevelSegments: 5 })), thin = petals.map(s => new T.ShapeGeometry(s));
  const round = Object.fromEntries([R_DOT, R_EYE].map(r => [r, { dome: dome(r - .012, .1), ring: new T.TorusGeometry(r, .019, 8, 40), disc: new T.CircleGeometry(r, 32) }]));
  FACING.forEach(([rx, ry], f) => {
    const turn = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, 0, 'YXZ')), at = (x, y, z) => turn.clone().multiply(new T.Matrix4().makeTranslation(x, y, z));
    const button = (x, y, r, c) => { put(bright, c, round[r].dome, at(x, y, HALF - .012)); put(rims, 0, round[r].ring, at(x, y, HALF)); put(flat, c, round[r].disc, at(x, y, HALF - .04)); };
    for (let n = 0; n < 9; n++) {
      const x = n % 3 - 1, y = 1 - Math.floor(n / 3);
      if (n % 2 === 0) {
        const [leaf, eye] = FLOWERS[(f * 2 + n / 2) % FLOWERS.length];
        thick.forEach((g, i) => { put(bright, leaf, g, at(x, y, HALF - .02)); put(flat, leaf, thin[i], at(x, y, HALF - .04)); });
        button(x, y, R_EYE, eye);
      } else Q.forEach(([a, b]) => button(x + a * .25, y + b * .25, R_DOT, DOTS[(f + (n >> 1)) % DOTS.length]));
    }
  });
  for (const [c, list] of Object.entries(bright)) cube.add(new T.Mesh(mergeGeometries(list), new T.MeshPhysicalMaterial({
    color: new T.Color(GLASS[c]).lerp(new T.Color(0xffffff), .06), roughness: .04, transmission: .8, thickness: .22, ior: 1.52,
    attenuationColor: new T.Color(GLASS[c]), attenuationDistance: .75, normalMap: bump, normalScale: new T.Vector2(.35, .35),
    emissive: new T.Color(GLASS[c]), emissiveIntensity: .1, envMapIntensity: 1.1,
  })));
  cube.add(new T.Mesh(mergeGeometries(rims[0]), rim));
  /* Flat copies seen only from inside: these are the far flowers that the body bends and blurs */
  for (const [c, list] of Object.entries(flat)) cube.add(new T.Mesh(mergeGeometries(list), new T.MeshBasicMaterial({ color: new T.Color(GLASS[c]).lerp(new T.Color('#fbf3ea'), .4), side: T.BackSide })));

  const sc = document.createElement('canvas'); sc.width = sc.height = 256;
  const g = sc.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(70,56,40,.3)'); gr.addColorStop(.55, 'rgba(70,56,40,.09)'); gr.addColorStop(1, 'rgba(70,56,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const shadow = new T.Mesh(new T.PlaneGeometry(5.6, 4.4), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false, toneMapped: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -2.45; scene.add(shadow);

  const ray = new T.Raycaster(), qa = new T.Quaternion(), X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), v = new T.Vector3(), size = {};
  cube.quaternion.copy(poseAt(0));
  return {
    follow(p, k) { cube.quaternion.slerp(poseAt(p), k); },
    spin(dx, dy) { cube.quaternion.premultiply(qa.setFromAxisAngle(Y, dx)).premultiply(qa.setFromAxisAngle(X, dy)); },
    front() { let best = 0, top = -2; NORMALS.forEach((n, i) => { const z = v.copy(n).applyQuaternion(cube.quaternion).z; if (z > top) { top = z; best = i; } }); return best; },
    pick(x, y) {                                          // canvas coordinates from -1 to 1
      ray.setFromCamera(new T.Vector2(x, y), camera); const hit = ray.intersectObject(body)[0]; if (!hit) return -1;
      const p = body.worldToLocal(hit.point.clone()); let best = 0; NORMALS.forEach((n, i) => { if (n.dot(p) > NORMALS[best].dot(p)) best = i; }); return best;
    },
    paper(r, g, b) { paper.color.setRGB(r / 255, g / 255, b / 255, T.SRGBColorSpace); },
    /* w × h is the cube's own frame; screen { W, H, left, top } draws that frame inside a bigger canvas */
    render(w, h, d, bob, grow, screen) {
      const W = screen ? screen.W : w, H = screen ? screen.H : h;
      if (size.W !== W || size.H !== H || size.d !== d) { Object.assign(size, { W, H, d }); renderer.setPixelRatio(d); renderer.setSize(W, H, false); }
      camera.aspect = w / h; camera.position.set(0, 1.4, Math.max(11.2, 10.9 / camera.aspect)); camera.lookAt(0, -.15, 0);
      if (screen) camera.setViewOffset(w, h, -screen.left, -screen.top, W, H); else { camera.clearViewOffset(); camera.updateProjectionMatrix(); }
      cube.position.y = bob; cube.scale.setScalar(Math.max(.001, grow)); shadow.scale.setScalar(Math.max(.001, grow * (1 + bob * .35))); shadow.material.opacity = Math.max(0, .85 - bob * .9) * grow;
      renderer.render(scene, camera);
    },
  };
}
