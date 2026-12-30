#!/usr/bin/env node
// Tidies the layout after the live map has changed: finds the names and pictures that collide,
// and moves them, and whatever is in their way, as little as possible. Writes layout.json.
//   node arrange.js                 a gentle tidy
//   node arrange.js --rounds 3000   tries harder, for a big change such as larger text
//   node arrange.js --map other.html
const path = require('path');
const { ROOT, launch } = require('./lib/browser');
const { load } = require('./build');
const { check, lap } = require('./lib/check');
const { edges, inside, flip, split, centre, moved, SECTION, place, obstacles } = require('./lib/geometry');
const layoutFile = require('./lib/layout');

// a repeatable random number, so that the same input always gives the same layout
let seed = 7;
const random = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const span = list => list.reduce((s, b) => [Math.min(s[0], b[0]), Math.max(s[1], b[1]), Math.min(s[2], b[2]), Math.max(s[3], b[3])], [1e9, -1e9, 1e9, -1e9]);

function makeUnits({ m, placed, layout, streams, shades }) {
  const by = Object.fromEntries(m.elements.filter(e => placed.offset[e.key]).map(e => [e.key, e]));
  const groups = layout.keepTogether.map(g => g.filter(k => by[k])).filter(g => g.length);
  const grouped = new Set(groups.flat());
  const units = [...groups, ...Object.keys(by).filter(k => !grouped.has(k)).map(k => [k])].map(keys => {
    const parts = [], words = [], tests = [];
    for (const k of keys) {
      const e = by[k], kind = split(k)[0], o = placed.offset[k];
      if (kind !== 'circle') for (const b of e.shape) parts.push({ live: b, now: moved(b, o), edge: kind === 'name' || kind === 'picture' });
      for (const b of kind === 'name' ? e.text : e.captions) words.push(moved(b, o));
      if (kind === 'name') for (const p of Object.values(shades)) tests.push([p, inside(p, centre(e.box)), centre(placed.spot[k])]);
    }
    const u = { keys, stream: by[keys[0]].stream, kind: split(keys[0])[0], parts, words, tests, dx: 0, dy: 0, dots: [], near: [], pulls: [] };
    u.span = span(parts.map(p => p.now)); u.liveSpan = span(parts.map(p => p.live));
    u.slack = parts.reduce((s, p) => s + (p.edge ? beyond(streams, u.stream, [flip(p.live[1]), flip(p.live[0]), p.live[2], p.live[3]]) : 0), 0);
    return u;
  });
  const of = {};
  units.forEach(u => u.keys.forEach(k => { of[k] = u; }));
  for (const [n, at] of Object.entries(layout.moments)) if (!Array.isArray(at) && of[at]) of[at].dots.push(placed.dots[n]);
  const fixed = Object.entries(layout.moments).filter(([, at]) => Array.isArray(at)).map(([n]) => placed.dots[n]);
  for (const [pic, who] of Object.entries(layout.pictureOf)) {
    const a = of['picture:' + pic], b = of['name:' + who];
    if (a && b && a !== b) { a.pulls.push(b); b.pulls.push(a); }
  }
  for (const u of units) for (const v of units) if (u !== v && lap(u.span, v.span) > -130) {
    let live = -9;
    if (lap(u.liveSpan, v.liveSpan) > -9) for (const p of u.parts) for (const q of v.parts) live = Math.max(live, lap(p.live, q.live));
    const order = u.stream === v.stream && Math.abs(u.span[2] + u.span[3] - v.span[2] - v.span[3]) < 44 ? Math.sign(u.span[0] + u.span[1] - v.span[0] - v.span[1]) : 0;
    u.near.push({ v, allow: Math.max(live, 0), order });
  }
  return { units, fixed };
}
const beyond = (streams, name, b) => { const [l, r] = edges(streams, name, (b[2] + b[3]) / 2); return Number.isNaN(l) ? 4 : Math.max(0, l + 2 - b[0]) + Math.max(0, b[1] - r + 2); };

