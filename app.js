/* Content lives in content.js. This file is layout logic and motion only. */
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 900px)');
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/* One square per project. A section without projects yet is a square by itself; a section with text has no squares. */
const PLAIN = { c: '#201f1e', on: '#fef3ee' };
const CHAPTERS = SECTIONS.flatMap((s, sec) => (s.projects || (s.text ? [] : [s])).map(p => ({ ...PLAIN, ...p, sec, section: s.name })));
const N = CHAPTERS.length;
const mod = i => ((Math.round(i) % N) + N) % N;
const pad2 = n => String(n).padStart(2, '0');
const dash = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const slug = ch => 'work/' + dash(ch.name);
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

const FIRST = Math.max(0, CHAPTERS.findIndex(c => c.name === SITE.first));   // the project behind the opening curtain
let view = null, sec = 0, cur = 0, opening = false;      // page, open section, last open project, is it the plain address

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
    if (item.bg) bright.set(item.video, rgb(item.bg).reduce((a, b) => a + b) / 765 > .78);
    box.append(v);
  } else box.append(glass(ch.c, seed, ...(grid || [3, 5])));
  if (item.pos) box.firstChild.style.objectPosition = item.pos;
  if (item.bg) { box.style.background = item.bg; box.firstChild.style.objectFit = 'contain'; }
  return box;
}
const isMedia = item => !!(item.image || item.video);
const seedOf = (i, k) => i * 31 + k * 7 + 11;

/* ---------- Sound: the official Spotify player, loaded only when somebody asks for music ---------- */
const music = { open: false, playing: false, held: false, api: null };
function loadMusic() {
  if (music.asked) return; music.asked = true;
  const [, , id] = SITE.music.split(':');
  $('player').replaceChildren(el('a', { href: 'https://open.spotify.com/track/' + id, target: '_blank', rel: 'noopener', className: 'mono', textContent: 'Open the music on Spotify' }), el('div'));
  window.onSpotifyIframeApiReady = api => api.createController($('player').lastChild, { uri: SITE.music, width: '100%', height: 80 }, c => {
    music.api = c; $('player').classList.add('ready');
    c.addListener('ready', () => { if (music.open && !viewer.open) c.play(); });
    c.addListener('playback_update', e => { music.playing = !e.data.isPaused; $('sound').classList.toggle('playing', music.playing); });
  });
  document.head.append(el('script', { src: 'https://open.spotify.com/embed/iframe-api/v1', async: true, onerror: () => { music.asked = false; } }));
}
$('sound').onclick = () => {
  music.open = !music.open; root.classList.toggle('music', music.open); $('player').inert = !music.open;
  $('sound').setAttribute('aria-pressed', music.open);
  if (!music.open) music.api?.pause(); else if (music.api) music.api.resume(); else loadMusic();
};
function holdMusic(film) {                               // a film with sound is on: the music waits
  if (film && music.playing) { music.held = true; music.api.pause(); }
  if (!film && music.held) { music.held = false; if (music.open) music.api.resume(); }
}
$('invert').onclick = () => $('invert').setAttribute('aria-pressed', root.classList.toggle('inv'));

/* ---------- Fixed text ---------- */
$('name').textContent = SITE.name;
document.querySelectorAll('[data-roll]').forEach(a => roll(a, a.textContent));
roll($('mail'), SITE.email).append(arrow()); $('mail').href = 'mailto:' + SITE.email;
$('plate').href = '#' + dash(SECTIONS[0].name);

