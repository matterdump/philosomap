// Looks for the things that go wrong when a name is moved. Returns a list of plain sentences.
const { edges, inside, flip, split, centre, moved } = require('./geometry');

const lap = (p, q) => Math.min(Math.min(p[1], q[1]) - Math.max(p[0], q[0]), Math.min(p[3], q[3]) - Math.max(p[2], q[2]));
const most = (A, B) => { let m = -9; for (const p of A) for (const q of B) m = Math.max(m, lap(p, q)); return m; };

function check({ m, placed, streams, shades, obstacles }) {
  const say = s => split(s)[1], out = [];
  const list = m.elements.filter(e => placed.offset[e.key]).map(e => ({
    ...e, now: e.shape.map(b => moved(b, placed.offset[e.key])), spot: placed.spot[e.key], kind: split(e.key)[0],
  }));

  // 1. two things on top of each other, unless they are on the live map as well
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j];
    if (lap(a.spot, b.spot) < 1 || a.kind === 'circle' || b.kind === 'circle') continue;
    const now = most(a.now, b.now);
    if (now > 1 && now > most(a.shape, b.shape) + 1) out.push(`${say(a.key)} overlaps ${say(b.key)}`);
  }
  for (const e of list) {
    // 2. a moment's line through a name or a caption
    if (e.kind === 'name' || e.kind === 'picture')
      for (const b of (e.kind === 'name' ? e.text : e.captions).map(b => moved(b, placed.offset[e.key])))
        for (const [n, [x, y]] of Object.entries(placed.dots))
          if (b[1] > x + 3 && b[2] + .5 < y && y < b[3] - .5) out.push(`the line of moment ${n} runs through ${say(e.key)}`);
    // 3. over the edge of its stream
    if (e.kind === 'name' || (e.kind === 'picture' && e.stream)) {
      const over = b => Math.max(...[b[2], b[3]].map(y => { const [l, r] = edges(streams, e.stream, y); return Math.max(l - b[0], b[1] - r); }));
      const live = b => Math.max(...[b[2], b[3]].map(y => { const [l, r] = edges(streams, e.stream, y); return Math.max(b[0] - 0 < flip(r) ? flip(r) - b[0] : 0, b[1] > flip(l) ? b[1] - flip(l) : 0); }));
      const now = Math.max(...e.now.map(over));
      if (now > 1.5 && now > Math.max(...e.shape.map(live)) + 1) out.push(`${say(e.key)} crosses the edge of its stream by ${Math.round(now)}`);
    }
    // 4. against a bar, an arrow or the mountains
    if (e.kind !== 'circle') {
      const hit = new Set(obstacles.filter(o => e.now.some(b => lap(b, o.box) > 1.5)).map(o => o.what));
      for (const h of hit) out.push(`${say(e.key)} touches ${h}`);
    }
    // 5. on the wrong side of a shaded period
    if (e.kind === 'name') for (const [id, poly] of Object.entries(shades)) {
      const was = inside(poly, centre(e.box)), [x, y] = centre(e.spot), is = inside(poly, [flip(x), y]);
      if (was !== is) out.push(`${say(e.key)} is ${is ? 'inside' : 'outside'} the ${id} shading, but ${was ? 'inside' : 'outside'} it on the live map`);
    }
  }
  return out;
}
module.exports = { check, lap, most };
