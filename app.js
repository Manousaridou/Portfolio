/* Content lives in content.js. This file is layout logic and motion only. */
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 900px)');
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/* One slide per project. A section without projects yet is a slide by itself. */
const PLAIN = { c: '#201f1e', on: '#fef3ee' };
const CHAPTERS = SECTIONS.flatMap((s, face) => (s.projects || [s]).map(p => ({ ...PLAIN, ...p, face, section: s.name })));
const firstOf = face => CHAPTERS.findIndex(c => c.face === face);
const N = CHAPTERS.length;
const wrap = d => ((d % N) + N * 1.5) % N - N / 2;       // shortest way round the loop
const mod = i => ((Math.round(i) % N) + N) % N;
const pad2 = n => String(n).padStart(2, '0');
const slug = ch => 'work/' + ch.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

let view = null;

/* ---------- Text helpers ---------- */
function words(node, text, start = 0) {                  // each word slides up from behind a mask
  text.split(' ').forEach((t, i) => {
    const s = el('span', {}, t); s.style.setProperty('--i', start + i);
    node.append(i ? ' ' : '', el('span', { className: 'w' }, s));
  });
  return node;
}
function roll(node, text) {                              // letters roll over on hover
  const r = el('span', { className: 'roll' }); r.setAttribute('aria-hidden', 'true');
  [...text].forEach((c, k) => { const s = el('span', {}, c); s.dataset.c = c; s.style.setProperty('--k', k); r.append(s); });
  node.setAttribute('aria-label', text); node.replaceChildren(r);
  return node;
}
const ARROW = '<svg viewBox="0 0 12 12"><path d="M2 10 10 2M4 2h6v6"/></svg>';
const arrow = () => { const a = el('span', { className: 'arrow', innerHTML: ARROW + ARROW }); a.setAttribute('aria-hidden', 'true'); return a; };

/* ---------- Cut glass: triangles that catch a moving light ---------- */
const light = { x: -.5, y: -.6, tx: -.5, ty: -.6 };
addEventListener('pointermove', e => { light.tx = e.clientX / innerWidth * 2 - 1; light.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });

function face(x, a, b, c, col, unit, k = .36, lo = -.3, hi = .3) {
  const ux = (b[0] - a[0]) / unit, uy = (b[1] - a[1]) / unit, uz = b[2] - a[2];
  const vx = (c[0] - a[0]) / unit, vy = (c[1] - a[1]) / unit, vz = c[2] - a[2];
  let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz; const nz = ux * vy - uy * vx;
  const m = Math.hypot(nx, ny, nz) * (nz < 0 ? -1 : 1) || 1; nx /= m; ny /= m;
  const s = clamp((nx * light.x + ny * light.y) * k, lo, hi), to = s > 0 ? 255 : 0, q = Math.abs(s);
  x.fillStyle = x.strokeStyle = `rgb(${col.map(v => Math.round(lerp(v, to, q))).join()})`;
  x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.lineTo(c[0], c[1]); x.closePath(); x.fill(); x.stroke();
}
const random = seed => { let s = seed * 7919 % 2147483646 + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };

const seen = new Set();
const watch = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));

function glass(color, seed, X = 3, Y = 5) {
  const r = random(seed), pts = [], tris = [];
  for (let i = 0; i < 6; i++) r();
  for (let y = 0; y <= Y; y++) for (let x = 0; x <= X; x++) {
    const inX = x % X > 0, inY = y % Y > 0;
    pts.push({ x: (x + (inX ? r() * .7 - .35 : 0)) / X, y: (y + (inY ? r() * .7 - .35 : 0)) / Y, z: r() * 1.1, mx: inX * .012, my: inY * .012, f: r() * 6.3 });
  }
  for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) {
    const a = y * (X + 1) + x, b = a + 1, c = a + X + 1, d = c + 1;
    r() > .35 ? tris.push([a, b, c], [b, d, c]) : tris.push([a, b, d], [a, d, c]);
  }
  const cv = el('canvas'); cv.setAttribute('aria-hidden', 'true');
  const [R, G, B] = rgb(color), dark = (.299 * R + .587 * G + .114 * B) < 120;
  cv.glass = { color: [R, G, B], pts, tris, X, Y, lo: dark ? -.34 : -.17, hi: dark ? .17 : .34 };   // keeps text on the glass readable
  watch.observe(cv);
  return cv;
}
function fit(cv) {
  const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d);
  if (!w || !h) return null;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  return { x: cv.getContext('2d'), w, h, d };
}
function paint(cv, t) {
  const f = fit(cv); if (!f) return;
  const { pts, tris, color, X, Y, lo, hi } = cv.glass, unit = Math.max(f.w / X, f.h / Y);
  f.x.lineWidth = 1;
  const P = pts.map(p => [(p.x + p.mx * Math.sin(t * .5 + p.f)) * f.w, (p.y + p.my * Math.cos(t * .4 + p.f)) * f.h, p.z + .12 * Math.sin(t * .6 + p.f)]);
  tris.forEach(([a, b, c]) => face(f.x, P[a], P[b], P[c], color, unit, .4, lo, hi));
}