/* ---------- Home: the sections on the left, all projects of the open section as squares on the right ---------- */
const shelf = $('shelf'), hovers = matchMedia('(hover: hover)').matches;
const sections = SECTIONS.map((s, k) => {
  const a = words(el('a', { href: '#' + dash(s.name) }), s.name, k * 2);
  $('sections').append(a); return a;
});
function markSection() { sections.forEach((a, k) => view !== 'about' && k === sec ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }

function squareFor(ch, i, n) {
  const { video, ...rest } = ch.hero, loop = video && hovers;   // with a mouse a loop rests on its still picture until it is pointed at
  const sq = el('span', { className: 'sq' }, media(loop ? { ...rest, image: rest.square || video.replace(/\.mp4$/, '.jpg') } : ch.hero, ch, seedOf(i, 0), [3, 3], true));
  const a = el('a', { className: 'box', href: '#' + slug(ch) }, sq);
  a.setAttribute('aria-label', ch.name); a.style.setProperty('--n', n);
  if (loop && !still) {
    let v = null, off = 0, hot = false; const from = rest.at || 0;
    const play = () => {
      clearTimeout(off); hot = true;
      if (!v) {
        v = el('video', { src: video, muted: true, loop: true, playsInline: true }); v.setAttribute('muted', ''); v.currentTime = from;
        if (rest.pos) v.style.objectPosition = rest.pos; if (rest.bg) v.style.objectFit = 'contain';
        v.addEventListener('playing', () => { if (hot) v.classList.add('on'); }); sq.firstChild.append(v);
      }
      if (!v.paused) v.classList.add('on'); v.play().catch(() => {});
    };
    const leave = () => { hot = false; if (!v) return; v.classList.remove('on'); off = setTimeout(() => { v.pause(); v.currentTime = from; }, 350); };
    a.onpointerenter = play; a.onpointerleave = leave;
    a.onfocus = () => { if (a.matches(':focus-visible')) play(); }; a.onblur = leave;
  }
  a.onclick = e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); flyTo(sq, ch, i); };
  return a;
}
/* A section of words: the winking hand from hand.js and the text under it */
let note = null;
function noteFor(s) {
  const hand = winkingHand(s.drawing, still);
  note = { hand, node: el('div', { className: 'note' }, hand.node, ...s.text.map((t, k) => words(el(k ? 'p' : 'h1'), t, k * 6))) };
  return note.node;
}
function drawNote(dt) {
  if (!note?.node.isConnected || shelf.hidden || root.classList.contains('boot')) return;
  note.node.classList.add('in'); if (!still) note.hand.tick(dt);
}
function fillShelf(calm) {
  note = null; if (SECTIONS[sec].text) return shelf.replaceChildren(noteFor(SECTIONS[sec]));
  const list = CHAPTERS.map((ch, i) => [ch, i]).filter(([ch]) => ch.sec === sec);
  shelf.replaceChildren(el('div', { className: 'boxes' + (calm ? ' calm' : '') }, ...list.map(([ch, i], n) => squareFor(ch, i, n))));
}
const boxOf = i => shelf.querySelector(`a[href="#${slug(CHAPTERS[i])}"]`);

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
  const hero = k === 0, b = el('button', { type: 'button', className: `tile ${hero ? 'hero in' : item.size === 'full' ? 'full' : ''} ${isMedia(item) ? 'photo' : ''}` });
  const grow = el('span', { className: 'grow' }, media(item, ch, seedOf(i, k), hero ? null : item.size === 'full' ? [5, 3] : [3, 4]));
  if (item.play && !item.title && !hero) grow.append(el('span', { className: 'play mono' }, item.label || 'Play film'));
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
  for (let k = 1; k < list.length;) {                    // two in a row at most; one that is left alone takes the whole width
    if (list[k].size !== 'full' && list[k + 1] && list[k + 1].size !== 'full') k += 2; else list[k++].size = 'full';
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
  const acts = el('div', { className: 'acts' + (ch.hero.buttons === 'top' ? ' up' : '') });         // on the cover: play the film, open the project on Behance
  if (ch.hero.play) acts.append(el('span', { className: 'play mono' }, ch.hero.label || 'Play film'));
  if (ch.behance) { const a = behance(ch, 'play link mono'); a.dataset.tag = 'See it on Behance'; acts.append(a); }
  tiles[0].node.after(acts);
  detail.replaceChildren(grid); scroller().scrollTop = 0; detail.scrollTop = 0;
}

