// Trolley scenes for the Philosomap sheet. One canvas each, drawn in the text colour on nothing at all.
//   const s = trolleyScene('switch' | 'push');  parent.append(s.el);
//   s.answer(0)  switch / push      s.answer(1)  don't switch / don't push      s.answer(2) or s.reset()  back to waiting
//   s.answer(0, true)  goes straight to how it ends (also what happens under reduced motion)
// It only draws while it is on screen, and stops for good once its element leaves the page.
// CSS: --gore sets the colour of the blood; without it, blood is the same ink as everything else.
const trolleyScene = (() => {
  const W = 640, H = 264, PI = Math.PI;
  const { sin, cos, abs, min, max, hypot, atan2, exp } = Math;
  const clamp = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => (t = clamp(t), t * t * (3 - 2 * t));
  const BODY = 'M34 84C36 64 58 52 92 52H498C532 52 552 64 556 84V92H548V232C548 242 542 248 532 248H58C48 248 42 242 42 232V92H34Z';
  const WIN = [66, 134, 202, 270, 338, 406].map(x => `M${x} 104H${x + 52}V172H${x}Z`).join('') + 'M478 104H524V172H478ZM66 196H524V204H66Z';
  let paths; const P = () => paths ||= {
    shell: new Path2D(BODY), body: new Path2D(BODY + WIN),
    roof: new Path2D('M118 30H470C480 30 486 36 488 46H100C102 36 108 30 118 30Z'),
    under: new Path2D('M96 248H196V262H96ZM394 248H494V262H394Z'), nose: new Path2D('M548 226H560L592 282H556L548 262Z'),
    heart: new Path2D('M0 7C-12 -2 -8 -10 -3 -9C-1 -9 0 -7 0 -6C1 -9 4 -10 6 -8C10 -4 6 2 0 7Z'),
    drop: new Path2D('M0 -14C7 -3 10 2 10 8A10 10 0 0 1 -10 8C-10 2 -7 -3 0 -14Z')
  };

  return function trolleyScene(kind) {
    const push = kind === 'push', cv = document.createElement('canvas'), c = cv.getContext('2d');
    cv.className = 'tscene'; cv.style.cssText = `display:block;width:100%;aspect-ratio:${W}/${H}`; cv.setAttribute('role', 'img');
    const still = matchMedia('(prefers-reduced-motion:reduce)');
    const K = push ? .3 : .34, UP = push ? 238 : 126, LOW = 228, DECK = 124;
    const FIVE = push ? [398, 453, 508, 563, 618] : [378, 432, 486, 540, 594];
    const HAIR = ['cap', 'bun', 'bald', 'pony', 'tuft'], PANIC = ['wave', 'head', 'stop', 'wave', 'head'], AFTER = ['cheeks', 'faint', 'cover', 'sick', 'kneel'];
    const SAY = push
      ? ['A trolley idles while five people panic on the track. Above them, on a bridge, you stand behind a very large man.', 'You push him. He falls onto the track and bursts, and the trolley stops on top of him. The five look on in horror, and so do you.', 'You leave him be. The trolley runs over all five and off the edge. You and the large man look on in horror.']
      : ['A trolley idles in front of a fork. Five people panic on the track ahead, and one on the side track. You stand at the lever.', 'You pull the lever. The trolley turns, runs over the one person and off the edge. The five look on in horror.', 'You leave the lever. The trolley runs over all five and off the edge. The one person left looks on in horror.'];
    let ink = '#000', gore = '#000', halo = false, seed = 1, S, raf = 0, last = 0, seen = false, lastDraw = 0;
    const R = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a) };

    // ---- drawing. Everything solid is drawn twice: once wider to clear a gap round itself, once in ink
    const HALO = 5;
    const line = (w, ...p) => { c.lineWidth = halo ? w + HALO : w; c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); c.stroke() };
    const limb = (w, a, b, d) => { c.lineWidth = halo ? w + HALO : w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.stroke() };
    const oval = (x, y, rx, ry = rx, a = 0) => { const h = halo ? HALO / 2 : 0; c.beginPath(); c.ellipse(x, y, max(.1, rx + h), max(.1, ry + h), a, 0, PI * 2); c.fill() };
    const cut = f => { if (halo) return; c.save(); c.globalCompositeOperation = 'destination-out'; f(); c.restore() };
    const solid = (f, col = ink) => { c.fillStyle = c.strokeStyle = '#000'; c.globalCompositeOperation = 'destination-out'; halo = true; f(); halo = false; c.globalCompositeOperation = 'source-over'; c.fillStyle = c.strokeStyle = col; f() };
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
        case 'faint': { const g = clamp((t - a.since - .5) / .45); rot = -d * g * g * PI / 2; L = [[-13, -66 + g * 6], [-9 - g * 13, -78 + g * 2]]; Rr = [[13, -66 + g * 6], [9 + g * 13, -78 + g * 2]]; m = 1.1; eye = g < .5 ? 1 : 2; break }
      }
      return { hip, sh, hd, e1: L[0], h1: L[1], e2: Rr[0], h2: Rr[1], kl, fl, kr, fr, m, eye, rot };
    };
    const settle = (a, dt, t) => {
      const g = pose(a, t); if (!a.J || dt > 1) { a.J = g; return }
      const k = 1 - exp(-dt * 22); for (const n in g) a.J[n] = n === 'eye' ? g[n] : Array.isArray(g[n]) ? [mix(a.J[n][0], g[n][0], k), mix(a.J[n][1], g[n][1], k)] : mix(a.J[n], g[n], k);
    };
    const face = (x, y, J, lx, ly) => cut(() => {
      if (J.eye === 1) { const r = 1.7 + min(1.5, J.m) * .55; oval(x - 4 + lx, y - 2 + ly, r); oval(x + 4 + lx, y - 2 + ly, r) }
      if (J.eye === 2) for (const e of [-4, 4]) { line(1.6, [x + e - 2, y - 4], [x + e + 2, y]); line(1.6, [x + e + 2, y - 4], [x + e - 2, y]) }
      if (J.eye) oval(x + lx, y + 5.4 + J.m * .3, 1.6 + J.m * .9, .9 + J.m * 1.7);
    });
    const hair = (k, x, y) => {
      if (k === 'cap') { c.beginPath(); c.arc(x, y - 3, halo ? 14 : 12, PI, 0); c.fill(); line(3, [x - 12, y - 4], [x + 17, y - 4]) }
      if (k === 'bun') oval(x, y - 14, 5.5);
      if (k === 'pony') { line(5, [x + 8, y - 6], [x + 17, y - 3], [x + 18, y + 9]) }
      if (k === 'tuft') for (const e of [-6, 0, 6]) line(3, [x + e * .7, y - 8], [x + e * 1.4, y - 16]);
      if (k === 'bowler') { oval(x, y - 12, 10, 8); line(3.4, [x - 16, y - 9], [x + 16, y - 9]) }
    };
    const person = a => {
      const J = a.J, s = a.s || 1; let lx = 0, ly = 0;
      if (a.look) { const dx = a.look[0] - a.x, dy = a.look[1] - (a.y - 70), n = hypot(dx, dy) || 1; lx = dx / n * 2.6; ly = dy / n * 2 }
      const [x, y] = J.hd, f = a.fat;
      at(a.x, a.y - (f ? a.lift || 0 : 0), J.rot + (a.rot || 0), s * (a.sx || 1), s * (a.sy || 1), () => {
        if (a.pivot) c.translate(0, a.pivot);
        solid(() => {
          const sx = f ? 19 : 3;
          limb(f ? 11 : 8, [J.hip[0] - (f ? 10 : 2), J.hip[1] + (f ? 6 : 0)], J.kl, J.fl); limb(f ? 11 : 8, [J.hip[0] + (f ? 10 : 2), J.hip[1] + (f ? 6 : 0)], J.kr, J.fr);
          for (const q of [J.fl, J.fr]) line(5, [q[0] - 1, q[1] - .5], [q[0] + 4 * (q === J.fl && !a.dirFeet ? -1 : 1), q[1] - .5]);
          if (f) { oval(mix(J.hip[0], J.sh[0], .5) + 1, mix(J.hip[1], J.sh[1], .45) + sin(S.t * 24) * (a.pose === 'stand' ? 0 : .8), 28, 26) } else line(14, J.hip, J.sh);
          if (a.skirt) { c.beginPath(); c.moveTo(J.sh[0], J.sh[1] + 6); c.lineTo(J.hip[0] - 14, J.hip[1] + 9); c.lineTo(J.hip[0] + 14, J.hip[1] + 9); c.closePath(); c.fill(); if (halo) { c.lineWidth = HALO; c.stroke() } }
          limb(f ? 9 : 6.6, [J.sh[0] - sx, J.sh[1] + 2], J.e1, J.h1); limb(f ? 9 : 6.6, [J.sh[0] + sx, J.sh[1] + 2], J.e2, J.h2);
        });
        if (f) cut(() => { for (const b of [-52, -43, -34]) oval(J.sh[0] + 2, b, 1.7); line(1.8, [J.hip[0] - 25, -28], [J.hip[0] + 27, -28]) });
        else if (a.hair === 'tuft' || a.hair === 'cap') cut(() => line(1.7, [J.hip[0] - 6, J.hip[1] - 2], [J.hip[0] + 6, J.hip[1] - 2]));
        solid(() => { oval(x, y, f ? 12.5 : 11.5); hair(a.hair, x, y) });
        face(x, y, J, lx, ly);
        // hands over the face, or on it, go in front of the head
        if (/cheeks|cover|head|kneel/.test(a.pose)) solid(() => { const q = f ? 9 : 5.6; line(q, J.e1, J.h1); line(q, J.e2, J.h2) });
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
      c.save(); c.translate(o.ax + sin(S.t * 61) * sh * .5, o.ay + sin(S.t * 47) * sh); c.rotate(T.tilt || 0); c.transform(o.ux, o.uy, 0, K, 0, 0); c.translate(-146, -297);
      // the pole and its spark
      solid(() => { line(10, [318, 34], [132, -34]); oval(128, -36, 11) });
      if (T.spin && sin(S.t * 23) > .1) for (let i = 0; i < 4; i++) { const a = R(-2.9, -.3); line(6, [128 + cos(a) * 20, -36 + sin(a) * 20], [128 + cos(a) * R(28, 46), -36 + sin(a) * R(28, 46)]) }
      c.fillStyle = '#000'; c.strokeStyle = '#000'; c.globalCompositeOperation = 'destination-out'; c.lineWidth = 16; for (const q of [p.shell, p.roof, p.nose, p.under]) { c.fill(q); c.stroke(q) }
      c.globalCompositeOperation = 'source-over'; c.fillStyle = c.strokeStyle = ink;
      c.fill(p.roof); c.fill(p.body, 'evenodd'); c.fill(p.under); if (o.cz < .3) { c.fill(p.nose); oval(556, 212, 13) }
      // its front, which comes into view as it turns towards you. Drawn in screen units, across from the near corner
      if (o.cz > .1) {
        const wd = 42, X = wd * o.cz, Y = -wd * o.cx * FLAT * min(1, o.cz * 1.2), q = (u, h) => [u * X, u * Y + h * K], quad = (u, v, a, b) => { c.beginPath(); for (const [i, j] of [[u, a], [v, a], [v, b], [u, b]]) c.lineTo(...q(i, j)); c.closePath(); c.fill(); if (halo) c.stroke() };
        c.save(); c.translate(0, 0); c.transform(1 / o.ux, -o.uy / (o.ux * K), 0, 1 / K, 552, 0);
        solid(() => { c.lineWidth = HALO; quad(0, 1, 62, 262); quad(-.04, 1.04, 50, 74) });
        cut(() => { quad(.12, .46, 100, 168); quad(.54, .88, 100, 168); c.beginPath(); c.ellipse(...q(.5, 212), max(.1, 4.6 * o.cz), 4.6, 0, 0, PI * 2); c.fill(); quad(.08, .92, 240, 244) });
        c.restore();
      }
      // passengers, who've noticed, and a driver
      const j = i => sin(S.t * (T.scared ? 26 : 9) + i * 2) * (T.scared ? 5 : 2);
      for (const [i, x] of [92, 228, 364].entries()) { oval(x + j(i), 142 + j(i + 1), 15); c.beginPath(); c.roundRect(x - 20 + j(i), 158, 40, 16, 6); c.fill(); if (T.scared) { line(8, [x - 18, 170], [x - 21, 122 + j(i)]); line(8, [x + 18, 170], [x + 21, 122 - j(i)]) } }
      oval(500, 140, 14); c.fillRect(484, 156, 32, 18); c.fillRect(484, 124, 36, 7);
      cut(() => { line(5, [300, 214], [300, 240]); line(5, [330, 214], [330, 240]); for (const m of T.mess) { oval(m[0], m[1], m[2]); if (m[3]) line(m[2] * .7, [m[0], m[1]], [m[0], min(242, m[1] + m[3])]) } });
      for (const wx of [114, 178, 412, 476]) { solid(() => oval(wx, 274, 25)); cut(() => { for (let i = 0; i < 4; i++) { const a = T.turn + i * PI / 2; line(7, [wx + cos(a) * 9, 274 + sin(a) * 9], [wx + cos(a) * 17, 274 + sin(a) * 17]) } }) }
      // what it's carrying away with it
      if (T.drape) { const n = min(1, T.drape); c.strokeStyle = gore; solid(() => { c.lineWidth = halo ? 30 : 17; c.beginPath(); c.moveTo(566, 200); for (let i = 1; i <= 14; i++) c.lineTo(566 - i * 12 * n + sin(i * 1.4 - S.t * 16) * 16, 204 + i * 3.4 + cos(i * 1.4 - S.t * 16) * 15); c.stroke() }, gore) }
      c.restore();
      // it strains at the brakes, or it's off
      if (T.spin && !T.v) { c.fillStyle = c.strokeStyle = ink; for (let i = 0; i < 3; i++) { const q = (S.t * 2.4 + i / 3) % 1; c.globalAlpha = 1 - q; line(3, [T.x + 10 - q * 16, UP - [70, 48, 26][i]], [T.x - 4 - q * 20, UP - [70, 48, 26][i]]) } c.globalAlpha = 1 }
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
      solid(() => { oval(a.x, a.y - 3, w, a.fat ? 8 : 4.6); oval(a.x - w * .5, a.y - 5, w * .3, a.fat ? 9 : 5); limb(5.4, [a.x + w * .6, a.y - 4], [a.x + w * .85, a.y - 14 + tw * .4], [a.x + w * .85 + 5 + tw, a.y - 23 + tw]) }, gore);
      cut(() => { line(1.6, [a.x - w * .3, a.y - 3], [a.x + w * .3, a.y - 2]) });
    };
    const bit = b => at(b.x, b.y, b.r, b.s, b.s, () => {
      if (b.k === 'drop') return;
      const body = b.k === 'head' || b.k === 'arm' || b.k === 'leg';
      solid(() => {
        if (b.k === 'head') { oval(0, 0, 11.5); hair(b.hair, 0, 0); line(3, [-4, 10], [-5, 16]); line(3, [2, 11], [2, 18]) }
        if (b.k === 'arm') { limb(6.4, [-11, 0], [0, -3], [10, 3]); for (const e of [-3, 0, 3]) line(2, [10, 3], [16, 3 + e]) }
        if (b.k === 'leg') { limb(8, [-13, 0], [0, -4], [11, 2]); line(6, [11, 2], [13, -6]) }
        if (b.k === 'bone') { line(3.6, [-8, 0], [8, 0]); for (const q of [-9, 9]) { oval(q, -2.6, 3); oval(q, 2.6, 3) } }
        if (b.k === 'eye') oval(0, 0, 4.6);
        if (b.k === 'heart') { if (halo) { c.lineWidth = HALO; c.stroke(P().heart) } c.fill(P().heart) }
        if (b.k === 'lump') oval(0, 0, 8, 6);
        if (b.k === 'ribs') { line(3, [-10, 0], [10, 0]); for (const e of [-7, -1, 5]) line(2.4, [e, -8], [e + 2.4, 0], [e, 8]) }
        if (b.k === 'guts') { c.lineWidth = halo ? 10.5 : 5.6; c.beginPath(); for (let i = 0; i <= 22; i++) { const u = i / 22; c.lineTo(-20 + u * 40, sin(u * 15 + b.r) * 6.5) } c.stroke() }
      }, body ? ink : gore);
      cut(() => {
        if (b.k === 'head') { for (const e of [-4, 4]) { line(1.7, [e - 2.2, -4], [e + 2.2, 0]); line(1.7, [e + 2.2, -4], [e - 2.2, 0]) } oval(0, 5.5, 3, 2.2) }
        if (b.k === 'arm') oval(-11.5, 0, 1.5); if (b.k === 'leg') oval(-13.5, 0, 1.9);
        if (b.k === 'eye') { c.lineWidth = 1.4; c.beginPath(); c.arc(1, 0, 2.5, 0, PI * 2); c.stroke() }
        if (b.k === 'lump') oval(-2, -2, 2, 1.2);
      });
    });

    // ---- the set
    const rails = () => {
      c.fillStyle = c.strokeStyle = ink; const flatY = () => UP;
      const tie = (x, y) => line(3.4, beside(x, -GA * 1.5, y), beside(x, GA * 1.55, y));
      const rail = (g, y, a) => { const p = []; for (let x = a; x <= W + 12; x += y === flatY ? 60 : 5) p.push(beside(x, g, y)); line(3.2, ...p) };
      for (let x = 2; x < W; x += 19) tie(x, flatY);
      if (!push) { let was = 0; for (const p of ROAD[1]) if (p.x > 250 && p.x < W + 9 && p.s - was > 19) { was = p.s; tie(p.x, sideY) } }
      rail(-GA, flatY, -12); rail(GA, flatY, -12); if (push) return;
      rail(-GA, sideY, 192); rail(GA, sideY, 192);
      // the points: a blade lies along whichever way is open
      const b = S.lever, [x0, y0] = beside(196, GA, flatY), e = beside(252, GA, sideY); cut(() => line(9, [x0 + 4, y0], [mix(252, e[0], b), mix(UP + GA * FLAT, e[1], b)])); line(4.6, [x0, y0], [mix(252, e[0], b), mix(UP + GA * FLAT, e[1], b)]);
    };
    const lever = () => { const a = mix(-.5, .5, S.lever), x = 178, y = LOW, tx = x + sin(a) * 42, ty = y - 6 - cos(a) * 42; S.knob = [tx, ty]; solid(() => { line(5.6, [x, y - 6], [tx, ty]); oval(tx, ty, 6.4); c.beginPath(); c.arc(x, y - 3, halo ? 14 : 11.5, PI, 0); c.fill(); line(6, [x - 18, y], [x + 18, y]) }) };
    const bridge = () => {
      c.fillStyle = c.strokeStyle = ink;
      for (const x of [198, 292]) { line(6, [x, DECK + 4], [x, UP - 1]); line(6, [x - 8, UP - 1], [x + 8, UP - 1]) }
      line(3, [198, DECK + 30], [222, DECK + 6]); line(3, [292, DECK + 30], [268, DECK + 6]);
      line(8, [180, DECK + 4], [309, DECK + 4]); for (let x = 186; x < 306; x += 12) cut(() => line(1.6, [x, DECK + 5], [x, DECK + 7]));
      for (const x of [184, 208, 232, 256]) line(3, [x, DECK], [x, DECK - 34]); line(3.6, [182, DECK - 35], [258, DECK - 35]); line(2, [184, DECK - 18], [256, DECK - 18]);
    };

    // ---- what happens
    const reset = () => {
      seed = 7; const one = { x: 556, y: LOW, ph: 2, dir: -1, pose: 'wave', hair: 'tuft' };
      S = { t: 0, T: 0, go: -1, lever: 0, branch: false, bits: [], pud: [], spurt: [], puff: [], sweat: 0, jolt: 0, slow: 0, floor: UP, tr: { x: 4, v: 0, turn: 0, spin: 1, shake: 1.1, mess: [], drape: 0 } };
      S.five = FIVE.map((x, i) => ({ x, y: UP, ph: i * 1.7, dir: -1, pose: PANIC[i], hair: HAIR[i], skirt: i === 1 || i === 3, after: AFTER[i], look: [0, UP - 40] }));
      S.one = push ? { x: 281, y: DECK, ph: 1, dir: 1, pose: 'stand', fat: 1, hair: 'bowler', s: .92, look: [600, DECK] } : { ...one, look: [0, UP] };
      S.you = push ? { x: 226, y: DECK, ph: 3, dir: 1, pose: 'sneak', hair: 'none', s: .94, dirFeet: 1, look: [420, UP] } : { x: 132, y: LOW, ph: 3, dir: 1, pose: 'dither', hair: 'none', dirFeet: 1, look: [500, UP] };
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
          if (q > .5 && T.x < W + 160) T.v = min(act ? 400 : 370, T.v + dt * 900);
          if (act && q > .8 && !S.hit) { for (const a of S.five) { set(a, 'gawk'); a.look = [nose(), LOW - 30]; a.dir = nose() < a.x ? -1 : 1 } S.you.look = [nose(), LOW - 30] }
        } else if (act) {
          const m = S.one; if (q < .3) set(S.you, 'sneak'); else if (q < 1.1) { set(S.you, 'shove'); S.you.x = mix(226, 243, ease((q - .3) / .2)) } else if (!S.hit) set(S.you, 'gawk');
          if (q > .42 && !m.dead) {
            set(m, 'fall'); const u = clamp((q - .5) / .42), f = clamp((q - .92) / .5); m.look = null;
            m.rot = u * .55 + f * 1.02; m.x = mix(281, 304, u) + f * 46; m.y = mix(DECK, UP, f * f) - f * (1 - f) * 20 - (f >= 1 ? 0 : 0); m.pivot = 0; m.y -= f * 27; if (f) m.x -= f * 24;
          }
          if (q > .95 && !S.hit) T.v = min(330, T.v + dt * 620);
        } else { if (q < .1) set(S.you, 'gawk'); if (q > .35 && T.x < W + 160) T.v = min(360, T.v + dt * 900); if (!S.hit) S.one.look = S.you.look = [nose(), UP - 30] }
        T.scared = q > .4;
      }
      // the trolley, and whoever's in front of it
      T.x += T.v * dt; T.turn += (T.v ? T.v / (24 * K) : T.spin * 15) * dt; T.shake = T.v ? 1.4 : T.spin * 1.1; if (T.drape) T.drape += dt * 5;
      for (const a of S.all) {
        settle(a, dt, t); if (a.dead || a === S.you) continue;
        const inway = push ? (S.five.includes(a) ? !(S.go === 0) : S.go === 0 && S.T > 1.42) : (S.branch ? a === S.one : S.five.includes(a));
        if (T.v && inway && nose() > a.x - (a.fat ? 24 : 4)) {
          a.dead = 1; a.gone = t; const big = a.fat ? 2.4 : 1; S.hit ||= t; if (a.fat) { a.x += 6; a.y = UP } burst(a, big);
          for (let i = 0; i < 5 * big; i++) T.mess.push([R(400, 540), R(180, 236), R(5, 14), R() < .4 ? R(12, 40) : 0]);
          if (a === S.five[1] || a === S.one) T.drape ||= .05;
          if (a.fat) { T.v = 0; T.spin = 0; T.wreck = t; S.jolt = 12 }
          horror(S.all, a.x, a.y - 8);
          if (!push && !S.branch || push && S.go === 1) for (const v of S.five) if (!v.dead) { v.pose = PANIC[S.five.indexOf(v)]; v.look = [nose(), UP - 40] }
        }
      }
      if (T.wreck) { const u = t - T.wreck; T.x -= 26 * dt * exp(-u * 3); T.tilt = -.1 * (1 - exp(-u * 14)) - .09 * sin(u * 13) * exp(-u * 5); if (u < 6 && R() < dt * 9) S.puff.push({ x: nose() - R(30), y: UP - R(30, 70), t: 0, r: R(3, 6) }) }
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
      const d = min(3, devicePixelRatio || 1), w = cv.clientWidth; if (!w) return; const pw = Math.round(w * d), ph = Math.round(w * d * H / W);
      if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph }
      const cs = getComputedStyle(cv); ink = cs.color; gore = cs.getPropertyValue('--gore').trim() || ink;
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, pw, ph); c.lineCap = c.lineJoin = 'round'; const k = pw / W, j = still.matches ? 0 : S.jolt; c.setTransform(k, 0, 0, k, sin(S.t * 90) * j * .5 * k, cos(S.t * 71) * j * .5 * k);
      rails(); c.fillStyle = gore;
      for (const p of S.pud) { c.fillStyle = c.strokeStyle = gore; oval(p.x, p.y, p.r, p.r * p.k + .8); if (p.drip && p.to > 8) { line(2.6, [p.x + p.r * p.o, p.y], [p.x + p.r * p.o, p.y + p.drip * p.r / p.to]) } if (p.r > 12) cut(() => line(1.5, [p.x - p.r * .55, p.y - 1], [p.x - p.r * .1, p.y - 1.4])) }
      if (push) bridge(); else lever();
      for (const a of S.all) if (a.dead) flat(a);
      const falling = push && S.go === 0 && S.T > .92; for (const a of S.all) if (!a.dead && !(a === S.one && falling)) person(a);
      trolley(S.tr); if (falling && !S.one.dead) person(S.one);
      for (const b of S.bits) if (b.k !== 'drop') bit(b);
      c.fillStyle = c.strokeStyle = gore; for (const b of S.bits) if (b.k === 'drop') { const v = clamp(hypot(b.vx, b.vy) / 230, 0, 2.6); line(b.s * 1.5, [b.x, b.y], [b.x - b.vx / 230 * b.s * v * .9, b.y - b.vy / 230 * b.s * v * .9]) }
      c.fillStyle = c.strokeStyle = ink; for (const p of S.puff) { if (p.sweat) { const u = p.t - .7; at(p.x + p.vx * u, p.y - 14 * u + 90 * u * u, atan2(p.vx, 60), .24, .24, () => c.fill(P().drop)) } else { c.globalAlpha = 1 - p.t / 1.4; c.lineWidth = 2.4; c.beginPath(); c.arc(p.x, p.y, p.r + p.t * 9, 0, PI * 2); c.stroke(); c.globalAlpha = 1 } }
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
// the scene for a question on the map, by its number in the survey list, or null if it hasn't got one
const answerScene = s => s === 24 ? trolleyScene('switch') : s === 25 ? trolleyScene('push') : null;