// How bad is it to put unit u here? Zero means no trouble at all.
function trouble(u, dx, dy, w) {
  let t = 0;
  const box = moved(u.span, [dx, dy]);
  for (const { v, allow, order } of u.near) {
    if (order && order * (u.span[0] + u.span[1] + 2 * dx - v.span[0] - v.span[1] - 2 * v.dx) < 0) t += 30;
    if (lap(box, moved(v.span, [v.dx, v.dy])) <= .5) continue;
    for (const p of u.parts) for (const q of v.parts) {
      const o = Math.min(Math.min(p.now[1] + dx, q.now[1] + v.dx) - Math.max(p.now[0] + dx, q.now[0] + v.dx), Math.min(p.now[3] + dy, q.now[3] + v.dy) - Math.max(p.now[2] + dy, q.now[2] + v.dy));
      if (o > .5 + allow) t += 14 + 4 * o;
    }
  }
  const through = (words, ex, ey, x, y) => { for (const b of words) if (b[1] + ex > x + 3) { const d = Math.min(y - b[2] - ey, b[3] + ey - y); if (d > 0) t += 30 + 5 * d; } };
  for (const v of w.units) if (v !== u) {
    for (const [x, y] of v.dots) through(u.words, dx, dy, x + v.dx, y + v.dy);
    for (const [x, y] of u.dots) through(v.words, v.dx, v.dy, x + dx, y + dy);
  }
  for (const [x, y] of w.fixed) through(u.words, dx, dy, x, y);
  for (const o of w.obstacles) if (lap(box, o.box) > 1) for (const p of u.parts) { const d = lap(moved(p.now, [dx, dy]), o.box); if (d > 1) t += 10 + 4 * d; }
  let out = 0;
  for (const p of u.parts) if (p.edge) out += beyond(w.streams, u.stream, moved(p.now, [dx, dy]));
  t += 3 * Math.max(0, out - u.slack);
  for (const [poly, want, [x, y]] of u.tests) if (inside(poly, [flip(x + dx), y + dy]) !== want) t += 60;
  return t;
}
function cost(u, dx, dy, w) {
  let c = .06 * Math.abs(dx) + (u.dots.length ? 3 : .8) * Math.abs(dy) + .12 * Math.max(0, Math.abs(dy) - 16) ** 2;
  for (const v of u.pulls) c += .4 * Math.max(0, Math.abs(dx - v.dx) - 6) + .7 * Math.abs(dy - v.dy);
  return c + trouble(u, dx, dy, w);
}

function solve(w, rounds) {
  const active = new Set(w.units.filter(u => trouble(u, 0, 0, w) > 0));
  if (!active.size) return;
  for (let pass = 0; pass < 3; pass++) {
    for (const u of [...active]) for (const { v } of u.near) if (lap(u.span, v.span) > -25) active.add(v);
    const list = [...active];
    for (let i = 0; i < rounds; i++) {
      const heat = 6 * .01 ** (i / rounds), reach = 60 * (1 - .92 * i / rounds);
      for (const u of list) {
        const r = random();
        let dx = u.dx, dy = u.dy;
        if (r < .6) dx += (random() - .5) * 2 * reach;
        if (r > .4) dy += (random() - .5) * .6 * reach;
        if (random() < .05) { dx = 0; dy = 0; }
        if (Math.abs(dy) > 60) continue;
        const now = cost(u, u.dx, u.dy, w), next = cost(u, dx, dy, w);
        if (next <= now || random() < Math.exp((now - next) / heat)) { u.dx = dx; u.dy = dy; }
      }
    }
    const left = w.units.filter(u => trouble(u, u.dx, u.dy, w) > 0);
    if (!left.length) break;
    left.forEach(u => active.add(u));
  }
}

async function main() {
  const arg = process.argv.slice(2), value = (n, d) => arg.includes(n) ? arg[arg.indexOf(n) + 1] : d;
  const browser = await launch();
  try {
    const all = await load(browser, path.resolve(value('--map', path.join(ROOT, '..', 'index.html'))));
    const { layout, m } = all, report = [];
    // start new arrivals at the plain mirror image of their place, and drop what has left the map
    for (const e of m.elements) {
      const [kind, id] = split(e.key), s = layout[SECTION[kind]];
      if (s && !s[id]) { const [x, y] = centre(e.box); s[id] = [flip(x), y]; report.push(`new: ${id}`); }
    }
    for (const [kind, s] of Object.entries(SECTION)) for (const id of Object.keys(layout[s]))
      if (!m.elements.some(e => e.key === `${kind}:${id}`)) { delete layout[s][id]; report.push(`gone: ${id}`); }
    const again = () => { all.placed = place(m, layout, all.svg); all.obstacles = obstacles(m, all.placed, all.mountains.bands); };
    again();
    const before = check(all).length;
    const w = { ...makeUnits(all), streams: all.streams, obstacles: all.obstacles };
    solve(w, +value('--rounds', 600));
    for (const u of w.units) if (Math.hypot(u.dx, u.dy) > .3) for (const k of u.keys) {
      const [kind, id] = split(k), p = layout[SECTION[kind]][id];
      p[0] += u.dx; p[1] += u.dy;
      report.push(`moved: ${id}, ${Math.round(Math.abs(u.dx))} ${u.dx < 0 ? 'left' : 'right'} and ${Math.round(Math.abs(u.dy))} ${u.dy < 0 ? 'up' : 'down'}`);
    }
    for (const s of Object.values(SECTION)) for (const p of Object.values(layout[s])) { p[0] = +p[0].toFixed(1); p[1] = +p[1].toFixed(1); }
    again();
    const left = [...all.placed.problems, ...check(all)];
    layoutFile.save(layout);
    console.log(report.length ? report.join('\n') : 'Nothing needed moving');
    console.log(`Problems: ${before} before, ${left.length} after${left.length ? '\n' + left.map(p => '  - ' + p).join('\n') : ''}`);
  } finally { await browser.close(); }
}
main().catch(e => { console.error(process.env.DEBUG ? e : e.message); process.exitCode = 1; });