let flying = false;
function flyTo(card, ch, j, dir = 1) {                   // the "next" card grows into the next cover; without a card the cover slides in from above or below
  if (flying) return;
  const go = () => { location.hash = slug(ch); };
  if (still || phone.matches) return go();
  flying = true; glide = null;
  const b = document.querySelector('.right').getBoundingClientRect(), a = card ? card.getBoundingClientRect() : { left: b.left, top: dir < 0 ? -b.height : innerHeight, width: b.width, height: b.height };
  const f = el('div', { className: 'flight' }, media(ch.hero, ch, seedOf(j, 0), null, true)), old = card?.querySelector('video'), vid = f.querySelector('video');
  if (old && vid) vid.currentTime = old.currentTime;
  const put = r => Object.assign(f.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  put(a); document.body.append(f); void f.offsetWidth; put(b); $('project').classList.add('out');
  header.style.setProperty('z-index', 1);
  setTimeout(() => {
    go();
    setTimeout(() => { const h = detail.querySelector('.hero video'); if (h && vid) h.currentTime = vid.currentTime; f.remove(); flying = false; header.style.removeProperty('z-index'); }, 120);
  }, 880);
}

function flip(dir) {                                     // previous or next project, across sections, round and round
  if (view !== 'project' || flying) return;
  const j = mod(cur + dir); flyTo(null, CHAPTERS[j], j, dir);
}
let landing = null;
function closeProject() {                                // back to the squares; the cover shrinks into its own square
  if (view !== 'project' || flying) return;
  const ch = CHAPTERS[cur];
  if (!still && !phone.matches && detail.scrollTop < detail.clientHeight * .5) {
    const r = tiles[0].node.getBoundingClientRect(), old = detail.querySelector('.hero video');
    landing = el('div', { className: 'flight' }, media(ch.hero, ch, seedOf(cur, 0), null, true));
    const v = landing.querySelector('video'); if (old && v) v.currentTime = old.currentTime;
    Object.assign(landing.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.append(landing); flying = true;
  }
  location.hash = dash(SECTIONS[ch.sec].name);
}
function land(box) {
  const f = landing, r = box?.firstChild.getBoundingClientRect(); landing = null; if (!f) return;
  void f.offsetWidth;
  if (r) Object.assign(f.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  setTimeout(() => { f.classList.add('gone'); flying = false; setTimeout(() => f.remove(), 260); }, r ? 860 : 0);
}
$('back').onclick = () => flip(-1); $('forth').onclick = () => flip(1);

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
let shelfTop = 0;
function route() {
  const h = location.hash, i = h ? CHAPTERS.findIndex(c => h === '#' + slug(c)) : FIRST, k = SECTIONS.findIndex(s => h === '#' + dash(s.name)), was = view, old = sec;
  if (was === 'home') shelfTop = (phone.matches ? $('panels') : shelf).scrollTop;
  view = h === '#about' ? 'about' : i >= 0 ? 'project' : 'home';
  if (i >= 0) { cur = i; sec = CHAPTERS[i].sec; } else if (k >= 0) sec = k; else if (h === '#work' && opening) sec = 0;
  opening = !h; root.classList.toggle('first', view === 'project' && i === FIRST);
  root.dataset.view = view; glide = null;
  $('tag').classList.remove('on'); markSection();
  document.querySelectorAll('header nav a').forEach(a => a.hash === (view === 'about' ? '#about' : '#work') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (viewer.open) closeViewer(true);
  about.hidden = view !== 'about'; shelf.hidden = view !== 'home';

  if (view === 'project') {
    const ch = CHAPTERS[i];
    root.style.setProperty('--c', ch.c);
    document.title = h ? `${ch.name} – ${SITE.name}` : `${SITE.name} – Portfolio`;
    detail.hidden = false; fillLeft(ch); fillRight(ch, i);
    [['back', -1, 'Previous'], ['forth', 1, 'Next']].forEach(([id, d, word]) => { const t = `${word}: ${CHAPTERS[mod(i + d)].name}`; $(id).setAttribute('aria-label', t); $(id).dataset.tag = t; });
    $('close').href = '#' + dash(ch.section); $('close').setAttribute('aria-label', 'All projects: ' + ch.section);
    if (was) $('project').querySelector('h1').focus({ preventScroll: true });
  } else {
    detail.hidden = true; detail.replaceChildren(); tiles = [];
    document.title = `${view === 'about' ? 'About' : SECTIONS[sec].name} – ${SITE.name}`;
    $('panels').scrollTop = 0;
    if (view === 'about') { showAbout(); if (was) about.querySelector('h1').focus({ preventScroll: true }); }
    else {
      const back = was === 'project', same = shelf.dataset.sec === String(sec);
      if (was !== 'home' || old !== sec) fillShelf(back);
      scroller().scrollTop = back && same ? shelfTop : 0; shelf.dataset.sec = sec;
      const box = back && CHAPTERS[cur].sec === sec ? boxOf(cur) : null;
      if (box) { box.scrollIntoView({ block: 'nearest' }); box.focus({ preventScroll: true }); }
      if (landing) land(box);
    }
  }
  if (landing) land(null);
  tone();
}

/* ---------- Header colour follows whatever is underneath it ---------- */
const header = document.querySelector('header');
function tone() {
  const parts = [header.querySelector('nav'), $('mail')]; let scrim = false;
  const ink = 'var(--ink)';
  if (view === 'project') {
    const under = parts.map(p => {
      const b = p.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
      return tiles.find(t => { const r = t.node.firstChild.getBoundingClientRect(); return x >= r.left - 5 && x <= r.right + 5 && y >= r.top - 5 && y <= r.bottom + 5; });
    });
    scrim = under.some(t => t && isMedia(t.item) && !bright.get(t.item.image || t.item.video));
    parts.forEach((p, k) => { const t = under[k]; p.style.color = !t ? ink : !scrim && bright.get(t.item.image || t.item.video) ? '#1a0902' : t.ch.on; });
  } else parts.forEach(p => { p.style.color = ink; });
  header.classList.toggle('scrim', !!scrim);
}

/* ---------- Scrolling ---------- */
let glide = null, goal = 0;
function scroller() { return phone.matches ? $('panels') : { home: shelf, about, project: detail }[view]; }
addEventListener('resize', tone);
/* A project that is already at its edge: one more scroll up opens the previous project, one more down the next.
   Only a new gesture counts, so the tail of a long scroll never turns the page by itself. */
const edge = { last: 0, dir: 0, sum: 0 };
const edgeAt = () => { const s = scroller(); return [s.scrollTop <= 1 ? -1 : 0, s.scrollTop >= s.scrollHeight - s.clientHeight - 2 ? 1 : 0]; };
function pastEdge(dy, now) {
  const pause = now - edge.last, dir = Math.sign(dy); edge.last = now;
  if (pause > 700 || dir !== edge.dir) edge.sum = 0;
  if (pause > 140 || (dir && dir !== edge.dir)) edge.on = glide === null && edgeAt().includes(dir);
  edge.dir = dir; if (!edge.on || flying) { edge.sum = 0; return false; }
  edge.sum += Math.abs(dy); if (edge.sum < 150) return false;
  edge.sum = 0; edge.on = false; return true;
}
let pull = null;                                         // the same with a finger on a phone
$('panels').addEventListener('touchstart', e => { pull = view === 'project' && e.touches.length === 1 ? { y: e.touches[0].clientY, at: edgeAt() } : null; }, { passive: true });
$('panels').addEventListener('touchend', e => {
  if (!pull) return; const d = pull.y - e.changedTouches[0].clientY, dir = Math.sign(d);
  if (Math.abs(d) > 110 && pull.at.includes(dir) && edgeAt().includes(dir)) flip(dir); pull = null;
}, { passive: true });
$('panels').addEventListener('touchcancel', () => { pull = null; });

$('panels').addEventListener('wheel', e => {
  if (e.ctrlKey || e.metaKey) return;
  const dy = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1);
  const past = view === 'project' && pastEdge(dy, performance.now());
  if (flying) { e.preventDefault(); return; }
  const side = e.target.closest?.('.project');
  if (phone.matches || (side && side.scrollHeight > side.clientHeight + 2)) return;
  if (past) { e.preventDefault(); return flip(Math.sign(dy)); }
  const s = scroller(); e.preventDefault();
  if (still) { s.scrollTop += dy; return; }
  if (glide === null) { glide = goal = s.scrollTop; }
  goal = clamp(goal + dy, 0, s.scrollHeight - s.clientHeight);
}, { passive: false });
$('close').onclick = e => { e.preventDefault(); closeProject(); };

addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (viewer.open) { if (e.target.tagName === 'VIDEO') return; if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); return; }
  if (e.key === 'Escape' && view === 'project') return $('close').click();
  if (view === 'project' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); return flip(e.key === 'ArrowLeft' ? -1 : 1); }
  if (!phone.matches && !e.target.closest?.('.scroll')) {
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
  const t = tiles[k]; at = k; holdMusic(!!t.item.play);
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
  clearTimeout(shutting); viewer.showModal(); frame.classList.add('first'); frame.style.opacity = 1;
  fillFrame(k); place(tiles[k].node.getBoundingClientRect());
  void frame.offsetWidth; viewer.classList.add('in'); place(target(k));
}
function turn(s) {
  const k = (at + s + tiles.length) % tiles.length;
  frame.classList.remove('first'); fillFrame(k); place(target(k));
  tiles[k].node.classList.add('in'); tiles[k].node.scrollIntoView({ block: 'center' }); glide = null;
}
let shutting = 0;
function closeViewer(now) {
  const end = () => { clearTimeout(shutting); viewer.close(); frame.querySelector('video')?.pause(); frame.replaceChildren(); };
  viewer.classList.remove('in'); holdMusic(false);
  if (now || still) return end();
  place(tiles[at].node.getBoundingClientRect()); shutting = setTimeout(end, 730);
}
viewer.oncancel = e => { e.preventDefault(); closeViewer(); };
viewer.onclick = e => { if (!e.target.closest('.steps, video[controls]')) closeViewer(); };
$('prev').onclick = () => turn(-1); $('next').onclick = () => turn(1);

/* ---------- Label that follows the cursor ---------- */
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const tag = $('tag'), c = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => {
    c.tx = e.clientX + 16; c.ty = e.clientY + 18;
    const n = e.target.closest?.('[data-tag]'), on = !!n;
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

/* ---------- Intro: a plain curtain that opens up and down ---------- */
function intro() {
  const halves = ['curtain', 'curtain low'].map(className => el('div', { className })); document.body.append(...halves);
  setTimeout(() => {
    root.classList.remove('boot'); halves.forEach(h => h.classList.add('open')); route(); $('sections').classList.add('in');
    setTimeout(() => halves.forEach(h => h.remove()), 1600);
  }, 450);
}

/* ---------- One loop for everything ---------- */
let before = performance.now();
function loop(now) {
  const dt = Math.min(.05, (now - before) / 1000), t = still ? 0 : now / 1000; before = now;
  if (!still) { light.x = lerp(light.x, light.tx + Math.sin(t * .5) * .35, 1 - Math.exp(-dt * 3)); light.y = lerp(light.y, light.ty + Math.cos(t * .4) * .35, 1 - Math.exp(-dt * 3)); }
  if (view === 'project' && !phone.matches) tone();
  seen.forEach(cv => { if (!cv.isConnected) { watch.unobserve(cv); seen.delete(cv); } else if (cv.checkVisibility?.({ visibilityProperty: true }) ?? true) paint(cv, t); });
  if (glide !== null) {
    glide += (goal - glide) * (1 - Math.exp(-dt * 9)); const s = scroller();
    if (Math.abs(goal - glide) < .4) { s.scrollTop = goal; glide = null; } else s.scrollTop = glide;
  }
  frameTasks().forEach(f => f(dt)); drawNote(dt);
  requestAnimationFrame(loop);
}

addEventListener('hashchange', route);
route();
if (still) { root.classList.remove('boot'); $('sections').classList.add('in'); } else intro();
requestAnimationFrame(loop);
