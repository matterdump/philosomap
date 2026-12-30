// Turns layout.json and the measured map into places on the mirrored map.
const W = 2840, H = 4398;
const flip = x => W - x;
const num = s => (s.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);

// ---- shapes read from the map drawing
function points(d) {
  const out = [];
  let x = 0, y = 0;
  for (const [, c, a] of d.matchAll(/([MLlmZz])([^MLlmZz]*)/g)) {
    const v = num(a);
    for (let i = 0; i + 1 < v.length; i += 2) {
      if (c === 'M' || c === 'L') { x = v[i]; y = v[i + 1]; } else { x += v[i]; y += v[i + 1]; }
      out.push([x, y]);
    }
  }
  return out;
}

// left and right edge of every stream at every level, on the live (un-mirrored) map
function readStreams(svg) {
  const streams = {};
  for (const [, name, d] of svg.matchAll(/<path class="s" data-i="([^"]*)"[^>]*? d="([^"]*)"/g)) {
    const p = points(d), L = Array(H + 3).fill(NaN), R = Array(H + 3).fill(NaN);
    p.forEach(([x1, y1], i) => {
      const [x2, y2] = p[(i + 1) % p.length];
      if (y1 === y2) return;
      for (let y = Math.max(0, Math.ceil(Math.min(y1, y2))); y <= Math.min(H + 2, Math.floor(Math.max(y1, y2))); y++) {
        const x = x1 + (x2 - x1) * (y - y1) / (y2 - y1);
        L[y] = Number.isNaN(L[y]) ? x : Math.min(L[y], x);
        R[y] = Number.isNaN(R[y]) ? x : Math.max(R[y], x);
      }
    });
    streams[name] = { L, R };
  }
  return streams;
}
const level = y => Math.min(H - 8, Math.max(1, Math.round(y)));
// the edges of a stream on the mirrored map
const edges = (streams, name, y) => [flip(streams[name].R[level(y)]), flip(streams[name].L[level(y)])];

const readShades = svg => Object.fromEntries(['lumieres', 'dark'].map(n =>
  [n, points(svg.match(new RegExp(`id="sh-${n}"[^>]*? d="([^"]*)"`))[1])]));
function inside(poly, [x, y]) {
  let on = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) on = !on;
  }
  return on;
}

// The Continental Divide runs along the border of critical theory and analytic philosophy.
// It is slid across to the mirrored border, level by level, so the peaks are not flipped.
function divide(svg, streams) {
  const at = y => { const i = Math.min(4316, Math.max(3240, Math.round(y))); return (streams.analytic.L[i] + streams.crit.R[i]) / 2; };
  const slide = d => d.replace(/([ML])([-\d.]+) ([-\d.]+)/g, (m, c, x, y) => `${c}${(+x + W - 2 * at(+y)).toFixed(2)} ${y}`);
  const from = svg.indexOf('data-t="divide"'), part = svg.slice(from, svg.indexOf('id="dvp"', from));
  const band = {};
  for (const [, d] of part.matchAll(/class="m[shcl]"[^>]*? d="([^"]*)"/g))
    for (const [x, y] of points(slide(d))) {
      const k = Math.floor(y / 12) * 12, b = band[k] ??= [1e9, -1e9, k, k + 12];
      b[0] = Math.min(b[0], x); b[1] = Math.max(b[1], x);
    }
  return { slide, bands: Object.values(band) };
}

// ---- layout.json
const SECTION = { name: 'names', label: 'labels', picture: 'pictures', circle: 'circles', sign: 'signs' };
const split = key => { const i = key.indexOf(':'); return [key.slice(0, i), key.slice(i + 1)]; };
const wanted = (layout, key) => { const [k, id] = split(key); return layout[SECTION[k]]?.[id]; };
const centre = b => [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2];
const moved = (b, [dx, dy]) => [b[0] + dx, b[1] + dx, b[2] + dy, b[3] + dy];

function place(m, layout, svg) {
  const problems = [], offset = {}, spot = {};
  for (const e of m.elements) {
    const [kind] = split(e.key);
    if (!SECTION[kind]) continue;
    const c = centre(e.box);
    let to = wanted(layout, e.key);
    if (!to) { to = [flip(c[0]), c[1]]; problems.push(`${e.key} is on the live map but not in layout.json: drawn at ${to.map(Math.round)}`); }
    offset[e.key] = [to[0] - c[0], to[1] - c[1]];
    spot[e.key] = moved(e.box, offset[e.key]);
  }
  for (const [kind, section] of Object.entries(SECTION)) for (const id of Object.keys(layout[section]))
    if (!offset[`${kind}:${id}`]) problems.push(`${kind}:${id} is in layout.json but no longer on the live map`);

  // The dot and line of a moment travel with the name they belong to
  const dots = {};
  for (const [n, [x, y]] of Object.entries(m.dots)) {
    const at = layout.moments[n];
    if (Array.isArray(at)) dots[n] = at;
    else if (offset[at]) dots[n] = [x + offset[at][0], y + offset[at][1]];
    else { dots[n] = [flip(x), y]; problems.push(`moment ${n} has no place in layout.json`); }
  }
  for (const n of Object.keys(layout.moments)) if (!m.dots[n]) problems.push(`moment ${n} is no longer on the live map`);

  return { offset, spot, dots, arrows: arrows(spot, dots), bars: layout.periodBars, problems };
}