/* ---------- Media: picture, video, or glass while there is nothing yet ---------- */
const onScreen = new IntersectionObserver(es => es.forEach(e => { if (still) return; e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }));
const bright = new Map();                               // picture → is it light enough for dark menu text
function isBright(m) {
  const x = el('canvas', { width: 12, height: 12 }).getContext('2d'); x.drawImage(m, 0, 0, 12, 12);
  try { const d = x.getImageData(0, 0, 12, 12).data; let sum = 0; for (let i = 0; i < d.length; i += 4) sum += d[i] * .2126 + d[i + 1] * .7152 + d[i + 2] * .0722; return sum / 144 / 255 > .78; } catch { return false; }
}
function media(item, ch, seed, grid, eager) {            // loops load and play only while they are visible
  const box = el('span', { className: 'media' });
  if (item.image) {
    const m = el('img', { src: item.image, alt: item.alt || '', decoding: 'async', loading: eager ? 'eager' : 'lazy' });
    if (!bright.has(item.image)) m.addEventListener('load', () => { bright.set(item.image, isBright(m)); if (view === 'project') tone(); }, { once: true });
    box.append(m);
  }
  else if (item.video) {
    const v = el('video', { src: item.video, poster: item.video.replace(/\.mp4$/, '.jpg'), muted: true, loop: true, playsInline: true, preload: eager && !still ? 'auto' : 'none' });
    v.setAttribute('muted', ''); onScreen.observe(v);
    box.append(v);
  } else box.append(glass(ch.c, seed, ...(grid || [3, 5])));
  if (item.pos) box.firstChild.style.objectPosition = item.pos;
  if (item.bg) { box.style.background = item.bg; box.firstChild.style.objectFit = 'contain'; }
  return box;
}
const isMedia = item => !!(item.image || item.video);
const seedOf = (i, k) => i * 31 + k * 7 + 11;

/* ---------- Sound ---------- */
let ac = null, soundOn = false;
function note(i, vol) {
  if (!soundOn) return;
  const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.type = 'sine'; o.frequency.value = [220, 261.6, 293.7, 329.6, 392, 440][i % 6];
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 1.1);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 1.2);
}
$('sound').onclick = () => { soundOn = !soundOn; ac ??= new AudioContext(); ac.resume(); $('sound').setAttribute('aria-pressed', soundOn); note(3, .1); };
$('invert').onclick = () => $('invert').setAttribute('aria-pressed', root.classList.toggle('inv'));

/* ---------- Fixed text ---------- */
$('name').textContent = SITE.name;
document.querySelectorAll('[data-roll]').forEach(a => roll(a, a.textContent));
roll($('mail'), SITE.email).append(arrow()); $('mail').href = 'mailto:' + SITE.email;

/* ---------- Home: slider ---------- */
const stage = $('stage'), slider = { p: 0, to: 0, open: 1, last: 0, dir: 0, busy: false };
const slides = CHAPTERS.map((ch, i) => {
  const s = el('div', { className: 'slide' }, media(ch.hero, ch, seedOf(i, 0), null, true));
  if (isMedia(ch.hero)) { const d = el('span', { className: 'shade' }); if (ch.hero.shade) d.style.background = `rgb(7 7 7 / ${ch.hero.shade})`; s.append(d); }
  s.style.setProperty('--c', ch.c); $('slides').append(s);
  return s;
});
const cats = CHAPTERS.map(ch => { const s = el('span', {}, ch.section); $('cats').append(s); return s; });
const names = CHAPTERS.map((ch, i) => {
  const a = el('a', { href: '#' + slug(ch) }, ch.label || ch.name);
  if (ch.label) a.setAttribute('aria-label', ch.name);
  a.onclick = e => { if (mod(slider.to) !== i) { e.preventDefault(); goTo(i); } };
  a.onfocus = () => { if (a.matches(':focus-visible')) goTo(i); };
  $('names').append(a); return a;
});
const ticks = Array.from({ length: 13 }, () => { const t = el('i'); $('ticks').append(t); return t; });

function goTo(i) { slider.to += wrap(i - slider.to); slider.last = 0; if (still) { slider.p = slider.to; slider.open = 1; } }
function push(amount) {                                  // wheel, drag and arrow keys end up here
  slider.to = clamp(slider.to + amount, slider.p - 2.5, slider.p + 2.5);
  slider.dir = Math.sign(amount) || slider.dir; slider.last = performance.now(); slider.busy = true;
}
function settle() {
  const base = Math.floor(slider.to), part = slider.to - base;
  slider.to = slider.dir > 0 ? base + (part > .14) : base + (part > .86);
  slider.busy = false;
}

