//   s.answer(0)  switch / push      s.answer(1)  don't switch / don't push      s.answer(2) or s.reset()  back to waiting
//   s.answer(0, true)  goes straight to how it ends (also what happens under reduced motion)
// It only draws while it is on screen, and stops for good once its element leaves the page.
// Drawn in the style of the map's pictures, with the colours and the outline in SCENE. GORE is the colour of the blood.
const trolleyScene = (() => {
  const W = 640, H = 264, PI = Math.PI;
  const { sin, cos, abs, min, max, hypot, atan2, exp } = Math;
  const clamp = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => (t = clamp(t), t * t * (3 - 2 * t));
  const BODY = 'M34 84C36 64 58 52 92 52H498C532 52 550 64 555 90C561 120 562 140 562 160C562 196 557 226 548 240C544 246 540 248 532 248H58C48 248 42 242 42 232V92H34Z';
  const WIN = [66, 134, 202, 270, 338, 406].map(x => `M${x} 104H${x + 52}V172H${x}Z`).join('') + 'M478 104H524C532 120 536 146 536 172H478Z';
  const HALO = 2 * SCENE.OL, GORE = 'r';
  let paths; const P = () => paths ||= {
    shell: new Path2D(BODY), win: new Path2D(WIN), stripe: new Path2D('M42 190H557V212H42Z'),
    roof: new Path2D('M118 30H470C480 30 486 36 488 46H100C102 36 108 30 118 30Z'),
    under: new Path2D('M96 248H196V262H96ZM394 248H494V262H394Z'), nose: new Path2D('M548 226H560L592 282H556L548 262Z'),
    heart: new Path2D('M0 7C-12 -2 -8 -10 -3 -9C-1 -9 0 -7 0 -6C1 -9 4 -10 6 -8C10 -4 6 2 0 7Z'),
    drop: new Path2D('M0 -14C7 -3 10 2 10 8A10 10 0 0 1 -10 8C-10 2 -7 -3 0 -14Z')
  };

  return function trolleyScene(kind) {
    const push = kind === 'push' || kind === 'trapdoor', trap = kind === 'trapdoor', drive = kind === 'driver', loop = kind === 'loop', cv = document.createElement('canvas'), c = cv.getContext('2d');
    cv.className = 'tscene'; cv.style.cssText = `display:block;width:100%;aspect-ratio:${W}/${H}`; cv.setAttribute('role', 'img');
    const still = matchMedia('(prefers-reduced-motion:reduce)');
    const K = push ? .3 : .34, UP = push ? 238 : 126, LOW = 228, DECK = 124;
    const FIVE = push ? [398, 453, 508, 563, 618] : loop ? [302, 347, 392, 437, 482] : [378, 432, 486, 540, 594];
    const HAIR = ['cap', 'bun', 'bald', 'pony', 'tuft'], PANIC = ['wave', 'head', 'stop', 'wave', 'head'], AFTER = ['cheeks', 'faint', 'cover', 'sick', 'kneel'];
    const SAY0 = push
      ? ['A trolley idles while five people panic on the track. Above them, on a bridge, you stand behind a very large man.', 'You push him. He falls onto the track and bursts, and the trolley stops on top of him. The five look on in horror, and so do you.', 'You leave him be. The trolley runs over all five and off the edge. You and the large man look on in horror.']
      : ['A trolley idles in front of a fork. Five people panic on the track ahead, and one on the side track. You stand at the lever.', 'You pull the lever. The trolley turns, runs over the one person and off the edge. The five look on in horror.', 'You leave the lever. The trolley runs over all five and off the edge. The one person left looks on in horror.'];
    const SAY = {
      driver: ['You are driving a trolley and the brakes have failed. Five people are on the track ahead, and one on the side track.', 'You steer onto the side track. The trolley runs over the one person. The five look on in horror.', 'You keep going straight. The trolley runs over all five. The one person left looks on in horror.'],
      loop: ['A trolley idles in front of a fork. Five people panic on the track ahead. The side track loops all the way round and joins the track again behind them, and a very large man stands on the loop. You stand at the lever.', 'You pull the lever. The trolley hits the large man, who bursts. The trolley breaks and stops there on the loop, short of the five.', 'You leave the lever. The trolley runs over all five. The large man on the loop looks on in horror.'],
      trapdoor: ['A trolley idles while five people panic on the track. On a bridge above, a very large man stands on a trapdoor, and you stand at its lever.', 'You pull the lever. The trapdoor opens, he drops onto the track, and the trolley stops on top of him. The five look on in horror.', 'You leave the lever. The trolley runs over all five. You and the large man look on in horror.']
    }[kind] || SAY0;
    const Q = SCENE.P, pen = q => { c.fillStyle = c.strokeStyle = Q[q] || q }; let halo = false, seed = 1, S, raf = 0, last = 0, seen = false, lastDraw = 0;
    const R = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a) };

    // ---- drawing. solid(f, colour) draws f twice: once wider in ink, for the outline, and once in its colour. Everything else is ink
    const line = (w, ...p) => { c.lineWidth = halo ? w + HALO : w; c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); c.stroke() };
    const limb = (w, a, b, d) => { c.lineWidth = halo ? w + HALO : w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.stroke() };
    const oval = (x, y, rx, ry = rx, a = 0) => { const h = halo ? HALO / 2 : 0; c.beginPath(); c.ellipse(x, y, max(.1, rx + h), max(.1, ry + h), a, 0, PI * 2); c.fill() };
    const solid = (f, col) => { pen('k'); halo = true; f(); halo = false; pen(col); f(); pen('k') }, shape = f => { c.beginPath(); f(); c.closePath(); c.fill(); if (halo) { c.lineWidth = HALO; c.stroke() } };
    const at = (x, y, r, sx, sy, f) => { c.save(); c.translate(x, y); if (r) c.rotate(r); c.scale(sx, sy); f(); c.restore() };

    // ---- people. A pose is a set of joints, feet at 0,0 and 84 high; each frame the body eases towards the pose it's in
    const pose = (a, t) => {
      const f = a.fat, w = f ? 21 : 7, p = a.ph, q = t * 11 + p, j = sin(t * 34 + p) * .7, d = a.dir;
      let hip = [0, -30], sh = [0, -56], hd = [0, -73], L, Rr, kl = [-6, -16], fl = [-8, 0], kr = [6, -16], fr = [8, 0], m = .5, eye = 1, rot = 0;
      const run = k => { const s = sin(q) * k, b = abs(cos(q)) * 3 * k; kl = [-7, -17 - max(0, s) * 6]; fl = [-9 - max(0, s) * 5, -max(0, s) * 13]; kr = [7, -17 - max(0, -s) * 6]; fr = [9 + max(0, -s) * 5, -max(0, -s) * 13]; for (const o of [hip, sh, hd]) o[1] -= b };
      switch (a.pose) {
        case 'wave': run(1); L = [[-17, -66], [-19 + sin(q * 1.3) * 7, -91]]; Rr = [[17, -66], [19 + cos(q * 1.3) * 7, -91]]; m = .8; break;
        case 'head': run(.8); hd[0] += sin(q * .7) * 2; L = [[-20, -66 + sin(q)], [-9, -83]]; Rr = [[20, -66 - sin(q)], [9, -83]]; m = 1; break;
        case 'stop': run(.45); sh[0] = 3; hd[0] = 4; L = [[-13, -57], [-27, -64 + sin(q) * 5]]; Rr = [[-7, -50], [-25, -52 - sin(q) * 5]]; m = .7; break;
        case 'dither': { const g = sin(t * 2.6) * 2; sh[0] = hd[0] = g; L = [[-13, -45], [-5 + g, -61 + j]]; Rr = [[13, -44], [20 + g, -36 + sin(t * 5) * 3]]; m = .35; break }
        case 'grab': sh[0] = 6; hd[0] = 9; L = [[12, -46], a.hand]; Rr = [[17, -48], a.hand]; fl = [-13, 0]; m = .3; break;
        case 'sneak': sh[0] = 3; hd[0] = 5; L = [[8, -50], [17, -55 + sin(t * 5) * 2]]; Rr = [[11, -44], [17, -47 - sin(t * 5) * 2]]; m = .3; break;
        case 'shove': hip[0] = 4; sh[0] = 15; hd[0] = 19; sh[1] = -52; hd[1] = -67; L = [[27, -53], [39, -54]]; Rr = [[27, -47], [39, -47]]; fl = [-17, 0]; kl = [-7, -14]; fr = [13, 0]; kr = [12, -17]; m = .3; break;
        case 'stand': hd[0] = sin(t * 1.4); L = [[-w - 9, -42], [-w - 3, -30]]; Rr = [[w + 9, -42], [w + 3, -30]]; m = .15; break;
        case 'fall': L = [[-w - 9, -66 + sin(q * 2) * 12], [-w - 17 + cos(q * 2) * 4, -76 + sin(q * 2) * 16]]; Rr = [[w + 9, -66 - sin(q * 2) * 12], [w + 17 - cos(q * 2) * 4, -76 - sin(q * 2) * 16]]; fl = [-12 + sin(q * 2) * 6, -2]; fr = [12 + sin(q * 2) * 6, -2]; m = 1.2; break;
        case 'gawk': hd[0] = d * 3; sh[0] = d * 2; L = [[-13, -46], [-11, -36]]; Rr = [[13, -46], [11, -36]]; m = .5; break;
        case 'cheeks': hip[1] = -28; sh[1] = -52; hd[0] = j; hd[1] = -69; kl = [-3, -15]; kr = [3, -15]; L = [[-w - 11, -46], [f ? -14 : -12.5 + j, f ? -68 : -61]]; Rr = [[w + 11, -46], [f ? 14 : 12.5 + j, f ? -68 : -61]]; m = 1.5; break;
        case 'cover': sh[0] = -d * 3; hd = [-d * 5 + j, -71]; L = [[-14 - d * 3, -57], [-d * 5 - 5 + j, -74]]; Rr = [[14 - d * 3, -57], [-d * 5 + 5 + j, -74]]; kl = [-3, -16]; kr = [3, -16]; m = .6; eye = 0; break;
        case 'kneel': hip = [0, -17]; sh = [d * 3, -42]; hd = [d * 5 + j, -58]; kl = [-7, -3]; fl = [-19, 0]; kr = [7, -3]; fr = [-6, 0]; L = [[-20 + d * 3, -54], [-12 + d * 5, -67]]; Rr = [[20 + d * 3, -54], [12 + d * 5, -67]]; m = 1.4; break;
        case 'sick': { const g = max(0, sin(t * 4 + p)); hip = [d * -4, -30]; sh = [d * 11, -46 + g * 3]; hd = [d * 23, -45 + g * 4]; L = [[d * 3, -36], [d * 4, -24]]; Rr = [[d * 12, -32], [d * 7, -21]]; m = 1; break }
        case 'faint': { const g = clamp((t - a.since - .5) / .45); rot = d * g * g * PI / 2; hd = [d * 5 * g, -73 + 2 * g]; L = [[-d * (8 + 9 * g), -48], [-d * (9 + 17 * g), -31 + g * 3]]; Rr = [[-d * (3 + 9 * g), -46], [-d * (4 + 18 * g), -28 + g * 3]]; kl = [-6 + d * 3 * g, -16]; kr = [6 + d * 3 * g, -16]; m = 1.1; eye = g < .5 ? 1 : 2; break }
      }
      return { hip, sh, hd, e1: L[0], h1: L[1], e2: Rr[0], h2: Rr[1], kl, fl, kr, fr, m, eye, rot };
    };
    const settle = (a, dt, t) => {
      const g = pose(a, t); if (!a.J || dt > 1) { a.J = g; return }
      const k = 1 - exp(-dt * 22); for (const n in g) a.J[n] = n === 'eye' ? g[n] : Array.isArray(g[n]) ? [mix(a.J[n][0], g[n][0], k), mix(a.J[n][1], g[n][1], k)] : mix(a.J[n], g[n], k);
    };
    const hair = (k, x, y, over) => {
      if (!over) { if (k === 'bun') solid(() => oval(x, y - 14, 5), 'b'); if (k === 'pony') solid(() => line(5, [x + 8, y - 6], [x + 17, y - 3], [x + 18, y + 9]), 'o'); if (k === 'tuft') for (const e of [-6, 0, 6]) line(3.2, [x + e * .7, y - 8], [x + e * 1.4, y - 17]); return }
      if (k === 'bun' || k === 'pony') { pen(k === 'bun' ? 'b' : 'o'); c.beginPath(); c.arc(x, y, 11.4, PI + .12, -.12); c.quadraticCurveTo(x, y - 9, x - 11, y - 1.4); c.fill(); pen('k') }
      if (k === 'cap') { solid(() => shape(() => c.arc(x, y - 3, 11.6, PI, 0)), 's'); line(4.2, [x - 12, y - 3.5], [x + 18, y - 3.5]) }
      if (k === 'bowler') { solid(() => shape(() => c.ellipse(x, y - 9, 10, 10, 0, PI, 0)), 'b'); line(4.4, [x - 17, y - 8.5], [x + 17, y - 8.5]) }
    };
    const person = a => {
      if (a.hide) return;
      const J = a.J, s = a.s || 1, [x, y] = J.hd, f = a.fat, sx = f ? 19 : 4;
      at(a.x, a.y - (f ? a.lift || 0 : 0), J.rot + (a.rot || 0), s * (a.sx || 1), s * (a.sy || 1), () => {
        if (a.pivot) c.translate(0, a.pivot);
        pen('k'); limb(f ? 11 : 7.6, [J.hip[0] - (f ? 10 : 2.5), J.hip[1] + (f ? 6 : 0)], J.kl, J.fl); limb(f ? 11 : 7.6, [J.hip[0] + (f ? 10 : 2.5), J.hip[1] + (f ? 6 : 0)], J.kr, J.fr);
        for (const q of [J.fl, J.fr]) line(5, [q[0] - 1, q[1] - .5], [q[0] + 4 * (q === J.fl && !a.dirFeet ? -1 : 1), q[1] - .5]);
        solid(() => { if (f) oval(mix(J.hip[0], J.sh[0], .5) + 1, mix(J.hip[1], J.sh[1], .45) + sin(S.t * 24) * (a.pose === 'stand' ? 0 : .8), 27, 25); else { line(11.5, J.hip, J.sh); if (a.skirt && a.pose !== 'kneel' && a.pose !== 'faint') shape(() => { c.moveTo(J.sh[0], J.sh[1] + 5); c.lineTo(J.hip[0] - 12, J.hip[1] + 11); c.lineTo(J.hip[0] + 12, J.hip[1] + 11) }) } }, a.col);
        if (f) { line(2.4, [2, -58], [2, -26]) }
        limb(f ? 9 : 6.4, [J.sh[0] - sx, J.sh[1] + 2], J.e1, J.h1); limb(f ? 9 : 6.4, [J.sh[0] + sx, J.sh[1] + 2], J.e2, J.h2);
        hair(a.hair, x, y); solid(() => oval(x, y, f ? 12 : 11), 'y'); hair(a.hair, x, y, 1);
        // hands over the face, or on it, go in front of the head
        if (/cheeks|cover|head|kneel/.test(a.pose)) { const q = f ? 8 : 5.6; line(q, J.e1, J.h1); line(q, J.e2, J.h2) }
      });
    };

    // ---- the trolley
    // The ground is seen at an angle from above: going away from you squashes to half. The side track bends towards you
    // along that ground, so the trolley turns to face along it, shortens, and shows its front. It never leans
    const FLAT = .5, GA = 13, sideY = x => mix(UP, LOW, ease((x - 192) / 284));
    const road = side => { const p = [{ x: -400, y: UP, s: -400 }]; for (let x = 200; x <= W + 400; x += 3) { const y = side ? sideY(x) : UP, q = p.at(-1); p.push({ x, y, s: q.s + hypot(x - q.x, (y - q.y) / FLAT) }) } return p };
    const ROAD = [road(0), road(1)];
    const on = (p, s) => { let a = 0, b = p.length - 1; while (b - a > 1) { const m = a + b >> 1; p[m].s <= s ? a = m : b = m } const u = (s - p[a].s) / (p[b].s - p[a].s); return [mix(p[a].x, p[b].x, u), mix(p[a].y, p[b].y, u)] };
    // a point g to the near side of the track, at x
    const beside = (x, g, y = sideY) => { const m = (y(x + 1) - y(x - 1)) / 2 / FLAT, n = hypot(1, m); return [x - m / n * g, y(x) + g / n * FLAT] };
    // where the trolley's near side is: its back and front wheels, and which way it faces
    const place = T => {
      const p = ROAD[S.branch ? 1 : 0], A = on(p, T.x + 146 * K), B = on(p, T.x + 444 * K), dx = B[0] - A[0], dz = (B[1] - A[1]) / FLAT, n = hypot(dx, dz) || 1, cx = dx / n, cz = dz / n;
      return { ax: A[0] - cz * GA, ay: A[1] + cx * GA * FLAT, ux: cx * K, uy: cz * K * FLAT, cx, cz };
    };
    const noseX = T => { const p = place(T); return p.ax + p.ux * 420 };
    const trolley = T => {
      if (T.x > W + 160) return;
      const o = place(T), sh = T.shake || 0, p = P();
      // how far back the far side is, and which way is forwards
      const off = [46 * o.cz, -46 * o.cx * FLAT], fwd = 16, P2 = (lx, ly) => [o.ux * (lx - 146), o.uy * (lx - 146) + K * (ly - 297)];
      const add = (p, k = 0, n = 0) => [p[0] + off[0] * k + o.ux * n, p[1] + off[1] * k + o.uy * n];
      const frame = f => { c.save(); c.translate(o.ax + sin(S.t * 61) * sh * .5, o.ay + sin(S.t * 47) * sh); c.rotate(T.tilt || 0); f(); c.restore() };
      const nose = () => { const a = P2(548, 64), b = P2(548, 244); c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...add(a, .5, fwd * .7), ...add(a, 1)); c.bezierCurveTo(...add(a, 1, fwd * 1.3), ...add(b, 1, fwd * 1.3), ...add(b, 1)); c.quadraticCurveTo(...add(b, .5, fwd * .7), ...b); c.bezierCurveTo(...add(b, 0, fwd * 1.2), ...add(a, 0, fwd * 1.2), ...a); c.closePath() };
      // its top, going back from the near side
      frame(() => { const face = (a, b) => { c.beginPath(); for (const q of [a, b, add(b, 1), add(a, 1)]) c.lineTo(...q); c.closePath(); c.fill(); if (halo) { c.lineWidth = HALO; c.stroke() } };
        if (o.cz > .1) { pen('k'); c.lineWidth = HALO; nose(); c.stroke() }
        solid(() => face(P2(44, 64), P2(548, 64)), 'o'); solid(() => face(P2(106, 34), P2(482, 34)), 'w') });
      c.save(); c.translate(o.ax + sin(S.t * 61) * sh * .5, o.ay + sin(S.t * 47) * sh); c.rotate(T.tilt || 0); c.transform(o.ux, o.uy, 0, K, 0, 0); c.translate(-146, -297);
      // the pole and its spark
      pen('k'); line(10, [318, 34], [132, -34]); oval(128, -36, 11);
      if (T.spin && sin(S.t * 23) > .1) for (let i = 0; i < 4; i++) { const a = R(-2.9, -.3); line(7, [128 + cos(a) * 20, -36 + sin(a) * 20], [128 + cos(a) * R(28, 46), -36 + sin(a) * R(28, 46)]) }
      // the outline goes round all of it first, and then come the colours. In here a line is about a third as wide as it says
      const edge = HALO / K; c.lineWidth = edge; for (const q of [p.roof, p.shell, p.nose, p.under]) { c.fill(q); c.stroke(q) }
      const big = (f, col) => { pen('k'); c.lineWidth = edge * .8; f(1); pen(col); f(0); pen('k') };
      pen('w'); c.fill(p.roof); pen('r'); c.fill(p.shell); pen('w'); c.fill(p.stripe); pen('k'); line(6, [44, 190], [555, 190]); line(6, [44, 212], [553, 212]);
      if (o.cz < .3) { pen('a'); c.fill(p.nose); pen('k') }
      c.lineWidth = 15; c.stroke(p.win); pen('s'); c.fill(p.win); pen('k');
      // passengers, who've noticed, and a driver
      const j = i => sin(S.t * (T.scared ? 26 : 9) + i * 2) * (T.scared ? 5 : 2), rider = (x, y, col) => { pen('k'); c.beginPath(); c.roundRect(x - 23, y + 14, 46, 18, 8); c.fill(); pen(col); c.beginPath(); c.roundRect(x - 15, y + 21, 30, 11, 5); c.fill(); pen('k'); oval(x, y, 18); pen('y'); oval(x, y, 11.5); pen('k') };
      for (const [i, x] of [92, 228, 364].entries()) { rider(x + j(i), 140 + j(i + 1), ['g', 'v', 'o'][i]); if (T.scared) { line(8, [x - 19, 170], [x - 22, 122 + j(i)]); line(8, [x + 19, 170], [x + 22, 122 - j(i)]) } }
      if (o.cz <= .1) { rider(500, 138, 'v'); c.fillRect(480, 118, 42, 8) }
      line(6, [300, 215], [300, 246]); line(6, [330, 215], [330, 246]);
      if (T.mess.length) { const mess = e => { for (const m of T.mess) { c.beginPath(); c.ellipse(m[0], m[1], m[2] + e, m[2] + e, 0, 0, PI * 2); c.fill(); if (m[3]) { c.lineWidth = m[2] * .7 + 2 * e; c.beginPath(); c.moveTo(m[0], m[1]); c.lineTo(m[0], min(242, m[1] + m[3])); c.stroke() } } }; pen('k'); mess(6); pen(GORE); mess(0); pen('k') }
      if (o.cz <= .1) big(z => { c.beginPath(); c.arc(553, 212, z ? 19 : 11, 0, PI * 2); c.fill() }, 'y');
      for (const wx of [114, 178, 412, 476]) { pen('k'); oval(wx, 274, 29); pen('a'); oval(wx, 274, 20); pen('k'); for (let i = 0; i < 4; i++) { const a = T.turn + i * PI / 2; line(6, [wx, 274], [wx + cos(a) * 17, 274 + sin(a) * 17]) } }
      // what it's carrying away with it
      if (T.drape) { const n = min(1, T.drape), gut = w => { c.lineWidth = w; c.beginPath(); c.moveTo(566, 200); for (let i = 1; i <= 14; i++) c.lineTo(566 - i * 12 * n + sin(i * 1.4 - S.t * 16) * 16, 204 + i * 3.4 + cos(i * 1.4 - S.t * 16) * 15); c.stroke() }; pen('k'); gut(33); pen('p'); gut(15); pen('k') }
      c.restore();
      // the front face: one edge is the side's own end, one is the end of the roof
      if (o.cz > .1) frame(() => { const at3 = (u, h) => add(P2(548, h), u, fwd * .8 * (.45 + 2.2 * u * (1 - u)));
        pen('r'); nose(); c.fill(); pen('k'); c.lineWidth = 2; c.beginPath(); c.moveTo(...P2(548, 70)); c.bezierCurveTo(...add(P2(548, 90), 0, fwd), ...add(P2(548, 220), 0, fwd), ...P2(548, 240)); c.stroke();
        // the windscreen, and the driver behind it
        const glass = () => { c.beginPath(); c.moveTo(...at3(.2, 94)); c.quadraticCurveTo(...at3(.56, 84), ...at3(.9, 94)); c.lineTo(...at3(.9, 184)); c.quadraticCurveTo(...at3(.56, 192), ...at3(.2, 184)); c.closePath() };
        glass(); c.lineWidth = 4.4; c.stroke(); pen('s'); c.fill(); { const [x, y] = at3(.56, 222); pen('k'); oval(x, y, 4.6); pen('y'); oval(x, y, 2.6); pen('k') }
        c.save(); glass(); c.clip();
        const [hx, hy] = at3(.54, 128), r = max(3.5, 8 * o.cz + 1.6);
        pen('v'); c.beginPath(); c.moveTo(...at3(.2, 196)); c.quadraticCurveTo(hx - r * 1.6, hy + r, hx, hy + r + 1); c.quadraticCurveTo(hx + r * 1.6, hy + r, ...at3(.95, 196)); c.closePath(); c.fill(); pen('k'); c.lineWidth = 2; c.stroke();
        oval(hx, hy, r + 1); pen('y'); oval(hx, hy, r - 1); pen('k'); line(2.8, [hx - r, hy - r * .6], [hx + r * 1.4, hy - r * .6]); c.restore() });
      // it strains at the brakes, or it's off
      if (T.spin && !T.v) { pen('k'); for (let i = 0; i < 3; i++) { const q = (S.t * 2.4 + i / 3) % 1; c.globalAlpha = 1 - q; line(3, [T.x + 10 - q * 16, UP - [70, 48, 26][i]], [T.x - 4 - q * 20, UP - [70, 48, 26][i]]) } c.globalAlpha = 1 }
    };

    // ---- gore
    const puddle = (x, y, r) => { const n = S.pud.find(q => abs(q.y - y) < 4 && abs(q.x - x) < q.to * .6); if (n) n.to = min(34, n.to + r * .22); else if (S.pud.length < 90) S.pud.push({ x, y, r: 0, to: r, k: R(.16, .24), drip: R() < .5 ? R(4, 15) : 0, o: R(-.5, .5) }) };
    const part = (k, x, y, o = {}) => S.bits.push({ k, x, y, vx: R(-90, 250), vy: R(-430, -170), r: R(6), vr: R(-14, 14), g: o.g ?? 6, s: 1, fl: S.floor, ...o });
    const burst = (a, big = 1) => {
      const x = a.x, y = a.y - 26, fl = a.y, n = big > 1 ? 74 : 26; S.floor = fl;
      for (let i = 0; i < n; i++) part('drop', x + R(-8, 8) * big, y + R(-24, 20), { vx: R(-170, 330) * (big > 1 ? 1.25 : 1), vy: R(-470, -40), s: R(1.4, big > 1 ? 6 : 4.6), g: 0 });
      part('head', x, y - 40, { hair: a.hair, vy: R(-420, -300), vx: R(20, 220), g: 9, s: big > 1 ? 1.12 : 1 });
      part('arm', x, y - 20); part('arm', x, y - 20, { vx: R(-190, -40) }); part('leg', x, y); part('leg', x, y, { vx: R(-160, 0) });
      part('guts', x, y - 8, { g: 5 }); part('heart', x, y - 18, { vx: R(-60, 120), vy: R(-500, -380) }); part('bone', x, y); part('eye', x, y - 40, { g: 3, vx: R(60, 280) }); part('ribs', x, y, { vx: R(-70, 90) });
      if (big > 1) { for (const k of ['guts', 'guts', 'guts', 'bone', 'bone', 'lump', 'lump', 'lump', 'lump', 'ribs', 'eye']) part(k, x + R(-15, 15), y - R(20), { vx: R(-150, 330) }); }
      else if (R() < .5) part('lump', x, y);
      puddle(x, fl + 7, big > 1 ? 34 : 21); for (let i = 0; i < 3 * big; i++) puddle(x + R(-34, 44) * big, fl + R(4, 10), R(4, 11));
      S.spurt.push({ x, y: fl - 3, t: 0, big, seed: R(9) });
      S.jolt = big > 1 ? 9 : 5; S.slow = big > 1 ? .3 : .11;
    };
    const flat = a => { // what's left on the rail
      const w = a.fat ? 34 : 22, tw = sin(S.t * 19 + a.ph) * max(0, sin(S.t * 1.7 + a.ph)) * 3;
      solid(() => { oval(a.x, a.y - 3, w, a.fat ? 8 : 4.6); oval(a.x - w * .5, a.y - 5, w * .3, a.fat ? 9 : 5); limb(5.4, [a.x + w * .6, a.y - 4], [a.x + w * .85, a.y - 14 + tw * .4], [a.x + w * .85 + 5 + tw, a.y - 23 + tw]) }, GORE);
      line(1.8, [a.x - w * .3, a.y - 3], [a.x + w * .3, a.y - 2]);
    };
    const bit = b => at(b.x, b.y, b.r, b.s, b.s, () => {
      if (b.k === 'drop') return;
      const col = { head: 'y', bone: 'w', ribs: 'w', eye: 'w', guts: 'p' }[b.k] || GORE, limbs = b.k === 'arm' || b.k === 'leg'; pen('k');
      if (b.k === 'head') { line(3, [-4, 10], [-5, 16]); line(3, [2, 11], [2, 18]) }
      (limbs ? f => f() : solid)(() => {
        if (b.k === 'head') oval(0, 0, 11);
        if (b.k === 'arm') { limb(6.4, [-11, 0], [0, -3], [10, 3]); for (const e of [-3, 0, 3]) line(2, [10, 3], [16, 3 + e]) }
        if (b.k === 'leg') { limb(8, [-13, 0], [0, -4], [11, 2]); line(6, [11, 2], [13, -6]) }
        if (b.k === 'bone') { line(3.6, [-8, 0], [8, 0]); for (const q of [-9, 9]) { oval(q, -2.6, 3); oval(q, 2.6, 3) } }
        if (b.k === 'eye') oval(0, 0, 4.6);
        if (b.k === 'heart') { if (halo) { c.lineWidth = HALO; c.stroke(P().heart) } c.fill(P().heart) }
        if (b.k === 'lump') oval(0, 0, 8, 6);
        if (b.k === 'ribs') { line(3, [-10, 0], [10, 0]); for (const e of [-7, -1, 5]) line(2.4, [e, -8], [e + 2.4, 0], [e, 8]) }
        if (b.k === 'guts') { c.lineWidth = halo ? 5.6 + HALO : 5.6; c.beginPath(); for (let i = 0; i <= 22; i++) { const u = i / 22; c.lineTo(-20 + u * 40, sin(u * 15 + b.r) * 6.5) } c.stroke() }
      }, col);
      { if (b.k === 'head') { for (const e of [-4, 4]) { line(1.9, [e - 2.2, -4], [e + 2.2, 0]); line(1.9, [e + 2.2, -4], [e - 2.2, 0]) } oval(0, 5.5, 3, 2.2) }
        if (limbs) { pen('w'); oval(b.k === 'arm' ? -11.5 : -13.5, 0, 2); pen('k') }
        if (b.k === 'eye') { c.lineWidth = 1.4; c.beginPath(); c.arc(1, 0, 2.5, 0, PI * 2); c.stroke() }
        if (b.k === 'lump') oval(-2, -2, 2, 1.2);
      }
    });

    // ---- the set
    const rails = () => {
      // the ground, and the sleepers all together, so that their outlines don't cross each other
      const top = push ? UP - 15 : UP - 20; c.globalAlpha = .5; pen('w'); c.fillRect(0, top, W, H); c.globalAlpha = 1; pen('k'); line(2.4, [-5, top], [W + 5, top]);
      const flatY = () => UP, ties = [], tie = (x, y) => ties.push([beside(x, -GA * 1.5, y), beside(x, GA * 1.55, y)]);
      const rail = (g, y, a) => { const p = []; for (let x = a; x <= (loop && y === sideY ? 540 : W + 12); x += y === flatY ? 60 : 5) p.push(beside(x, g, y)); line(3.6, ...p) };
      for (let x = 2; x < W; x += 19) tie(x, flatY);
      if (!push) { let was = 0; for (const p of ROAD[1]) if (p.x > 250 && p.x < (loop ? 540 : W + 9) && p.s - was > 19) { was = p.s; tie(p.x, sideY) } }
      // the loop: the side track runs on, turns right round and joins the main line again behind the five
      const mid = (UP + LOW) / 2, ry = (LOW - UP) / 2, rx = 82, round = (q, g) => { const tx = rx * cos(q), ty = -ry / FLAT * sin(q), n = hypot(tx, ty); return [540 + rx * sin(q) - ty / n * g, mid + ry * cos(q) + tx / n * g * FLAT] };
      if (loop) for (let i = 1; i < 14; i++) ties.push([round(i / 14 * PI, -GA * 1.5), round(i / 14 * PI, GA * 1.55)]);
      for (const [col, w] of [['k', 8], ['b', 3.6]]) { pen(col); for (const q of ties) line(w, ...q) } pen('k');
      rail(-GA, flatY, -12); rail(GA, flatY, -12); if (push) return;
      rail(-GA, sideY, 192); rail(GA, sideY, 192);
      if (loop) for (const g of [-GA, GA]) { const p = []; for (let i = 0; i <= 40; i++) p.push(round(i / 40 * PI, g)); line(3.6, ...p) }
      // the points: a blade lies along whichever way is open
      const b = S.lever, [x0, y0] = beside(196, GA, flatY), e = beside(252, GA, sideY); solid(() => line(3.4, [x0, y0], [mix(252, e[0], b), mix(UP + GA * FLAT, e[1], b)]), 'y');
    };
    const lever = () => { const a = mix(-.5, .5, S.lever), x = 178, y = LOW, tx = x + sin(a) * 42, ty = y - 6 - cos(a) * 42; S.knob = [tx, ty]; pen('k'); line(6, [x, y - 6], [tx, ty]); solid(() => oval(tx, ty, 6), 'r'); solid(() => shape(() => c.arc(x, y - 3, 11.5, PI, 0)), 'a'); line(6, [x - 18, y], [x + 18, y]) };
    const bridge = () => {
      for (const x of [198, 292]) { solid(() => line(5, [x, DECK + 6], [x, UP - 3]), 'b'); line(6, [x - 9, UP - 1], [x + 9, UP - 1]) }
      line(3.6, [198, DECK + 32], [222, DECK + 8]); line(3.6, [292, DECK + 32], [268, DECK + 8]);
      for (const x of [184, 208, 232, 256]) line(3.2, [x, DECK], [x, DECK - 34]); line(4, [182, DECK - 35], [258, DECK - 35]); line(2.4, [184, DECK - 18], [256, DECK - 18]);
      // with a trapdoor, the boards stop where the door is, and the door swings down
      const d = trap ? S.lever : 0, hole = trap && d > .02; solid(() => { line(7, [180, DECK + 5], [hole ? 262 : 309, DECK + 5]); if (hole) line(7, [302, DECK + 5], [309, DECK + 5]) }, 'b');
      if (trap) { const q = d * 1.4; solid(() => line(4.4, [265, DECK + 5], [265 + cos(q) * 34, DECK + 5 + sin(q) * 34]), 'r') }
    };
    // the trapdoor's lever, on the bridge
    const trapLever = () => { const a = mix(-.5, .5, S.lever), x = 242, y = DECK, tx = x + sin(a) * 30, ty = y - 4 - cos(a) * 30; S.knob = [tx, ty]; pen('k'); line(5.4, [x, y - 4], [tx, ty]); solid(() => oval(tx, ty, 5), 'r') };

    // ---- what happens
    const reset = () => {
      seed = 7; const one = { x: 556, y: LOW, ph: 2, dir: -1, pose: 'wave', hair: 'tuft', col: 'w' };
      S = { t: 0, T: 0, go: -1, lever: 0, branch: false, bits: [], pud: [], spurt: [], puff: [], sweat: 0, jolt: 0, slow: 0, floor: UP, tr: { x: 4, v: 0, turn: 0, spin: 1, shake: 1.1, mess: [], drape: 0 } };
      S.five = FIVE.map((x, i) => ({ x, y: UP, ph: i * 1.7, dir: -1, pose: PANIC[i], hair: HAIR[i], col: ['s', 'p', 'g', 'o', 'v'][i], skirt: i === 1 || i === 3, after: AFTER[i], look: [0, UP - 40] }));
      S.one = loop ? { x: 508, y: LOW, ph: 2, dir: -1, pose: 'wave', fat: 1, col: 'v', hair: 'bowler', s: .92, look: [0, UP] } : push ? { x: 281, y: DECK, ph: 1, dir: 1, pose: 'stand', fat: 1, col: 'v', hair: 'bowler', s: .92, look: [600, DECK] } : { ...one, look: [0, UP] };
      S.you = push ? { x: 226, y: DECK, ph: 3, dir: 1, pose: 'sneak', hair: 'none', col: 'r', s: .94, dirFeet: 1, look: [420, UP] } : { x: 132, y: LOW, ph: 3, dir: 1, pose: 'dither', hair: 'none', col: 'r', dirFeet: 1, look: [500, UP] };
      if (drive) S.you.hide = 1;
      if (trap) S.you = { x: 214, y: DECK, ph: 3, dir: 1, pose: 'dither', hair: 'none', col: 'r', s: .94, dirFeet: 1, look: [420, UP] };
      S.all = [...S.five, S.one, S.you]; for (const a of S.all) settle(a, 9, 0);
      cv.setAttribute('aria-label', SAY[0]);
    };
    const set = (a, p) => { if (!a.dead && a.pose !== p) { a.pose = p; a.since = S.t } };
    const horror = (list, x, y) => { for (const a of list) if (!a.dead) { a.look = [x, y]; a.dir = x < a.x ? -1 : 1; set(a, a.after || 'cheeks') } };
    const step = dt => {
      if (S.slow > 0) { S.slow -= dt; dt *= .3 }
      S.t += dt; S.jolt *= exp(-dt * 9); const T = S.tr, t = S.t, nose = () => noseX(T);
      if (S.go >= 0) {
        S.T += dt; const q = S.T, act = S.go === 0;
        if (!push) {
          if (act) { S.you.hand = [(S.knob?.[0] ?? 160) - S.you.x, (S.knob?.[1] ?? 190) - S.you.y]; if (q < .75) set(S.you, 'grab'); S.lever = ease((q - .22) / .3); S.branch = q > .4 } else if (q < .1) set(S.you, 'gawk');
          if (q > .5 && T.x < W + 160 && !T.wreck) T.v = min(act ? 400 : 370, T.v + dt * 900);
          if (act && q > .8 && !S.hit) { for (const a of S.five) { set(a, 'gawk'); a.look = [nose(), LOW - 30]; a.dir = nose() < a.x ? -1 : 1 } S.you.look = [nose(), LOW - 30] }
        } else if (act) {
          const m = S.one; if (trap) { S.you.hand = [(S.knob?.[0] ?? 250) - S.you.x, (S.knob?.[1] ?? DECK - 30) - S.you.y]; if (q < .9) set(S.you, 'grab'); else if (!S.hit) set(S.you, 'gawk'); S.lever = ease((q - .15) / .2) } else if (q < .3) set(S.you, 'sneak'); else if (q < 1.1) { set(S.you, 'shove'); S.you.x = mix(226, 243, ease((q - .3) / .2)) } else if (!S.hit) set(S.you, 'gawk');
          if (q > .42 && !m.dead) {
            set(m, 'fall'); const u = clamp((q - .5) / .42), f = clamp((q - .92) / .5); m.look = null;
            m.rot = u * .55 + f * 1.02; m.x = mix(281, 304, u) + f * 46; m.y = mix(DECK, UP, f * f) - f * (1 - f) * 20 - (f >= 1 ? 0 : 0); m.pivot = 0; m.y -= f * 27; if (f) m.x -= f * 24;
            if (trap) { const g = clamp((q - .42) / .5); m.rot = g * .3; m.x = 281 + g * 8; m.y = mix(DECK, UP, g * g) - g * 27 }
          }
          if (q > .95 && !S.hit) T.v = min(330, T.v + dt * 620);
        } else { if (q < .1) set(S.you, 'gawk'); if (q > .35 && T.x < W + 160) T.v = min(360, T.v + dt * 900); if (!S.hit) S.one.look = S.you.look = [nose(), UP - 30] }
        T.scared = q > .4;
      }
      // the trolley, and whoever's in front of it
      if (loop && !S.branch && S.hit && !T.wreck && nose() > 468) { T.v = 0; T.spin = 0; T.wreck = t; S.jolt = 12 }
      T.x += T.v * dt; T.turn += (T.v ? T.v / (24 * K) : T.spin * 15) * dt; T.shake = T.v ? 1.4 : T.spin * 1.1; if (T.drape) T.drape += dt * 5;
      for (const a of S.all) {
        settle(a, dt, t); if (a.dead || a === S.you) continue;
        const inway = push ? (S.five.includes(a) ? !(S.go === 0) : S.go === 0 && S.T > 1.42) : (S.branch ? a === S.one : S.five.includes(a));
        if (T.v && inway && nose() > a.x - (a.fat ? 24 : 4)) {
          a.dead = 1; a.gone = t; const big = a.fat ? 2.4 : 1; S.hit ||= t; if (a.fat && push) { a.x += 6; a.y = UP } burst(a, big);
          for (let i = 0; i < 5 * big; i++) T.mess.push([R(400, 540), R(180, 236), R(5, 14), R() < .4 ? R(12, 40) : 0]);
          if (a === S.five[1] || a === S.one) T.drape ||= .05;
          if (a.fat || loop && a === S.one) { T.v = 0; T.spin = 0; T.wreck = t; S.jolt = 12 }
          horror(S.all, a.x, a.y - 8);
          if (!push && !S.branch || push && S.go === 1) for (const v of S.five) if (!v.dead) { v.pose = PANIC[S.five.indexOf(v)]; v.look = [nose(), UP - 40] }
        }
      }
      if (T.wreck) { const u = t - T.wreck; T.x -= 26 * dt * exp(-u * 3); T.tilt = -.1 * (1 - exp(-u * 14)) - .09 * sin(u * 13) * exp(-u * 5); if (u < 6 && R() < dt * 9) S.puff.push({ x: nose() - R(30), y: (loop ? LOW : UP) - R(30, 70), t: 0, r: R(3, 6) }) }
      for (const p of S.puff) { p.t += dt; p.y -= 26 * dt; p.x += sin(p.t * 3 + p.r) * .3 } S.puff = S.puff.filter(p => p.t < 1.4);
      // blood keeps coming for a while, in smaller and smaller squirts
      for (const s of S.spurt) { s.t += dt; const pump = sin(s.t * 13 + s.seed); if (s.t < 3.4 && pump > .1 && R() < dt * 95 * exp(-s.t * .7)) S.bits.push({ k: 'drop', x: s.x + R(-5, 5), y: s.y - 4, vx: R(-42, 42) + sin(s.seed * 5) * 40, vy: -R(120, 250) * exp(-s.t * .42), s: R(1.2, 3), r: 0, vr: 0, g: 0, fl: s.y + 3 }) }
      for (const b of S.bits) {
        if (b.rest) continue; b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt;
        const g = b.fl - b.g * b.s * .9;
        if (b.y > g && b.vy > 0) {
          if (b.k === 'drop') { b.gone = 1; if (b.s > 2) puddle(b.x, b.fl + R(3, 10), b.s * R(1.3, 2.2)); continue }
          b.y = g; b.vx *= .55; b.vr = b.k === 'head' ? b.vx / 11 : b.vr * .4; if (b.vy > 130) { b.vy *= -.36; puddle(b.x, b.fl + 6, R(5, 9)) } else { b.vy = 0; b.vx *= exp(-dt * 6); if (abs(b.vx) < 5) { b.rest = 1; if (b.k !== 'head' && b.k !== 'eye' && b.k !== 'lump') b.r = Math.round(b.r / PI) * PI + R(-.2, .2) } }
        }
      }
      S.bits = S.bits.filter(b => !b.gone && b.x < W + 40); for (const p of S.pud) p.r += (p.to - p.r) * (1 - exp(-dt * 5));
      // sweat off the ones who are still waiting, and worse from the one who's being sick
      for (const a of S.all) if (!a.dead && a !== S.you && !(a.fat) && /wave|head|stop/.test(a.pose) && R() < dt * 2.2) S.puff.push({ x: a.x + R(-6, 6), y: a.y - 84, t: .7, r: 2.2, sweat: 1, vx: R(-50, 50) });
      for (const a of S.five) if (!a.dead && a.pose === 'sick' && t - a.since > .6 && t - a.since < 5 && sin(t * 4 + a.ph) > .2 && R() < dt * 60) S.bits.push({ k: 'drop', x: a.x + a.dir * 27, y: a.y - 38, vx: a.dir * R(10, 55), vy: R(0, 40), s: R(1.5, 3), g: 0, r: 0, vr: 0, fl: a.y });
    };

    const draw = () => {
      const d = min(3, (devicePixelRatio || 1) * (cv.currentCSSZoom || 1)), w = cv.clientWidth; if (!w) return; const pw = Math.round(w * d), ph = Math.round(w * d * H / W);
      if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph }
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, pw, ph); c.lineCap = c.lineJoin = 'round'; const k = pw / W, j = still.matches ? 0 : S.jolt; c.setTransform(k, 0, 0, k, sin(S.t * 90) * j * .5 * k, cos(S.t * 71) * j * .5 * k);
      rails();
      const pools = () => { for (const p of S.pud) { oval(p.x, p.y, p.r, p.r * p.k + .8); if (p.drip && p.to > 8) line(2.6, [p.x + p.r * p.o, p.y], [p.x + p.r * p.o, p.y + p.drip * p.r / p.to]) } }; if (S.pud.length) solid(pools, GORE);
      if (push) { bridge(); if (trap) trapLever() } else if (!drive) lever();
      for (const a of S.all) if (a.dead) flat(a);
      const falling = push && S.go === 0 && S.T > .92; for (const a of S.all) if (!a.dead && !(a === S.one && falling)) person(a);
      trolley(S.tr); if (falling && !S.one.dead) person(S.one);
      for (const b of S.bits) if (b.k !== 'drop') bit(b);
      const drops = e => { for (const b of S.bits) if (b.k === 'drop') { const v = clamp(hypot(b.vx, b.vy) / 230, 0, 2.6); line(b.s * 1.5 + e, [b.x, b.y], [b.x - b.vx / 230 * b.s * v * .9, b.y - b.vy / 230 * b.s * v * .9]) } }; pen('k'); drops(3.4); pen(GORE); drops(0);
      pen('k'); for (const p of S.puff) { if (p.sweat) { const u = p.t - .7; at(p.x + p.vx * u, p.y - 14 * u + 90 * u * u, atan2(p.vx, 60), .24, .24, () => { c.lineWidth = 12; c.stroke(P().drop); pen('s'); c.fill(P().drop); pen('k') }) } else { c.globalAlpha = 1 - p.t / 1.4; pen('a'); c.beginPath(); c.arc(p.x, p.y, p.r + p.t * 9, 0, PI * 2); c.fill(); pen('k'); c.lineWidth = 2.6; c.stroke(); c.globalAlpha = 1 } }
    };

    const alive = () => seen && cv.isConnected && !document.hidden && !still.matches;
    const frame = now => {
      raf = 0; if (!alive()) return; raf = requestAnimationFrame(frame);
      const busy = S.go >= 0 && S.T < 6; if (!busy && now - lastDraw < 30) return; // thirty a second is plenty for waiting about
      lastDraw = now; let dt = min(.05, (now - last) / 1000); last = now; for (; dt > 0; dt -= .017) step(min(dt, .017)); draw();
    };
    const wake = () => { if (alive() && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) } else if (still.matches && cv.isConnected) draw() };
    const io = new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; wake() }); io.observe(cv);
    const ro = new ResizeObserver(() => draw()); ro.observe(cv);
    const vis = () => { if (!cv.isConnected && seen) { document.removeEventListener('visibilitychange', vis); io.disconnect(); ro.disconnect(); return } wake() }; document.addEventListener('visibilitychange', vis);
    const run = s => { for (let i = 0; i < s * 60; i++) step(1 / 60) };
    reset();
    return {
      el: cv, reset() { reset(); draw(); wake() },
      answer(i, instant) { reset(); if (i === 0 || i === 1) { S.go = i; cv.setAttribute('aria-label', SAY[i + 1]); if (instant || still.matches) run(7) } draw(); wake() },
      stop() { seen = false; cancelAnimationFrame(raf); raf = 0; io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', vis) },
      // for tests: put it at a moment and hold it there
      _seek(i, s) { seen = false; reset(); S.go = i; run(s); draw(); return S }
    };
  };
})();
// Thomson's transplant surgeon: five patients in bed, a healthy visitor and the surgeon. Same API as a trolley scene.
// The visitor walks in and climbs onto the table. Operate (0): his organs come out, the surgeon takes one to each bed,
// and the five sit up one by one; he is left dripping. Send him home (1): he climbs down and leaves, and the five die.
const transplantScene=()=>{const W=640,H=264,PI=Math.PI,{sin,cos,abs,min,max}=Math,cv=document.createElement('canvas'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
 cv.className='tscene';cv.style.cssText=`display:block;width:100%;aspect-ratio:${W}/${H}`;cv.setAttribute('role','img');
 const SAY=['Five patients will die without new organs. A healthy visitor walks in for a check-up and climbs onto the table. He is a match for all five. You are the surgeon.','You operate. His organs come out, and you take them to the five, who sit up one by one. He is left on the table, dripping blood and guts.','You send the visitor home. He climbs down and walks out, and the five die horribly one by one.'];
 const IN=3; // seconds to walk in and get onto the table
 let go=-1,born=0,t0=0,raf=0,seen=false,halo=0;
 const Q=SCENE.P,E=2*SCENE.OL,GORE='r',pen=q=>{c.fillStyle=c.strokeStyle=Q[q]||q};
 const cl=(v,a=0,b=1)=>max(a,min(b,v)),ss=(a,b,v)=>{const k=cl((v-a)/(b-a));return k*k*(3-2*k)},mix=(a,b,k)=>a+(b-a)*k,rnd=i=>{const x=sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
 const line=(w,...p)=>{c.lineWidth=w+halo;c.beginPath();c.moveTo(...p[0]);for(const q of p.slice(1))c.lineTo(...q);c.stroke()},oval=(x,y,rx,ry=rx,a=0)=>{const h=halo/2;c.beginPath();c.ellipse(x,y,max(.1,rx+h),max(.1,ry+h),a,0,2*PI);c.fill()},box=(x,y,w,h,r=2)=>{const e=halo/2;c.beginPath();c.roundRect(x-e,y-e,w+2*e,h+2*e,r+(halo?2:0));c.fill()},shape=f=>{c.beginPath();f();c.closePath();c.fill();if(halo){c.lineWidth=halo;c.stroke()}};
 // solid(f, colour) draws f twice: once wider in ink, for the outline, and once in its colour. Everything else is ink
 const solid=(f,col)=>{pen('k');halo=E;f();halo=0;pen(col);f();pen('k')},ground=(k,col,f)=>{const g=c.globalAlpha;c.globalAlpha=g*k;pen(col);f();c.globalAlpha=g;pen('k')};
 // a figure from its joints: head, shoulders, hips, then knee and foot, elbow and hand on each side
 const fig=(J,col,cap)=>{const[h,s,p,k1,f1,k2,f2,e1,h1,e2,h2]=J;line(7.6,p,k1,f1);line(7.6,p,k2,f2);solid(()=>line(11.5,s,p),col);line(6.4,s,e1,h1);line(6.4,s,e2,h2);solid(()=>oval(...h,11),'y');if(cap){solid(()=>shape(()=>c.arc(h[0],h[1]-4.6,10.6,PI,0)),cap);pen(cap);c.beginPath();c.ellipse(h[0],h[1]+1.5,10.8,9.6,0,.1,PI-.1);c.fill();pen('k');line(1.8,[h[0]-10,h[1]+2.4],[h[0]+10,h[1]+2.4]);for(const e of[-4,4])oval(h[0]+e,h[1]-.4,1.4)}};
 const stand=(x,y=232,swing=0,t=0)=>{const a=sin(t*9)*swing;return[[x,y-73],[x,y-56],[x,y-30],[x-5+a*4,y-16],[x-8+a*9,y-max(0,a)*6],[x+5-a*4,y-16],[x+8-a*9,y-max(0,-a)*6],[x-12,y-45],[x-10-a*5,y-32],[x+12,y-45],[x+10+a*5,y-32]]};
 const PRESS=[[170,150],[167,167],[162,190],[160,212],[156,232],[170,210],[170,232],[176,178],[180,195],[180,176],[186,195]],
  SIT=[[190,150],[189,167],[188,192],[204,193],[205,214],[202,195],[200,218],[178,180],[176,194],[198,180],[204,194]],
  SWING=[[178,160],[186,174],[198,192],[212,176],[228,184],[216,182],[232,190],[176,190],[172,194],[196,188],[206,194]],
  LIE=[[173,182],[190,186],[214,189],[229,188],[245,189],[229,190],[245,191],[198,193],[212,194],[196,194],[208,195]];
 const between=(A,B,k)=>A.map((p,i)=>[mix(p[0],B[i][0],k),mix(p[1],B[i][1],k)]);
 // where the visitor is, v seconds after coming in
 const climb=(v,t)=>{if(v<1.3)return stand(mix(40,160,v/1.3),232,1,t);const K=[stand(160),PRESS,SIT,SWING,LIE],q=cl((v-1.3)/(IN-1.3))*4,i=min(3,Math.floor(q));return between(K[i],K[i+1],ss(0,1,q-i))};
 const COL=['s','p','g','o','v']; // what the five are wearing
 const organ=(i,x,y,s=1)=>{c.save();c.translate(x,y);c.scale(s,s);solid(()=>{
  if(i===0)shape(()=>{c.moveTo(0,8);c.bezierCurveTo(-13,-2,-9,-12,0,-5);c.bezierCurveTo(9,-12,13,-2,0,8)});
  else if(i===1){oval(-5,0,4.5,8,.25);oval(5,0,4.5,8,-.25);line(2.4,[0,-11],[0,-3])}
  else if(i===2){oval(0,0,6,8.5,.5);line(2.4,[4,0],[11,5])}
  else if(i===3)shape(()=>{c.moveTo(-11,-5);c.quadraticCurveTo(12,-10,11,-1);c.quadraticCurveTo(2,10,-11,3)});
  else{c.lineWidth=4.4+halo;c.beginPath();for(let k=0;k<=18;k++)c.lineTo(-11+k*1.22,sin(k*1.4)*5.5);c.stroke()}},['r','p','o','b','p'][i]);c.restore()};
 const puddle=(x,y,r)=>{if(r>.5)solid(()=>oval(x,y,r,r*.14),GORE)};
 const spray=(x,y,v,n,seed,fl=233,pow=1)=>{if(v<0)return;const d=e=>{for(let k=0;k<n;k++){const vx=(rnd(seed+k)-.5)*170*pow,vy=-(60+rnd(seed+k+40)*230)*pow,px=x+vx*v,py=y+vy*v+420*v*v;if(py<fl)oval(px,py,1.6+rnd(seed+k+80)*2.8+e);else oval(x+vx*.7,fl+rnd(seed+k+9)*4,2+rnd(seed+k)*3+e,1.4+e)}};pen('k');d(1.7);pen(GORE);d(0);pen('k')};
 const drips=(x,y,t,seed,fl=232)=>{const d=e=>{for(let k=0;k<3;k++){const q=(t*(.9+rnd(seed+k)*.5)+rnd(seed+k+3))%1,px=x+k*11-11;oval(px,mix(y,fl,q*q),2.1+e,2.6+q*2+e);line(1.6+2*e,[px,y],[px,y+5])}};pen('k');d(1.7);pen(GORE);d(0);pen('k')};
 const bed=x=>{solid(()=>{line(4,[x-29,216],[x-29,230]);line(4,[x+29,216],[x+29,230])},'b');solid(()=>box(x-31,202,62,7,3),'w');solid(()=>box(x-32,209,64,5,2),'b');solid(()=>line(4,[x-32,190],[x-32,212]),'b')};
 const monitor=(x,i,t,flat)=>{solid(()=>box(x-9,122,36,30,5),'a');solid(()=>box(x-5,126,28,22,3),'w');c.lineWidth=2.6;c.beginPath();for(let k=0;k<=12;k++){const b=k===5?-8:k===7?5:0;c.lineTo(x-4+k*2.2,138+b*(1-flat)*(.6+.4*sin(t*8+i)))}c.stroke()};
 const quilt=(x,i)=>solid(()=>shape(()=>{c.moveTo(x-9,203);c.quadraticCurveTo(x-9,188,x+4,188);c.bezierCurveTo(x+16,188,x+20,194,x+30,195);c.lineTo(x+30,203)}),COL[i]),head=(x,y,r=9.5)=>solid(()=>oval(x,y,r),'y');
 const resting=(x,i)=>{quilt(x,i);head(x-20,194)};
 const sitting=(x,i,t)=>{const a=sin(t*7+i)*6;solid(()=>line(11,[x-14,176],[x-12,198]),COL[i]);line(6,[x-16,180],[x-29,167],[x-30+a*.4,150]);line(6,[x-10,180],[x+3,167],[x+5-a*.4,150]);head(x-14,160,10.5);solid(()=>box(x-12,193,42,10,4),COL[i])};
 // five ways to go, d seconds in
 const die=(i,x,d,t)=>{const k=cl(d/.6);
  if(d<=0){const j=go===1&&d>-.7?sin(t*40)*2:0;resting(x+j,i);return}
  if(i===0){ // bursts
   spray(x,192,d,34,3,233,1.1);line(6,[x+14+k*14,mix(196,226,k)],[x+28+k*16,mix(186,230,k)]);line(6,[x-6,mix(198,229,k)],[x-18,229]);head(x-22-k*16,mix(194,228,k));organ(4,x,200,1.5);organ(1,x+14,mix(190,226,k))}
  else if(i===1){ // the heart flies out
   resting(x,i);oval(x+4,195,8,5);spray(x,195,d,22,61);solid(()=>{for(let n=0;n<3;n++)line(3,[x-8+n*8,197],[x-12+n*11,197-20*k],[x-9+n*11,197-13*k])},'w');const q=min(d,1);organ(0,x+q*14,mix(192,226,q)-sin(q*PI)*86,1.3)}
  else if(i===2){ // the head comes off and rolls
   quilt(x,i);spray(x-10,196,d,14,97,233,.9);if(d<1.6){const e=z=>{for(let n=0;n<9;n++){const q=(t*2.4+n/9)%1;oval(x-12-q*24,198-sin(q*PI)*34*(1-d/1.6),2.4+z)}};pen('k');e(1.7);pen(GORE);e(0);pen('k')}const q=cl(d/.8),hx=x-20-q*18,hy=mix(194,240,q*q);head(hx,hy,10);{const r=q*7;for(const e of[-3.5,3.5])line(1.9,[hx+cos(r)*e-sin(r)*2,hy+sin(r)*e+cos(r)*2],[hx+cos(r)*e+sin(r)*2,hy+sin(r)*e-cos(r)*2])}}
  else if(i===3){ // melts to the bones
   const m=ss(0,1.4,d);if(m<1)resting(x,i);if(m>0){c.globalAlpha=m;solid(()=>{line(2.6,[x-9,198],[x+26,198]);for(let n=0;n<4;n++)line(2.4,[x-3+n*6,191],[x+n*6,198],[x-3+n*6,205])},'w');solid(()=>oval(x-20,194,9.5),'w');oval(x-23,192,2.4);oval(x-16,192,2.4);c.globalAlpha=1}solid(()=>{for(let n=0;n<6;n++){const px=x-26+n*11,len=(8+rnd(n+5)*20)*m;line(3.4,[px,206],[px,206+len]);oval(px,206+len,2.6,3.4)}},GORE)}
  else{ // the insides come out over the side
   resting(x,i);spray(x+6,196,d,14,131,233,.8);solid(()=>{for(let n=0;n<3;n++){c.lineWidth=4.6+halo;c.beginPath();for(let s=0;s<=16;s++){const u=s/16*k;c.lineTo(x-2+n*9+sin(s*1.3+n+t*3)*5*u,196+u*(32+n*3))}c.stroke()}},'p');organ(3,x+8,mix(196,228,k))}
  puddle(x,233,30*ss(.2,2.5,d));drips(x+4,213,t,i*7,231)};
 const draw=now=>{const w=cv.clientWidth;if(!w)return;const d=min(3,(devicePixelRatio||1)*(cv.currentCSSZoom||1)),pw=Math.round(w*d),ph=Math.round(w*d*H/W);if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,pw,ph);c.setTransform(pw/W,0,0,pw/W,0,0);c.lineCap=c.lineJoin='round';pen('k');
  const t=now/1000,v=still.matches?IN:born?t-born:0,u=go<0?-1:still.matches?99:max(0,t-max(t0,born+IN));
  ground(.5,'w',()=>c.fillRect(0,232,W,H));solid(()=>box(18,128,44,106,3),'b');solid(()=>box(25,135,30,99,2),'w');line(3.6,[-5,232],[645,232]);
  // the operating table
  solid(()=>{line(4,[180,206],[180,229]);line(4,[230,206],[230,229])},'a');solid(()=>box(166,197,78,7,3),'g');
  const X=i=>314+i*68,AT=i=>1.9+i*.95; // when the surgeon reaches each bed
  for(let i=0;i<5;i++){const x=X(i),up=go===0&&u>AT(i)+.25,dd=go===1?u-2.3-i*.75:-9;bed(x);monitor(x,i,t,go===1?cl(dd/.5):0);if(up)sitting(x,i,t);else die(i,x,dd,t)}
  // the visitor
  if(go===1&&u>0){if(u<1.1){const K=[LIE,SWING,SIT,PRESS,stand(160)],q=cl(u/1.1)*4,i=min(3,Math.floor(q));fig(between(K[i],K[i+1],q-i),'w')}else if(u<2.5){const gone=ss(2.1,2.5,u);if(gone<1){c.save();c.beginPath();c.rect(25,0,W,H);c.clip();fig(stand(mix(160,40,(u-1.1)/1.4)-30*gone,232,1,t),'w');c.restore()}}}
  else{const br=v>=IN&&!(go===0&&u>.6)?sin(t*3)*.8:0,J=climb(v,t).map((p,i)=>v>=IN&&i<2?[p[0],p[1]+br]:p);fig(J,'w');
   if(go===0&&u>.7){ // opened up
    const k=ss(.7,1.2,u);line(8*k,[190,187],[214,189]);spray(204,184,u-.7,30,11,233,1);
    solid(()=>{for(let n=0;n<3;n++){c.lineWidth=4.6+halo;c.beginPath();for(let s=0;s<=18;s++){const q=s/18*k;c.lineTo(196+n*10+sin(s*1.2+n*2+t*2.6)*6*q,190+q*(30+n*5))}c.stroke()}},'p');
    puddle(206,233,44*ss(1,7,u));drips(206,204,t,77)}}
  // the organs, on their way out and across
  const got=i=>u>AT(i)+.25;
  // the surgeon
  let sx=270,sy=232,walk=0;
  if(go===0){ // cuts, then walks bed to bed with what's left to give
   sx=mix(270,252,ss(0,.5,u));let from=[252,232],left=1.4;for(let i=0;i<5&&u>left;i++){const to=[X(i)-4,256],q=cl((u-left)/(AT(i)-left));sx=mix(from[0],to[0],q);sy=mix(from[1],to[1],q);walk=q<1?1:0;from=to;left=AT(i)+.3}
   const J=stand(sx,sy,walk,t);if(u<1.4){const k=sin(u*26)*5;J[7]=[sx-18,sy-52];J[8]=[sx-34+k,sy-46]}else if(!got(4)){J[7]=[sx-4,sy-42];J[8]=[sx+10,sy-52];J[9]=[sx+14,sy-42];J[10]=[sx+20,sy-52]}
   fig(J,'g','g');if(u<1.4&&u>.4){solid(()=>line(2,J[8],[J[8][0]-13,J[8][1]+6]),'w')}
   for(let i=0;i<5;i++){if(u<.85+i*.1||got(i))continue;const out=ss(.85+i*.1,1.4+i*.05,u),carry=ss(1.4,1.7,u),hx=sx+18+(i%3-1)*13,hy=sy-60-Math.floor(i/3)*14;
    let px=mix(204,184+i*20,out),py=mix(188,126+(i%2)*14,out);px=mix(px,hx,carry);py=mix(py,hy,carry);const drop=ss(AT(i),AT(i)+.25,u);organ(i,mix(px,X(i)+4,drop),mix(py,194,drop),1.1)}
   if(u>1.4&&!got(4))drips(sx+16,sy-48,t,33,sy)}
  else{const J=stand(270,232);if(go===1&&u>2.4){J[7]=[252,182];J[8]=[262,160];J[9]=[288,182];J[10]=[278,160]}else{J[9]=[262,184];J[10]=[248,178]}fig(J,'g','g')}};
 const frame=now=>{raf=0;if(!cv.isConnected){io.disconnect();return}if(!born)born=now/1000;draw(now);if(seen&&!still.matches)raf=requestAnimationFrame(frame)};
 const wake=()=>{if(!raf&&seen)raf=requestAnimationFrame(frame)};
 const io=new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;wake()});io.observe(cv);new ResizeObserver(()=>draw(performance.now())).observe(cv);
 cv.setAttribute('aria-label',SAY[0]);
 return{el:cv,reset(){go=-1;born=0;cv.setAttribute('aria-label',SAY[0]);wake()},answer(i,instant){go=i;const n=performance.now()/1000;t0=instant?n-99:n;if(instant)born=n-99;cv.setAttribute('aria-label',SAY[i+1]);draw(performance.now());wake()},stop(){io.disconnect();cancelAnimationFrame(raf);raf=0}}};
