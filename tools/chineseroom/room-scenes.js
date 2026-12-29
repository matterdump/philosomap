  // ---- the Chinese room. Everyone here is plain, with no face (face: 'none')
  const squig = (k, x, y, s, i) => { for (let j = 0; j < 3; j++) { const a = rnd(i * 7 + j), b = rnd(i * 7 + j + 3), yy = y + (j - 1) * 8 * s; k.curve(2.2 * s, [x - 8 * s, yy + (a - .5) * 4 * s], [x + (b - .5) * 10 * s, yy - 6 * s + a * 8 * s], [x + 8 * s, yy + (b - .5) * 4 * s]) } k.line(2 * s, [x + (rnd(i) - .5) * 8 * s, y - 13 * s], [x + (rnd(i + 1) - .5) * 8 * s, y + 13 * s]) };
  const slip = (k, x, y, i, s = 1) => { k.solid(() => k.box(x - 13 * s, y - 16 * s, 26 * s, 32 * s, 3)); k.cut(() => squig(k, x, y, s * .8, i)) };
  const walls = (k, a, b, top, slot = 150) => k.solid(() => { k.line(6, [a, slot - 15], [a, top], [b, top], [b, G + 2]); k.line(6, [a, slot + 15], [a, G + 2]) });
  const desk = (k, x) => k.solid(() => { k.line(6, [x - 50, G - 40], [x + 50, G - 40]); k.line(5, [x - 42, G - 40], [x - 42, G]); k.line(5, [x + 42, G - 40], [x + 42, G]) });
  const book = (k, x, y, f = 0) => { k.solid(() => { k.poly([x - 30, y], [x - 2, y + 4], [x - 2, y - 14], [x - 30, y - 18]); k.poly([x + 30, y], [x + 2, y + 4], [x + 2, y - 14], [x + 30, y - 18]) });
    k.cut(() => { for (const d of [-1, 1]) for (let i = 0; i < 3; i++) k.line(1.4, [x + d * 8, y - 10 + i * 4], [x + d * 24, y - 13 + i * 4]) });
    if (f > .02 && f < .98) { const w = 28 * cos(f * PI); k.solid(() => k.poly([x, y + 4], [x + w, y], [x + w, y - 18 - 6 * sin(f * PI)], [x, y - 14])) } };
  // somebody at a desk, working through the book: f is how far through a page they are
  const worker = (k, x, t, f, o = {}) => { k.man(x, G, { face: 'none', L: [-24, -44], R: f > .02 && f < .98 ? [mix(24, -8, f), -50 - 8 * sin(f * PI)] : [24, -44], ...o }); desk(k, x); book(k, x, G - 44, f) };
  // a card's trip: from a to b, through the slot at sy when there is one
  const trip = (q, a, b, sy) => sy === undefined ? [mix(a[0], b[0], q), mix(a[1], b[1], q) - sin(q * PI) * 30] : q < .5 ? [mix(a[0], b[0] - 70, q * 2), sy] : [mix(b[0] - 70, b[0], q * 2 - 1), mix(sy, b[1], ss(0, 1, q * 2 - 1))];
  // one exchange every P seconds: a question goes from A to B, the book is read, an answer comes back
  const swap = (k, t, A, B, sy, P = 6) => { const p = t % P, n = Math.floor(t / P), q1 = ss(0, 1.4, p), q2 = ss(3.2, 4.6, p), f = p > 1.5 && p < 3.1 ? ((p - 1.5) / .8) % 1 : 0;
    if (p < 1.5) slip(k, ...trip(q1, A, B, sy), n * 2, .9); else if (p < 3.2) slip(k, B[0] - 44, B[1] + 4, n * 2, .7); else if (p < 4.6) slip(k, ...trip(1 - q2, A, B, sy), n * 2 + 1, .9); else slip(k, A[0], A[1], n * 2 + 1, .9); return { f, out: p > 3.2, held: p < .1 || p > 4.6 } };
  const knob = (k, x, y, v, s) => { k.solid(() => k.oval(x, y, 22)); k.cut(() => k.oval(x, y, 16)); const r = mix(-PI * .75, PI * .75, v) - PI / 2; k.line(4, [x, y], [x + cos(r) * 14, y + sin(r) * 14]);
    for (let i = 0; i <= 6; i++) { const q = mix(-PI * .75, PI * .75, i / 6) - PI / 2; k.line(2, [x + cos(q) * 27, y + sin(q) * 27], [x + cos(q) * 32, y + sin(q) * 32]) } k.text(s, x, y + 44, 16, 800) };
  // the knob turns back and forth until you answer, then goes to the end the answer picks
  const dial = (t, a, u, to = 1) => a < 0 ? .5 - .5 * cos(t * .9) : mix(.5 - .5 * cos(t * .9), to, ss(0, 1.6, u));
  const dash = (k, x, y, w, h, t, o = 1) => k.fade(o, () => { const c = k.c; c.save(); c.setLineDash([10, 9]); c.lineDashOffset = -t * 24; c.lineWidth = 3; c.beginPath(); c.roundRect(x, y, w, h, 18); c.stroke(); c.restore() });
  const asker = (k, x, held) => k.man(x, G, { face: 'none', look: 1, R: held ? [28, -74] : [13, -34] });
  S.room = (k, t, a, u) => { floor(k); walls(k, 220, 520, 40); asker(k, 150, false); const w = swap(k, t, [178, 150], [370, G - 48], 150); worker(k, 380, t, w.f);
    if (a >= 0) { k.fade(ss(.2, 1, u), () => { k.tag('Perfect Chinese', 120, G - 112, t); k.tag(a === 0 ? 'Just shapes' : 'Do I?', 380, G - 112, t + 1) }) } };
  const cabinet = (k, x) => { k.solid(() => k.box(x - 24, G - 96, 48, 96, 3)); k.cut(() => { for (let i = 0; i < 3; i++) { k.box(x - 19, G - 90 + i * 31, 38, 26, 2) } }); for (let i = 0; i < 3; i++) k.line(3, [x - 7, G - 79 + i * 31], [x + 7, G - 79 + i * 31]) };
  const papers = (k, x, n) => { for (let i = 0; i < n; i++) k.solid(() => k.box(x - 22 + (rnd(i) - .5) * 6, G - 7 - i * 7, 44, 5, 1)) };
  S.system = (k, t, a, u) => { floor(k); walls(k, 200, 540, 40); asker(k, 120, false); const w = swap(k, t, [148, 150], [350, G - 48], 150); worker(k, 360, t, w.f); cabinet(k, 480); papers(k, 255, 6);
    const v = a < 0 ? .5 - .5 * cos(t * 1.1) : a === 0 ? mix(.5 - .5 * cos(t * 1.1), 1, ss(0, 1.2, u)) : 0, R = [[300, 104, 120, G - 98], [184, 22, 372, G - 8]].reduce((p, q) => p.map((z, i) => mix(z, q[i], v)));
    dash(k, ...R, t, a === 1 ? 1 - ss(0, 1, u) : 1);
    if (a === 0) k.fade(ss(.8, 1.6, u), () => k.tag('The whole room', 370, 72, t)); if (a === 1) k.fade(ss(.6, 1.4, u), () => k.tag('Nobody', 360, G - 112, t)) };
  const tuft = (k, x) => { k.line(2.4, [x - 5, G], [x - 8, G - 9]); k.line(2.4, [x, G], [x, G - 12]); k.line(2.4, [x + 5, G], [x + 8, G - 9]) };
  S.head = (k, t, a, u) => { floor(k); for (const x of [40, 200, 470, 520, 610]) tuft(k, x); tree(k, 580, 150); asker(k, 110, false); const w = swap(k, t, [138, G - 74], [280, G - 74]);
    k.man(300, G, { face: 'none', look: -1, L: w.out || w.f ? [-26, -72] : [-13, -34] });
    think(k, 430, 66, t, () => { if (a === 1) { const p = ss(.2, 1, u); k.line(2.5, [430, 44], [430, 44 + 44 * p]); k.fade(p, () => k.text('ABC', 408, 66, 15, 800)); for (const x of [448, 464]) squig(k, x, 66, .55, x + Math.floor(t * 2)) }
      else for (const [i, x] of [404, 430, 456].entries()) squig(k, x, 66, .6, i * 3 + Math.floor(t * 1.5)) });
    if (a === 0) k.fade(ss(.3, 1.1, u), () => k.tag('Still shapes', 300, G - 112, t)); if (a === 1) k.fade(ss(.6, 1.4, u), () => k.tag('Two minds?', 300, G - 112, t)) };
  const apple = (k, x, y) => { k.solid(() => { k.oval(x - 5, y, 9, 10); k.oval(x + 5, y, 9, 10) }); k.line(2.4, [x, y - 9], [x + 3, y - 16]) };
  S.robot = (k, t, a, u) => { floor(k); const reach = .5 - .5 * cos(t * 1.1), X = 330, step = sin(t * 1.1) * 3;
    k.solid(() => { k.line(5, [470, G - 58], [560, G - 58]); k.line(5, [480, G - 58], [480, G]); k.line(5, [550, G - 58], [550, G]) }); apple(k, 515, G - 68);
    k.solid(() => { k.line(12, [X - 18, G - 50], [X - 20, G]); k.line(12, [X + 18, G - 50], [X + 20, G]); k.box(X - 46, G - 144, 92, 98, 10); k.line(8, [X, G - 144], [X, G - 154]); k.box(X - 30, G - 186, 60, 34, 8) });
    k.cut(() => { k.oval(X + 12, G - 169, 11); k.box(X - 34, G - 134, 68, 78, 6) }); k.oval(X + 12, G - 169, 6);
    const hx = mix(X + 70, 500, reach), hy = mix(G - 100, G - 74, reach); k.solid(() => { k.line(9, [X + 44, G - 128], [mix(X + 64, 430, reach), mix(G - 116, G - 108, reach)], [hx, hy]); k.line(9, [X - 44, G - 128], [X - 60, G - 88 + step]) }); k.line(3, [hx, hy], [hx + 10, hy - 6]); k.line(3, [hx, hy], [hx + 10, hy + 6]);
    k.man(X - 8, G - 60, { s: .62, face: 'none', look: 1, L: [-14, -52], R: [22, -60] }); slip(k, X + 14, G - 106, Math.floor(t * 1.2), .55);
    for (let i = 0; i < 4; i++) { const q = (t * .6 + i / 4) % 1; k.fade(sin(q * PI), () => { k.oval(mix(X + 12, X + 14, q), mix(G - 156, G - 124, q), 2.6); k.oval(mix(X + 30, hx - 20, q), mix(G - 108, hy - 6, q), 2.6) }) }
    if (a === 0) k.fade(ss(.3, 1.1, u), () => k.tag('An apple!', 500, 52, t)); if (a === 1) k.fade(ss(.3, 1.1, u), () => k.tag('Just shapes', X, 22, t)) };
  const valve = (k, x, y, r) => { k.solid(() => k.oval(x, y, 8)); k.cut(() => k.oval(x, y, 3.5)); k.solid(() => k.at(x, y - 10, r, 1, 1, () => k.box(-10, -2, 20, 4, 2))) };
  const brain = (k, x, y, s) => k.at(x, y, 0, s, s, () => { const c = k.c; c.lineWidth = 3 / s; for (const d of [-1, 1]) { c.save(); c.scale(d, 1); c.beginPath(); c.moveTo(1, -15); c.bezierCurveTo(12, -20, 24, -12, 22, -2); c.bezierCurveTo(26, 8, 14, 15, 1, 12); c.stroke(); c.restore() } });
  S.pipes = (k, t, a, u) => { floor(k); const Y = [56, 104, 152], X = [90, 210, 330, 450, 570], wx = 330 + sin(t * .5) * 200, near = X.reduce((p, x) => abs(x - wx) < abs(p - wx) ? x : p);
    if (a === 0) k.fade(.55 * ss(.3, 1.6, u), () => brain(k, 330, 112, 5));
    for (const y of Y) k.solid(() => k.line(7, [40, y], [620, y])); X.forEach((x, i) => k.solid(() => k.line(7, [x, Y[i % 2]], [x, Y[i % 2 + 1]])));
    k.cut(() => { for (const y of Y) k.line(2.6, [40, y], [620, y]) }); Y.forEach((y, j) => { for (let i = 0; i < 9; i++) { const x = 40 + ((t * (40 + j * 14) + i * 64 + j * 20) % 580); k.oval(x, y, 2.8) } });
    X.forEach((x, i) => Y.forEach((y, j) => { if ((i + j) % 2) valve(k, x, y, x === near && j === 2 ? t * 3 : (i + j) * .7) }));
    k.man(wx, G, { face: 'none', look: sin(t * .5 + PI / 2) > 0 ? 1 : -1, walk: abs(near - wx) > 14 ? t * 7 : undefined, R: abs(near - wx) < 30 ? [near - wx, -64] : [13, -34] });
    if (a === 1) k.fade(ss(.3, 1.1, u), () => k.tag('Just plumbing', wx, G - 112, t)); if (a === 0) k.fade(ss(1, 1.8, u), () => k.tag('Like a brain', wx, G - 112, t)) };
  S.minds = (k, t, a, u) => { floor(k); const w1 = swap(k, t + 3, [92, G - 74], [158, G - 74], undefined, 6); k.man(70, G, { face: 'none', look: 1, R: w1.held ? [22, -74] : [13, -34] }); k.man(180, G, { face: 'none', look: -1, L: !w1.held ? [-22, -74] : [-13, -34] });
    walls(k, 390, 600, 50, 150); asker(k, 320, false); const w2 = swap(k, t, [348, 150], [500, G - 48], 150); worker(k, 510, t, w2.f);
    const sym = a < 0 ? '?' : a === 0 ? '=' : '≠'; k.fade(a < 0 ? .5 + .5 * sin(t * 3) : ss(.2, 1, u), () => k.text(sym, 250, 120, 48, 800)) };
  const shelf = (k, x, top) => { k.solid(() => { k.line(4, [x - 20, top], [x - 20, G]); k.line(4, [x + 20, top], [x + 20, G]); for (let y = top; y < G; y += 26) k.line(3, [x - 20, y], [x + 20, y]) }); for (let y = top + 4; y < G - 6; y += 26) for (let i = 0; i < 5; i++) k.box(x - 16 + i * 7, y + 2 + rnd(x + y + i) * 6, 5, 18 - rnd(x + y + i) * 6, 1) };
  S.stack = (k, t, a, u) => { floor(k); const v = dial(t, a, u), b = mix(340, 630, v), top = mix(110, 24, v), s = mix(1, .62, v); knob(k, 50, 50, v, 'Size'); walls(k, 120, b, top, 186);
    for (let i = 0; i < 8; i++) { const x = 270 + i * 46; k.fade(ss(x + 30, x + 50, b) * ss(0, .2, v), () => shelf(k, x, max(top + 42, mix(G - 40, top + 42, v)))) }
    k.man(180, G, { s, face: 'none', L: [-24, -44], R: [24, -44] }); k.at(180, G, 0, s, s, () => { k.solid(() => { k.line(6, [-50, -40], [50, -40]); k.line(5, [-42, -40], [-42, 0]); k.line(5, [42, -40], [42, 0]) }); k.at(-20, -54, 0, 1, 1, () => slip(k, 0, 0, Math.floor(t * 1.5), .6)); k.at(30, -42, 0, 1, 1, () => { for (let i = 0; i < Math.round(mix(2, 6, v)); i++) k.solid(() => k.box(-14, -5 - i * 6, 28, 4, 1)) }) });
    k.fade(1 - ss(.3, .5, v), () => k.text('A few slips of paper', (120 + b) / 2, top + 22, 16, 800)); k.fade(ss(.5, .7, v), () => k.text('Whole libraries of rules', (120 + b) / 2 + 40, top + 22, 18, 800));
    if (a >= 0) k.fade(ss(1.2, 2, u), () => k.tag(a === 0 ? 'Still nobody' : 'Hmm…', 180, G - 96, t)) };
  S.fast = (k, t, a, u) => { floor(k); const v = dial(t, a, u), fast = ss(.45, .75, v); knob(k, 50, 50, v, 'Speed'); walls(k, 150, 560, 40, 150);
    const rate = mix(.12, 5, v * v), f = (t * rate) % 1, x = 380 + sin(t * mix(.4, 13, v)) * mix(4, 40, v);
    k.fade(1 - fast, () => k.man(x, G, { face: 'none', L: [-24, -44], R: f > .02 && f < .98 ? [mix(24, -8, f), -50 - 8 * sin(f * PI)] : [24, -44] }));
    desk(k, 380); book(k, 380, G - 44, f); const dx = 380 + sin(t * 9) * 120;
    k.fade(fast, () => { k.man(dx, G, { s: .75, face: 'none', walk: t * 30, dir: cos(t * 9) > 0 ? 1 : -1, lean: .5 * (cos(t * 9) > 0 ? 1 : -1), L: [-24, -60], R: [24, -60] }); const d = cos(t * 9) > 0 ? 1 : -1; for (let i = 0; i < 4; i++) k.line(2.4, [dx - d * (28 + i * 6), G - 18 - i * 11], [dx - d * (58 + i * 10), G - 18 - i * 11]) }); for (let i = 0; i < Math.round(mix(1, 6, v)); i++) slip(k, 236 + (i % 3) * 22, G - 14 - Math.floor(i / 3) * 30, i + Math.floor(t * rate), .7);
    card(k, v < .5 ? 'Years for one answer' : 'Answers right away', 355, 22, 17);
    if (a >= 0) k.fade(ss(1.2, 2, u), () => k.tag(a === 0 ? 'Same program' : 'A mind?', 380, G - 116, t)) };
  S.zoom = (k, t, a, u) => { const v = dial(t, a, u, a === 1 ? 0 : 1); knob(k, 50, 50, v, 'Level');
    k.fade(1 - ss(.25, .6, v), () => { const z = mix(1, .5, v); for (let r = 0; r < 5; r++) for (let c = 0; c < 11; c++) slip(k, 380 + (c - 5) * 44 * z, 112 + (r - 2) * 44 * z, r * 11 + c + Math.floor(t * 2 + rnd(r * 11 + c) * 3), .8 * z) });
    k.fade(ss(.4, .75, v), () => { const B = [['Read the question', 260, 58], ['Recall what it knows', 500, 58], ['Get the joke', 500, 164], ['Work out a reply', 260, 164]];
      B.forEach(([s, x, y], i) => { card(k, s, x, y, 17); const [, x2, y2] = B[(i + 1) % 4]; if (i === 0) arrow(k, x + 80, y, x2 - 94, y2, 1, 3.5); if (i === 1) arrow(k, x, y + 16, x2, y2 - 16, 1, 3.5); if (i === 2) arrow(k, x - 60, y, x2 + 84, y2, 1, 3.5); if (i === 3) arrow(k, x, y - 16, x2, y2 + 16, 1, 3.5) }) });
    card(k, v < .5 ? 'Up close: one shape at a time' : 'From further back: what the parts do', 380, 236, 16) };