let shown = -1;
function layoutStage(now, dt) {
  const S = slider;
  if (S.busy && now - S.last > 140 && !drag) settle();
  if (still) { S.p = S.to; S.open = 1; }
  S.p += (S.to - S.p) * (1 - Math.exp(-dt * 7));
  const rest = !S.busy && Math.abs(S.to - S.p) < .03;
  if (rest && Math.abs(S.to - S.p) < .0005) S.p = S.to;
  S.open += ((rest ? 1 : 0) - S.open) * (1 - Math.exp(-dt * (rest ? 5 : 10)));
  if (rest && S.open > .999) S.open = 1;

  const W = stage.clientWidth, H = stage.clientHeight; if (!W) return;
  const inset = phone.matches ? 20 : 32, fw = W - 2 * inset, fh = H * .76, tw = W * .28, th = tw * .78, gap = 40, step = fh / 2 + gap + th / 2;
  slides.forEach((s, i) => {
    const d = wrap(i - S.p), far = Math.abs(d), a = Math.min(1, far), sg = Math.sign(d), o = S.open * (1 - a);
    s.hidden = far > 1.7; if (s.hidden) return;
    const w = lerp(lerp(fw, tw, a), W, o), h = lerp(lerp(fh, th, a), H, o);
    const y = sg * (a * step + Math.max(0, far - 1) * (th + gap) + S.open * a * (H - fh) / 2);
    const k = Math.max(w / W, h / H), ix = (W - w / k) / 2, iy = (H - h / k) / 2;
    s.style.zIndex = 10 - Math.round(far * 4);
    s.style.transform = `translate3d(0,${y.toFixed(2)}px,0) scale(${k.toFixed(4)})`;
    s.style.clipPath = `inset(${iy.toFixed(1)}px ${ix.toFixed(1)}px round ${(6 * (1 - o) / k).toFixed(1)}px)`;
  });

  const row = parseFloat(getComputedStyle($('cats')).fontSize) * 1.75;
  [cats, names].forEach(list => list.forEach((n, i) => {
    const d = wrap(i - S.p), far = Math.abs(d);
    n.style.visibility = view === 'home' && far < 1.4 ? 'visible' : 'hidden';
    n.style.opacity = far < .5 ? 1 : clamp(1.75 - far * .95, 0, 1);
    n.style.transform = `translateY(${(d * row).toFixed(2)}px) scale(${lerp(1, .78, Math.min(1, far)).toFixed(3)})`;
  }));
  $('idx').style.opacity = $('yr').style.opacity = $('be').style.opacity = clamp(S.open * 1.5 - .5, 0, 1).toFixed(3);
  const f = S.p * 4 - Math.floor(S.p * 4);
  ticks.forEach((t, j) => {
    const q = j - 6 - f, near = Math.max(0, 1 - Math.abs(q));
    t.style.transform = `translateY(${(q * row / 4).toFixed(2)}px) scaleX(${lerp(.42, 1, near).toFixed(3)})`;
    t.style.opacity = clamp(1.15 - Math.abs(q) * .16, 0, 1);
  });

  const i = mod(S.p);
  if (i !== shown) {
    shown = i; const ch = CHAPTERS[i];
    stage.style.setProperty('--on', ch.on);
    $('idx').textContent = pad2(i + 1); $('yr').textContent = ch.meta.Year || '';
    $('be').hidden = !ch.behance; if (ch.behance) { $('be').href = ch.behance; $('be').setAttribute('aria-label', ch.name + ' on Behance'); }
    names.forEach((n, k) => k === i ? n.setAttribute('aria-current', 'true') : n.removeAttribute('aria-current'));
    if (view === 'home') { tone(); note(i, .06); }
  }
}

$('be').append('Behance', arrow()); $('be').dataset.tag = 'See it on Behance';
let drag = null;
stage.onpointerdown = e => { if (view === 'home' && e.button === 0) drag = { y: e.clientY, x: e.clientX, moved: 0, link: e.target.closest('a') }; };
addEventListener('pointermove', e => {
  if (!drag) return;
  const dy = e.clientY - drag.y; drag.y = e.clientY; drag.moved += Math.abs(dy);
  if (drag.moved > 6) push(-dy / (stage.clientHeight * .42));
});
addEventListener('pointerup', () => {
  if (!drag) return;
  const { moved, link } = drag; drag = null;
  if (moved > 6) { slider.last = 0; return; }
  if (!link && stage.matches(':hover, :active')) openChapter(mod(slider.to));
});
addEventListener('pointercancel', () => { drag = null; slider.last = 0; });
const openChapter = i => { note(i, .12); location.hash = slug(CHAPTERS[i]); };

/* ---------- The glass cube: one face per section, turns with the slider (built in cube.js) ---------- */
const gem = { cube: null, hover: -1, front: -1, drag: null, vx: 0, vy: 0, snap: false, grow: still ? 1 : 0, on: still, fly: null, paper: '', failed: false };
import('./cube.js' + new URL(document.currentScript.src).search).then(m => { gem.cube = m.createCube($('gem'), CHAPTERS.map(c => c.face)); }).catch(e => { gem.failed = true; photo.src = 'media/cube.png'; console.warn('Glass cube is unavailable:', e); });

