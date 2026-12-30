/* The winking hand in Mindset. The lines are the points of the Illustrator drawing: [point, handle in, handle out].
   Every point belongs to a part (finger, eyelid, smile…), and the parts move on soft springs.
   Loop: the lines are drawn → the hand gives a quiet wink → the lines are wiped away → a short pause. */
function winkingHand(alt, still) {
  const LINES = [
   [
    ['ring', [112.4, 151.4, 112.4, 151.4, 112.4, 151.4]],
    ['middle', [148.1, 105.4, 116.7, 134.3, 178.8, 77.2]],
    ['middle', [279.6, 22.9, 254.6, -7, 298.6, 45.6]],
    ['middle', [201.8, 117.9, 230.8, 92.7, 172.9, 143.1]],
    ['middle', [123.4, 201, 147.9, 160.5, 123.4, 201]],
    ['lidOut', [223.5, 130.6, 164.4, 129.3, 282.5, 131.9]],
    ['tip', [300.3, 241.3, 320, 208.5, 291, 256.9]],
    ['tip', [271, 235.1, 274.9, 249.8, 267, 220.4]],
    ['lid', [210.6, 173.6, 256.2, 170.2, 159.5, 177.4]],
    ['lid', [154.7, 265.3, 142.3, 234.1, 165.8, 293.1]],
    ['under', [216.2, 298.3, 190.2, 301.2, 242.2, 295.5]],
    ['thumb', [274.9, 273.5, 255.7, 261.1, 294.1, 285.9]],
    ['', [178.3, 360.8, 264.7, 338.2, 111.4, 378.3]],
    ['', [3.8, 269.3, -3.4, 388.2, 5.4, 242.9]],
    ['edge', [12.9, 203.4, 6.1, 237.8, 19.6, 168.9]],
    ['little', [98.8, 30, 57.8, 16.6, 126.8, 39.1]],
    ['little', [60.4, 206.2, 72.2, 155.4, 48.5, 257]]
   ], [
    ['little', [94.9, 101.4, 94.9, 101.4, 94.9, 101.4]],
    ['ring', [194.9, 11.7, 162.8, -30, 211, 43.1]],
    ['ring', [96.3, 193.9, 134.6, 70.5, 57.2, 319.6]]
   ], [
    ['smile', [236.5, 354.2, 236.5, 354.2, 236.5, 354.2]],
    ['smile', [254.9, 363.3, 243.3, 367.8, 266.5, 358.8]],
    ['smile', [284, 339.3, 274.4, 336.5, 293.6, 342.1]],
    ['smile', [307.7, 352.8, 300.9, 356.8, 314.5, 348.9]],
    ['smile', [320.4, 341, 313, 340.4, 327.7, 341.5]],
    ['smile', [349.8, 359.3, 337.9, 361.9, 361.6, 356.8]],
    ['smile', [373.8, 326.6, 375.2, 342.7, 372.3, 310.5]]
   ]];
  const WIDTH = 7, PUPIL = 10.2;

  /* ---------- Timing, in seconds ---------- */
  //            hand        ring finger  smile       pupil
  const DRAW = [[0, 3.9], [3.3, 4.5], [4.3, 5.2], [4.15, 4.8]], REST = 5.2;      // [start, end] of each line
  const WIPE = [[0, 2.6], [1.7, 2.7], [2.2, 3.1], [2.05, 2.6]], GONE = REST + 3; // counted from the end of the rest
  const LOOP = GONE + 3.1 + .8;

  /* ---------- The wink: a quiet one. Each part glides to its place and back, soft at both ends ---------- */
  // part: [softness of the spring, damping, [second, value], …]. The eye leads, the fingers and the smile follow a moment later
  const MOVES = {
    lid:   [13, .9, [.45, 1], [1.2, 0]],
    pupil: [15, 1, [.42, 1], [1.24, 0]],
    tilt:  [7, .85, [.4, 1], [1.35, 0]],
    fan:   [9, .8, [.5, 1], [1.28, 0]],
    smile: [8, .95, [.48, 1], [1.6, 0]],
  };
  const RAMP = .16;                                      // a new goal is reached over this time, so nothing starts with a jerk
  const goalAt = (keys, t) => keys.reduce((g, [at, v]) => { const k = Math.min(1, Math.max(0, (t - at) / RAMP)); return g + (v - g) * k * k * (3 - 2 * k); }, 0);
  const body = {}, reset = () => Object.keys(MOVES).forEach(k => { body[k] = { x: 0, v: 0 }; });
  function springs(t, dt) {
    for (let n = Math.ceil(dt / .008), h = dt / n; n--;) Object.entries(MOVES).forEach(([k, [w, z, ...keys]]) => {
      const s = body[k], goal = goalAt(keys, t);
      s.v += (w * w * (goal - s.x) - 2 * z * w * s.v) * h; s.x += s.v * h;
    });
  }

  /* ---------- How each part bends the points that belong to it ---------- */
  const mix = (a, b, k) => a + (b - a) * k;
  const turn = (cx, cy, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return (x, y) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };
  function pose() {                                        // the lines never cross: fingers only open away from each other, never towards
    const L = Math.max(0, body.lid.x), F = Math.max(0, body.fan.x), S = body.smile.x;
    const lean = turn(150, 372, -2.6 * body.tilt.x);       // the whole drawing leans a little, the mouth together with the hand
    const little = turn(14, 262, -2.4 * F), pair = turn(112, 200, -1.2 * F), tip = turn(285, 235, -7 * L), same = (x, y) => [x, y];
    return Object.fromEntries(Object.entries({
      '': same, pupil: same, little, edge: little,
      ring: pair, middle: pair,                            // these two touch in the drawing, so they move as one
      lidOut: (x, y) => [x + L, y + 13 * L],               // the index finger comes down a little as the upper eyelid
      tip: (x, y) => { [x, y] = tip(x, y); return [x + 2 * L, y + 3 * L]; },
      lid: (x, y) => [x, mix(y, 250 + (y - 250) * .78, L)],
      under: (x, y) => [x, mix(y, 250 + (y - 250) * .86, L)],                      // the thumb comes up as the lower one
      thumb: (x, y) => [x + L, y - 2 * L],
      smile: (x, y, ax = x, nx = x) => {                   // the wave bends into one smooth smiling curve; its ends stay as wide apart as they are
        const u = (ax - 236.5) / 137.3, arc = 354.2 - 24 * u + 116 * u * (1 - u), slope = (-24 + 116 * (1 - 2 * u)) / 137.3, step = (nx - ax) / 3;
        return [mix(x, ax + step, S), mix(y, arc + slope * step, S)];              // ax: the point this handle belongs to, nx: its neighbour
      },
    }).map(([k, f]) => [k, (...p) => lean(...f(...p))]));
  }
  const n1 = v => v.toFixed(2);
  function curve(line, parts) {
    const near = k => (line[k] || [, [0]])[1][0];
    const at = line.map(([part, [x, y, ix, iy, ox, oy]], k) => [parts[part](x, y), parts[part](ix, iy, x, near(k - 1)), parts[part](ox, oy, x, near(k + 1))]);
    return at.map(([a, i], k) => k ? 'C' + [...at[k - 1][2], ...i, ...a].map(n1).join(' ') : 'M' + a.map(n1).join(' ')).join('');
  }
  function pupil(parts) {                                  // the upright pupil shrinks to a dot, the dot opens into a happy arc
    const k = body.pupil.x, c = mix(234.6, 243, Math.max(0, k)), up = Math.max(0, 17.7 * (1 - 2 * k)), wide = Math.max(0, 22 * (2 * k - 1)), f = parts.pupil;
    return 'M' + f(215.8 - wide, c - up + wide * .28).map(n1).join(' ') + 'C' + [...f(215.8 - wide * .5, c - up / 3 - wide * .42), ...f(215.8 + wide * .5, c + up / 3 - wide * .42), ...f(215.8 + wide, c + up + wide * .28)].map(n1).join(' ');
  }

  /* ---------- Drawing ---------- */
  const make = (tag, props) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.entries(props).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
  const node = make('svg', { viewBox: '0 0 378 375', role: 'img', 'aria-label': alt });
  const paths = [...LINES, null].map(() => node.appendChild(make('path', { pathLength: 1 })));
  const shape = () => { const parts = pose(); LINES.forEach((l, k) => paths[k].setAttribute('d', curve(l, parts))); paths[3].setAttribute('d', pupil(parts)); };
  reset(); shape();
  const sizes = paths.map(p => p.getTotalLength());
  const flow = (t, [from, to]) => { const k = Math.min(1, Math.max(0, (t - from) / (to - from))); return (1 - Math.cos(Math.PI * k)) / 2; };
  function ink(t) {
    paths.forEach((p, k) => {
      const on = flow(t, DRAW[k]), off = flow(t - GONE, WIPE[k]), long = (on - off) * sizes[k], thick = k === 3 ? mix(PUPIL, 8, Math.min(1, Math.max(0, body.pupil.x))) : WIDTH;
      p.style.strokeWidth = thick * Math.sqrt(Math.min(1, long / (thick * 4)));    // the pen lands and lifts softly
      p.style.visibility = long > .01 ? '' : 'hidden';
      p.style.strokeDasharray = on === 1 && off === 0 ? 'none' : '1 1';
      p.style.strokeDashoffset = 1 - on - off;
    });
  }

  let time = 0, moving = false;
  function tick(dt) {
    time += dt; if (time >= LOOP) time -= LOOP;
    const t = time - REST, live = t >= 0 && time < GONE;
    if (live) { springs(t, dt); shape(); } else if (moving) { reset(); shape(); }
    moving = live; ink(time);
  }
  ink(still ? REST : 0);
  return { node, tick, seek(t) { time = 0; reset(); while (time < t - 1e-6) tick(Math.min(1 / 60, t - time)); } };
}