// The white arrows between streams. Their ends follow the names; the curves are drawn by hand.
function arrows(spot, dots) {
  const path = (...p) => 'M%,%C%,% %,% %,%'.replace(/%/g, () => p.shift().toFixed(1));
  const mid = b => centre(b), s = n => spot['name:' + n], out = {};
  let [x, y] = dots[9];
  out.tochina = path(x, y, x + 45, y - 62, 2400, 692, 2471, 727);
  [x, y] = dots[11];
  out.baghdad = path(x, y, x + 5, y + 18, 962, 982, 1028, 996);
  [x, y] = dots[13];
  out.returns = path(x, y, x - 82, y + 26, 771, 1219.7, 730, 1223.7);
  let a = s('Hume'), b = s('Kant'), v = mid(b)[1];
  out.clock = path(a[1] - 14, a[3] + 8, a[1] - 8, v - 55, b[0] - 90, v - 6, b[0] - 14, v);
  a = s('Brentano'); b = s('Husserl'); v = mid(b)[1];
  out.brentano = path(mid(a)[0] + 8, a[3] + 9, mid(a)[0] + 18, a[3] + 80, 1420, 2680, b[0] - 14, v - 2);
  a = s('Plethon'); b = spot['label:Renaissance']; v = mid(b)[1];
  out.plato = path(a[0] - 9, mid(a)[1] + 4, a[0] - 60, mid(a)[1] + 6, b[1] + 70, v - 8, b[1] + 14, v);
  a = s('C. I. Lewis'); b = s('Quine'); const u = mid(b)[0];
  out.lewis = path(a[1] + 10, mid(a)[1], a[1] + 240, mid(a)[1] + 20, u - 190, b[2] - 105, u - 8, b[2] - 10);
  return out;
}

// Everything on the map that a name should keep clear of, apart from other names and pictures
function obstacles(m, placed, bands) {
  const out = [];
  for (const e of m.elements) {
    if (e.key === 'turn:turn') for (const s of e.shape) out.push({ what: 'the linguistic turn arrow', box: [flip(s[1]), flip(s[0]), s[2], s[3]] });
    if (!e.key.startsWith('bar:')) continue;
    const id = split(e.key)[1], n = placed.bars[id], what = `the ${id} bar`, mid = (e.box[0] + e.box[1]) / 2;
    const rod = e.shape.filter(s => s[1] - s[0] > 150), y = rod.length ? (rod[0][2] + rod[0][3]) / 2 : centre(e.box)[1];
    const ends = e.shape.filter(s => s[1] - s[0] <= 150);
    // where the bar runs on the live map: its ends sit on the rod's own ends
    const x1 = e.rod?.[0] ?? null, x2 = e.rod?.[1] ?? null;
    out.push({ what, rod: true, box: [n.x1, n.x2, n.y - 6, n.y + 6] });
    if (x1 !== null) for (const s of ends) out.push({ what, box: moved(s, [centre([s[0], s[1], 0, 0])[0] < mid ? n.x1 - x1 : n.x2 - x2, n.y - e.rod[2]]) });
    if (e.title) out.push({ what: `the title of ${what}`, box: [n.titleX - e.title.half - 3, n.titleX + e.title.half + 3, n.titleY - e.title.up - 3, n.titleY + e.title.down + 3] });
  }
  for (const [id, d] of Object.entries(placed.arrows)) {
    const v = num(d), p = [0, 2, 4, 6].map(i => [v[i], v[i + 1]]);
    for (let i = 2; i <= 40; i++) {
      const t = i / 40, q = [0, 1].map(j => (1 - t) ** 3 * p[0][j] + 3 * (1 - t) ** 2 * t * p[1][j] + 3 * (1 - t) * t * t * p[2][j] + t ** 3 * p[3][j]);
      const r = i > 38 ? 7 : 2;
      out.push({ what: `the ${id} arrow`, box: [q[0] - r, q[0] + r, q[1] - r, q[1] + r] });
    }
  }
  for (const b of bands) out.push({ what: 'the Continental Divide', box: b });
  return out;
}

// the two ends and the height of each period bar on the live map
function readRods(svg, m) {
  for (const e of m.elements) if (e.key.startsWith('bar:')) {
    const g = svg.slice(svg.search(new RegExp(`<g class="[^"]*\\baxl\\b[^>]*data-t="${split(e.key)[1]}"`)));
    const [, x1, y, x2] = g.match(/ d="M([-\d.]+) ([-\d.]+)H([-\d.]+)"/);
    e.rod = [+x1, +x2, +y];
  }
}

module.exports = { W, H, flip, num, points, readStreams, edges, level, readShades, inside, divide, place, obstacles, readRods, split, centre, moved, SECTION };