const photo = el('img', { alt: '' }); // a picture of the cube, the stand-in when there is no WebGL
const pixel = el('canvas', { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
function layoutGem(t, dt) {
  const cv = $('gem'), C = gem.cube, home = view !== 'about';
  if (!C) { if (gem.failed) { const f = fit(cv); if (f) { f.x.clearRect(0, 0, f.w, f.h); if (photo.complete && photo.naturalWidth) { const S = Math.min(f.w, f.h); f.x.drawImage(photo, (f.w - S) / 2, (f.h - S) / 2, S, S); } } } return; }
  let w = cv.clientWidth, h = cv.clientHeight, screen = null; if (!w || !h) return;
  const fly = gem.fly;
  if (fly !== null) {                                    // intro: from the middle of the window to the cube's own place
    const b = $('spot').getBoundingClientRect(), S = Math.min(innerWidth, innerHeight) * .84, s = { left: (innerWidth - S) / 2, top: (innerHeight - S) / 2, width: S, height: S }, e = b.width ? b : s, m = k => lerp(s[k], e[k], fly);
    screen = { W: w, H: h, left: m('left'), top: m('top') }; w = m('width'); h = m('height');
    cv.style.opacity = view === 'project' ? clamp(1 - fly * 1.8, 0, 1) : 1;
  }
  const bg = getComputedStyle(cv.parentNode).backgroundColor;
  if (bg !== gem.paper) { gem.paper = bg; pixel.fillStyle = bg; pixel.fillRect(0, 0, 1, 1); C.paper(...pixel.getImageData(0, 0, 1, 1).data); }
  if (gem.snap && Math.abs(slider.to - slider.p) < .01) gem.snap = false;
  if (!gem.drag?.moved) {
    if (home || screen) C.follow(gem.snap ? slider.to : slider.p, still ? 1 : 1 - Math.exp(-dt * (screen ? 1.7 : 9)));
    else if (!still) { C.spin(gem.vx + dt * .16, gem.vy); gem.vx *= Math.exp(-dt * 3); gem.vy *= Math.exp(-dt * 3); }
  }
  if (gem.on) gem.grow += (1 - gem.grow) * (1 - Math.exp(-dt * 3.2));
  const front = home ? CHAPTERS[mod(slider.p)].face : C.front();
  if (front !== gem.front) { gem.front = front; $('face').textContent = SECTIONS[front].name; }
  if (!screen) nameFace();
  C.render(w, h, Math.min(devicePixelRatio || 1, 2), still ? 0 : Math.sin(t * .45) * .09, gem.grow, screen);
}
function faceAt(e) {
  const b = $('gem').getBoundingClientRect();
  return gem.cube ? gem.cube.pick((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2) : -1;
}
function nameFace() {                                    // the cube also moves under a resting cursor
  const cv = $('gem'), i = gem.at && !gem.drag ? faceAt(gem.at) : -1; if (i === gem.hover) return;
  gem.hover = i; if (i < 0) delete cv.dataset.tag; else cv.dataset.tag = SECTIONS[i].name;
  if (cv.matches(':hover')) { if (i >= 0) $('tag').textContent = SECTIONS[i].name; $('tag').classList.toggle('on', i >= 0 && !phone.matches); }
}
{
  const cv = $('gem');
  const hover = e => { gem.at = { clientX: e.clientX, clientY: e.clientY }; nameFace(); };
  cv.onpointerdown = e => { if (e.button) return; gem.drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false }; gem.vx = gem.vy = 0; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => {
    const d = gem.drag; if (!d) { if (e.pointerType === 'mouse') hover(e); return; }
    if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 6 && gem.cube) { d.moved = true; nameFace(); cv.classList.add('drag'); }
    if (d.moved) { gem.vx = (e.clientX - d.x) * .0075; gem.vy = (e.clientY - d.y) * .0075; gem.cube.spin(gem.vx, gem.vy); }
    d.x = e.clientX; d.y = e.clientY;
  };
  const drop = () => { const d = gem.drag; gem.drag = null; cv.classList.remove('drag'); if (d?.moved && view === 'home') { const f = gem.cube.front(); if (f !== CHAPTERS[mod(slider.to)].face) { gem.snap = true; goTo(firstOf(f)); } } return d; };
  cv.onpointerup = e => {                                 // let go: the nearest face picks the section; a plain click opens it
    const d = drop(); if (!d || d.moved) return;
    const i = faceAt(e); if (i < 0) return;
    if (view !== 'home') return openChapter(firstOf(i));
    i === CHAPTERS[mod(slider.to)].face ? openChapter(mod(slider.to)) : goTo(firstOf(i));
  };
  cv.onpointercancel = drop;
  cv.onpointerleave = () => { gem.at = null; nameFace(); };
}

/* ---------- Project ---------- */
const detail = $('detail'), about = $('bio');
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } }), { threshold: .06 });
let tiles = [];

function behance(ch, className = 'out') {
  const a = el('a', { className, href: ch.behance, target: '_blank', rel: 'noopener' }); roll(a, 'Behance').append(arrow());
  a.setAttribute('aria-label', ch.name + ' on Behance'); return a;
}
function fillLeft(ch) {
  const box = $('project'), h = words(el('h1', { tabIndex: -1 }), ch.name), dl = el('dl');
  const add = (k, v, n) => { const row = el('div', {}, words(el('dt'), k, n * 2), v); row.style.setProperty('--n', n); dl.append(row); };
  const facts = Object.entries({ Info: ch.about, ...ch.meta });
  facts.forEach(([k, v], n) => add(k, words(el('dd'), v, n * 2 + 1), n));
  if (ch.behance) add('Project', el('dd', {}, behance(ch)), facts.length);
  box.classList.remove('in', 'out'); box.replaceChildren(h, dl); box.scrollTop = 0;
  void box.offsetWidth; box.classList.add('in');
}
function tileFor(ch, i, item, k) {
  const hero = k === 0, b = el('button', { type: 'button', className: `tile ${hero ? 'hero in' : item.size === 'full' ? 'full' : item.size === 'third' ? 'third' : ''} ${isMedia(item) ? 'photo' : ''}` });
  const grow = el('span', { className: 'grow' }, media(item, ch, seedOf(i, k), hero ? null : item.size === 'full' ? [5, 3] : [3, 4]));
  if (item.play && !item.title) grow.append(el('span', { className: 'play mono' }, item.label || 'Play film'));
  if (item.title) grow.append(el('span', { className: 'cap' }, words(el('span', { className: 'mono' + (item.play ? ' film' : '') }), item.kicker || ''), words(el('b'), item.title, 1)));
  b.append(grow); b.style.setProperty('--on', ch.on);
  if (item.ratio && !hero) b.style.aspectRatio = item.ratio;
  b.dataset.tag = item.play ? 'Play' : 'View'; b.setAttribute('aria-label', `${item.play ? 'Play' : 'View'} ${ch.name}, ${item.alt || item.title || (hero ? 'cover' : 'picture ' + k)}`);
  b.onclick = () => openViewer(k);
  if (!hero) reveal.observe(b);
  return b;
}
function fillRight(ch, i) {
  const list = [ch.hero, ...ch.tiles.map(t => ({ ...t }))];
  for (let k = 1; k < list.length;) {                    // no empty places: an incomplete row takes the whole width
    const size = list[k].size, need = { half: 2, third: 3 }[size] || 1; let n = 1;
    while (n < need && list[k + n]?.size === size) n++;
    if (n < need) for (let m = 0; m < n; m++) list[k + m].size = n === 2 ? 'half' : 'full';
    k += n;
  }
  tiles = list.map((item, k) => ({ item, ch, seed: seedOf(i, k), grid: k === 0 ? null : item.size === 'full' ? [5, 3] : [3, 4], node: tileFor(ch, i, item, k) }));
  const j = (i + 1) % N, nx = CHAPTERS[j];
  const next = el('a', { className: 'next', href: '#' + slug(nx) });
  const card = el('span', { className: 'card' }, media(nx.hero, nx, seedOf(j, 0)));
  const big = roll(el('span', { className: 'big' }), 'Next'); big.removeAttribute('aria-label');
  next.append(el('span', {}, big, card,
    el('span', { className: 'row3 mono' }, el('span', {}, `${pad2(j + 1)}/${pad2(N)}`), el('span', {}, nx.meta.Year || ''), el('span', {}, nx.section)),
    el('h2', {}, nx.name)));
  next.setAttribute('aria-label', 'Next: ' + nx.name); next.dataset.tag = 'Open';
  next.onclick = e => { e.preventDefault(); flyTo(card, nx, j); };
  const grid = el('div', { className: 'tiles' }, ...tiles.map(t => t.node), next);
  detail.replaceChildren(grid); $('chip').replaceChildren(...(ch.behance ? [behance(ch, 'mono')] : [])); scroller().scrollTop = 0; detail.scrollTop = 0;
}

let flying = false;
function flyTo(card, ch, j) {                            // the "next" card grows into the next cover
  if (flying) return;
  const go = () => { location.hash = slug(ch); };
  if (still || phone.matches) return go();
  flying = true; glide = null;
  const a = card.getBoundingClientRect(), b = document.querySelector('.right').getBoundingClientRect();
  const f = el('div', { className: 'flight' }, media(ch.hero, ch, seedOf(j, 0), null, true)), old = card.querySelector('video'), vid = f.querySelector('video');
  if (old && vid) vid.currentTime = old.currentTime;
  const put = r => Object.assign(f.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  put(a); document.body.append(f); void f.offsetWidth; put(b); $('project').classList.add('out');
  header.style.setProperty('z-index', 1);
  setTimeout(() => {
    go();
    setTimeout(() => { f.remove(); flying = false; header.style.removeProperty('z-index'); }, 120);
  }, 880);
}

/* ---------- About ---------- */
function fillAbout() {
  const pair = (label, body, line = true) => { const p = el('div', { className: 'pair' + (line ? ' line' : '') }, words(el('span', { className: 'label' }), label), body); return p; };
  const h = words(el('h1', { tabIndex: -1 }), ABOUT.title);
  const text = el('div', {}, ...ABOUT.text.map(t => words(el('p'), t)));
  const photo = el('span', { className: 'portrait' }, el('span', { className: 'grow' }, media(ABOUT.photo, CHAPTERS[4], 97, [3, 4])));
  const lists = Object.entries(ABOUT.lists).map(([k, items]) => pair(k, el('ul', { className: items[0]?.year ? 'jobs' : '' }, ...items.map((it, n) => {
    const li = el('li');
    if (it.year) li.append(words(el('span', { className: 'mono' }), it.year, n), el('span', {}, words(el('b'), it.text, n), words(el('small'), it.note || '', n + 1)), words(el('span', { className: 'mono' }), it.place || '', n + 2));
    else if (it.url) { const a = el('a', { href: it.url, target: '_blank', rel: 'noopener' }); li.append(roll(a, it.text)); a.append(arrow()); } else words(li, it, n);
    return li;
  }))));
  const mail = el('a', { href: 'mailto:' + SITE.email }); roll(mail, SITE.email).append(arrow()); mail.className = 'out';
  about.replaceChildren(el('div', { className: 'pair' }, h), pair('Info', text, false), pair('', photo, false), ...lists, pair('Let’s talk', el('div', {}, words(el('p'), ABOUT.talk || ''), el('p', {}, mail))));
}
fillAbout();
function showAbout() {
  about.scrollTop = 0;
  about.querySelectorAll('.pair, .portrait').forEach(n => { n.classList.remove('in'); void n.offsetWidth; reveal.observe(n); });
}

/* ---------- Routing ---------- */
let swap = 0;
function route() {
  const h = location.hash, i = CHAPTERS.findIndex(c => h === '#' + slug(c)), was = view;
  view = h === '#about' ? 'about' : i >= 0 ? 'project' : 'home';
  root.dataset.view = view; clearTimeout(swap); glide = null;
  gem.at = null; gem.hover = -1; delete $('gem').dataset.tag; $('tag').classList.remove('on');
  document.querySelectorAll('header nav a').forEach(a => a.hash === (view === 'about' ? '#about' : '#work') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (viewer.open) closeViewer(true);
  about.hidden = view !== 'about';
  stage.classList.toggle('off', view === 'about');

  if (view === 'project') {
    const ch = CHAPTERS[i], fromHome = was === 'home' && mod(slider.to) === i && !still;
    if (fromHome) goTo(i); else { slider.p = slider.to = i; slider.open = 1; slider.busy = false; }
    root.style.setProperty('--c', ch.c);
    document.title = `${ch.name} – ${SITE.name}`;
    detail.hidden = false; detail.classList.toggle('wait', fromHome);
    fillLeft(ch); fillRight(ch, i);
    const done = () => {
      const a = slides[i].querySelector('video'), b = detail.querySelector('.hero video');
      if (a && b) b.currentTime = a.currentTime;
      detail.classList.remove('wait'); stage.classList.add('off'); tone();
    };
    fromHome ? swap = setTimeout(done, 620) : done();
    if (was) $('project').querySelector('h1').focus({ preventScroll: true });
  } else {
    detail.hidden = true; detail.replaceChildren(); tiles = [];
    document.title = `${view === 'about' ? 'About' : 'Portfolio'} – ${SITE.name}`;
    if (view === 'about') { showAbout(); if (was) about.querySelector('h1').focus({ preventScroll: true }); }
    $('panels').scrollTop = 0;
  }
  tone();
}

/* ---------- Header colour follows whatever is underneath it ---------- */
const header = document.querySelector('header');
function tone() {
  const parts = [header.querySelector('nav'), $('mail')]; let scrim = false;
  const ink = 'var(--ink)';
  if (view === 'home' || (view === 'project' && detail.classList.contains('wait'))) {
    const ch = CHAPTERS[mod(slider.p)], m = isMedia(ch.hero); scrim = m;
    parts.forEach(p => { p.style.color = ch.on; });
  } else if (view === 'project') {
    const under = parts.map(p => {
      const b = p.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
      return tiles.find(t => { const r = t.node.firstChild.getBoundingClientRect(); return x >= r.left - 5 && x <= r.right + 5 && y >= r.top - 5 && y <= r.bottom + 5; });
    });
    scrim = under.some(t => t && isMedia(t.item) && !bright.get(t.item.image));
    parts.forEach((p, k) => { const t = under[k]; p.style.color = !t ? ink : !scrim && bright.get(t.item.image) ? '#1a0902' : t.ch.on; });
  } else parts.forEach(p => { p.style.color = ink; });
  header.classList.toggle('scrim', !!scrim);
}

/* ---------- Scrolling ---------- */
let glide = null, goal = 0;
function scroller() { return phone.matches ? $('panels') : view === 'about' ? about : detail; }
addEventListener('resize', tone);
$('panels').addEventListener('wheel', e => {
  if (e.ctrlKey || e.metaKey) return;
  const dy = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1);
  if (view === 'home') { e.preventDefault(); push(clamp(dy, -90, 90) * .002); return; }
  if (flying || detail.classList.contains('wait')) { e.preventDefault(); return; }
  const side = e.target.closest?.('.project');
  if (phone.matches || (side && side.scrollHeight > side.clientHeight + 2)) return;
  const s = scroller(); e.preventDefault();
  if (still) { s.scrollTop += dy; return; }
  if (glide === null) { glide = goal = s.scrollTop; }
  goal = clamp(goal + dy, 0, s.scrollHeight - s.clientHeight);
}, { passive: false });
function scrollHome(done) {
  const s = scroller(), from = Math.min(s.scrollTop, s.clientHeight * 2.5), t0 = performance.now(), D = clamp(from * .5, 0, 750);
  glide = null; if (still || from < 4 || document.hidden) { s.scrollTop = 0; return done(); }
  (function go(now) {
    const k = clamp((now - t0) / D, 0, 1), e = k < .5 ? 8 * k ** 4 : 1 - (-2 * k + 2) ** 4 / 2;
    s.scrollTop = from * (1 - e); k < 1 ? requestAnimationFrame(go) : done();
  })(t0);
}
$('close').onclick = e => { e.preventDefault(); if (!flying) scrollHome(() => { location.hash = 'work'; }); };

addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (viewer.open) { if (e.target.tagName === 'VIDEO') return; if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); return; }
  if (e.key === 'Escape' && view === 'project') return $('close').click();
  if (view === 'home') { const s = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); goTo(mod(slider.to + s)); } }
  else if (!phone.matches && !e.target.closest?.('.scroll')) {
    const s = scroller(), by = { ArrowDown: 90, ArrowUp: -90, PageDown: s.clientHeight * .9, PageUp: -s.clientHeight * .9 }[e.key];
    if (by) { e.preventDefault(); if (still) s.scrollTop += by; else { if (glide === null) glide = goal = s.scrollTop; goal = clamp(goal + by, 0, s.scrollHeight - s.clientHeight); } }
  }
});

/* ---------- Viewer: a tile grows to full size ---------- */
const viewer = $('viewer'), frame = $('frame'); let at = 0;
const place = r => Object.assign(frame.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
function target(k) {
  const n = tiles[k].node, m = frame.querySelector('img, video');
  const ratio = (m && (m.naturalWidth || m.videoWidth) / (m.naturalHeight || m.videoHeight)) || n.clientWidth / n.clientHeight;
  const W = innerWidth * (phone.matches ? .9 : .78), H = innerHeight - (phone.matches ? 170 : 150), w = Math.min(W, H * ratio), h = w / ratio;
  return { left: (innerWidth - w) / 2, top: (innerHeight - 70 - h) / 2, width: w, height: h };
}
function fillFrame(k) {
  const t = tiles[k]; at = k;
  frame.querySelector('video')?.pause(); frame.style.setProperty('--c', t.ch.c);
  if (t.item.play) {                                     // a film with sound instead of the short loop
    const f = el('video', { src: t.item.play, poster: t.item.video?.replace(/\.mp4$/, '.jpg') || t.item.image || '', controls: true, playsInline: true, preload: 'auto' });
    frame.replaceChildren(el('span', { className: 'media' }, f)); f.play().catch(() => {});
  } else frame.replaceChildren(media(t.item, t.ch, t.seed, t.grid, true));
  const m = frame.querySelector('img, video'), src = t.node.querySelector('video');
  if (m?.tagName === 'VIDEO' && src && !t.item.play) m.currentTime = src.currentTime;
  m?.addEventListener(m.tagName === 'IMG' ? 'load' : 'loadedmetadata', () => { if (at === k && viewer.classList.contains('in')) place(target(k)); });
  $('count').textContent = `${k + 1}/${tiles.length}`;
}
function openViewer(k) {
  note(k, .1); clearTimeout(shutting); viewer.showModal(); frame.classList.add('first'); frame.style.opacity = 1;
  fillFrame(k); place(tiles[k].node.getBoundingClientRect());
  void frame.offsetWidth; viewer.classList.add('in'); place(target(k));
}
function turn(s) {
  const k = (at + s + tiles.length) % tiles.length; note(k, .06);
  frame.classList.remove('first'); fillFrame(k); place(target(k));
  tiles[k].node.classList.add('in'); tiles[k].node.scrollIntoView({ block: 'center' }); glide = null;
}
let shutting = 0;
function closeViewer(now) {
  const end = () => { clearTimeout(shutting); viewer.close(); frame.querySelector('video')?.pause(); frame.replaceChildren(); };
  viewer.classList.remove('in');
  if (now || still) return end();
  place(tiles[at].node.getBoundingClientRect()); shutting = setTimeout(end, 730);
}
viewer.oncancel = e => { e.preventDefault(); closeViewer(); };
viewer.onclick = e => { if (!e.target.closest('.steps, video[controls]')) closeViewer(); };
$('prev').onclick = () => turn(-1); $('next').onclick = () => turn(1);

/* ---------- Label that follows the cursor ---------- */
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const tag = $('tag'), c = { x: 0, y: 0, tx: 0, ty: 0 };
  stage.dataset.tag = 'Open';
  addEventListener('pointermove', e => {
    c.tx = e.clientX + 16; c.ty = e.clientY + 18;
    const n = e.target.closest?.('[data-tag]'), on = !!n && !drag?.moved && !e.target.closest('.names a:not([aria-current])');
    if (on && !tag.classList.contains('on')) { c.x = c.tx; c.y = c.ty; }
    if (on) tag.textContent = n.dataset.tag; tag.classList.toggle('on', on);
  });
  root.addEventListener('pointerleave', () => tag.classList.remove('on'));
  frameTasks().push(dt => { const k = still ? 1 : 1 - Math.exp(-dt * 16); c.x = lerp(c.x, c.tx, k); c.y = lerp(c.y, c.ty, k); tag.style.transform = `translate3d(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px,0)`; });
}
function frameTasks() { return frameTasks.list ??= []; }

/* ---------- Film grain ---------- */
{
  const c = el('canvas', { width: 160, height: 160 }), x = c.getContext('2d'), d = x.createImageData(160, 160), r = random(3);
  for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() * 255; d.data[i + 3] = 255; }
  x.putImageData(d, 0, 0);
  const g = el('div', { className: 'grain' }); g.style.background = `url(${c.toDataURL()})`; g.setAttribute('aria-hidden', 'true'); document.body.append(g);
}

/* ---------- Intro: the cube alone on black, then the curtain opens up and down and the cube takes its place ---------- */
function intro() {
  const up = el('div', { className: 'curtain' }), low = el('div', { className: 'curtain low' }), cv = $('gem'), HOLD = 2, LEN = 1.5;
  document.body.append(up, low); cv.classList.add('fly'); gem.fly = 0;
  let first = null, t0 = null, open = false, gone = false;
  const lift = () => { if (open) return; open = true; root.classList.remove('boot'); up.classList.add('open'); low.classList.add('open'); route(); };
  const finish = () => {
    if (gone) return; gone = true; lift(); gem.on = true; gem.fly = null; cv.classList.remove('fly');
    cv.style.transition = 'none'; cv.style.opacity = ''; void cv.offsetWidth; cv.style.transition = '';
    setTimeout(() => { up.remove(); low.remove(); }, 1600);
  };
  setTimeout(finish, 11000);                             // never leave a visitor behind the curtain
  return now => {
    if (gone) return false;
    first ??= now; if (!gem.cube && !gem.failed && now - first < 5000) return true;
    if (t0 === null) { t0 = now; gem.on = true; gem.cube?.spin(-2.5, .6); }
    const t = (now - t0) / 1000 - (gem.cube ? HOLD : 0), k = clamp(t / LEN, 0, 1);
    if (t > 0) lift();
    gem.fly = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
    if (k >= 1) { finish(); return false; }
    return true;
  };
}

/* ---------- One loop for everything ---------- */
let before = performance.now(), playIntro = null;
function loop(now) {
  const dt = Math.min(.05, (now - before) / 1000), t = still ? 0 : now / 1000; before = now;
  if (!still) { light.x = lerp(light.x, light.tx + Math.sin(t * .5) * .35, 1 - Math.exp(-dt * 3)); light.y = lerp(light.y, light.ty + Math.cos(t * .4) * .35, 1 - Math.exp(-dt * 3)); }
  if (!stage.classList.contains('off')) layoutStage(now, dt);
  if (view === 'project' && !phone.matches) tone();
  if (playIntro && !playIntro(now)) playIntro = null;
  if (view !== 'project' || playIntro) layoutGem(t, dt);
  seen.forEach(cv => { if (!cv.isConnected) { watch.unobserve(cv); seen.delete(cv); } else if (cv.checkVisibility?.({ visibilityProperty: true }) ?? true) paint(cv, t); });
  if (glide !== null) {
    glide += (goal - glide) * (1 - Math.exp(-dt * 9)); const s = scroller();
    if (Math.abs(goal - glide) < .4) { s.scrollTop = goal; glide = null; } else s.scrollTop = glide;
  }
  frameTasks().forEach(f => f(dt));
  requestAnimationFrame(loop);
}

addEventListener('hashchange', route);
route();
if (still) root.classList.remove('boot'); else playIntro = intro();
requestAnimationFrame(loop);
