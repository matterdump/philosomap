  // ---- the Chinese room. Everyone here is plain, with no face (face: 'none'). You're the one inside, in red
  const squig = (k, x, y, s, i) => { for (let j = 0; j < 3; j++) { const a = rnd(i * 7 + j), b = rnd(i * 7 + j + 3), yy = y + (j - 1) * 8 * s; k.curve(2.6 * s, [x - 8 * s, yy + (a - .5) * 4 * s], [x + (b - .5) * 10 * s, yy - 6 * s + a * 8 * s], [x + 8 * s, yy + (b - .5) * 4 * s]) } k.line(2.4 * s, [x + (rnd(i) - .5) * 8 * s, y - 13 * s], [x + (rnd(i + 1) - .5) * 8 * s, y + 13 * s]) };
  const slip = (k, x, y, i, s = 1) => { k.solid(() => k.box(x - 13 * s, y - 16 * s, 26 * s, 32 * s, 2), 'w', 2.4); squig(k, x, y, s * .8, i) };
  const walls = (k, a, b, top, slot = 150) => { k.soft(.5, () => k.on('w', () => k.box(a, top, b - a, G + 2 - top))); k.solid(() => { k.line(5, [a, slot - 17], [a, top], [b, top], [b, G - 1]); k.line(5, [a, slot + 17], [a, G - 1]) }, 'b') };
  const desk = (k, x) => { k.solid(() => { k.line(4, [x - 42, G - 38], [x - 42, G - 2]); k.line(4, [x + 42, G - 38], [x + 42, G - 2]) }, 'b'); k.solid(() => k.line(5, [x - 50, G - 39], [x + 50, G - 39]), 'b') };
  const book = (k, x, y, f = 0) => { k.solid(() => { k.poly([x - 30, y], [x - 1, y + 4], [x - 1, y - 14], [x - 30, y - 18]); k.poly([x + 30, y], [x + 1, y + 4], [x + 1, y - 14], [x + 30, y - 18]) }, 'w', 2.6); k.line(2.4, [x, y + 4], [x, y - 14]);
    for (const d of [-1, 1]) for (let i = 0; i < 3; i++) k.line(1.8, [x + d * 8, y - 9 + i * 4], [x + d * 24, y - 12 + i * 4]);
    if (f > .02 && f < .98) { const w = 28 * cos(f * PI); k.solid(() => k.poly([x, y + 4], [x + w, y], [x + w, y - 18 - 6 * sin(f * PI)], [x, y - 14]), 'w', 2.4) } };
  // somebody at a desk, working through the book: f is how far through a page they are
  const worker = (k, x, t, f, o = {}) => { k.man(x, G, { face: 'none', L: [-24, -44], R: f > .02 && f < .98 ? [mix(24, -8, f), -50 - 8 * sin(f * PI)] : [24, -44], ...o }); desk(k, x); book(k, x, G - 46, f) };
  // a card's trip: from a to b, through the slot at sy when there is one
  const trip = (q, a, b, sy) => sy === undefined ? [mix(a[0], b[0], q), mix(a[1], b[1], q) - sin(q * PI) * 30] : q < .5 ? [mix(a[0], b[0] - 70, q * 2), sy] : [mix(b[0] - 70, b[0], q * 2 - 1), mix(sy, b[1], ss(0, 1, q * 2 - 1))];
  // one exchange every P seconds: a question goes from A to B, the book is read, an answer comes back
  const swap = (k, t, A, B, sy, P = 6) => { const p = t % P, n = Math.floor(t / P), q1 = ss(0, 1.4, p), q2 = ss(3.2, 4.6, p), f = p > 1.5 && p < 3.1 ? ((p - 1.5) / .8) % 1 : 0;
    if (p < 1.5) slip(k, ...trip(q1, A, B, sy), n * 2, .9); else if (p < 3.2) slip(k, B[0] - 44, B[1] + 4, n * 2, .7); else if (p < 4.6) slip(k, ...trip(1 - q2, A, B, sy), n * 2 + 1, .9); else slip(k, A[0], A[1], n * 2 + 1, .9); return { f, out: p > 3.2, held: p < .1 || p > 4.6 } };
  const knob = (k, x, y, v, s) => { k.solid(() => k.oval(x, y, 19), 'y'); const r = mix(-PI * .75, PI * .75, v) - PI / 2; k.line(4.4, [x, y], [x + cos(r) * 14, y + sin(r) * 14]);
    for (let i = 0; i <= 6; i++) { const q = mix(-PI * .75, PI * .75, i / 6) - PI / 2; k.line(2.8, [x + cos(q) * 28, y + sin(q) * 28], [x + cos(q) * 33, y + sin(q) * 33]) } words(k, s, x, y + 46, 21) };
  // the knob turns back and forth until you answer, then goes to the end the answer picks
  const dial = (t, a, u, to = 1) => a < 0 ? .5 - .5 * cos(t * .9) : mix(.5 - .5 * cos(t * .9), to, ss(0, 1.6, u));
  const loop = (k, x, y, w, h, t, o = 1) => k.soft(o, () => k.dash([11, 10], -t * 24, () => { const c = k.c; c.lineWidth = 4; c.beginPath(); c.roundRect(x, y, w, h, 18); c.stroke() }));
  const asker = (k, x, held) => k.man(x, G, { col: 's', face: 'none', look: 1, R: held ? [28, -74] : [13, -34] });
  S.room = (k, t, a, u) => { floor(k); walls(k, 220, 520, 40); asker(k, 150, false); worker(k, 380, t, (t % 6) > 1.5 && (t % 6) < 3.1 ? (((t % 6) - 1.5) / .8) % 1 : 0); swap(k, t, [178, 150], [370, G - 48], 150);
    if (a >= 0) k.fade(ss(.2, 1, u), () => { k.tag('Perfect Chinese', 110, G - 114, t); k.tag(a === 0 ? 'Just shapes' : 'Do I?', 380, G - 114, t + 1) }) };
  const cabinet = (k, x) => { k.solid(() => k.box(x - 24, G - 96, 48, 97, 3), 'g'); for (let i = 0; i < 3; i++) { k.solid(() => k.box(x - 18, G - 90 + i * 31, 36, 24, 2), 'g', 2); k.line(3.4, [x - 6, G - 79 + i * 31], [x + 6, G - 79 + i * 31]) } };
  const papers = (k, x, n) => { for (let i = 0; i < n; i++) k.solid(() => k.box(x - 22 + (rnd(i) - .5) * 6, G - 6 - i * 7, 44, 5, 1), 'w', 2) };
  S.system = (k, t, a, u) => { floor(k); walls(k, 200, 540, 40); asker(k, 120, false); worker(k, 360, t, (t % 6) > 1.5 && (t % 6) < 3.1 ? (((t % 6) - 1.5) / .8) % 1 : 0); swap(k, t, [148, 150], [350, G - 48], 150); cabinet(k, 480); papers(k, 255, 6);
    const v = a < 0 ? .5 - .5 * cos(t * 1.1) : a === 0 ? mix(.5 - .5 * cos(t * 1.1), 1, ss(0, 1.2, u)) : 0, R = [[300, 104, 120, G - 98], [184, 22, 372, G - 8]].reduce((p, q) => p.map((z, i) => mix(z, q[i], v)));
    loop(k, ...R, t, a === 1 ? 1 - ss(0, 1, u) : 1);
    if (a === 0) k.fade(ss(.8, 1.6, u), () => k.tag('The whole room', 370, 74, t)); if (a === 1) k.fade(ss(.6, 1.4, u), () => k.tag('Nobody', 360, G - 114, t)) };
  S.head = (k, t, a, u) => { floor(k); for (const x of [40, 200, 470, 520, 616]) tuftOf(k, x); tree(k, 576, 150); asker(k, 110, false);
    { const p = t % 6; k.man(300, G, { face: 'none', look: -1, L: p > 1.5 && p < 4.7 ? [-26, -72] : [-13, -34] }) } swap(k, t, [138, G - 74], [280, G - 74]);
    think(k, 430, 66, t, () => { if (a === 1) { const p = ss(.2, 1, u); k.line(3, [430, 42], [430, 42 + 48 * p]); k.soft(p, () => words(k, 'ABC', 407, 66, 20)); for (const x of [448, 464]) squig(k, x, 66, .6, x + Math.floor(t * 2)) }
      else for (const [i, x] of [404, 430, 456].entries()) squig(k, x, 66, .7, i * 3 + Math.floor(t * 1.5)) });
    if (a === 0) k.fade(ss(.3, 1.1, u), () => k.tag('Still shapes', 290, G - 114, t)); if (a === 1) k.fade(ss(.6, 1.4, u), () => k.tag('Two minds?', 290, G - 114, t)) };
  const apple = (k, x, y) => { k.solid(() => { k.oval(x - 5, y, 8, 9); k.oval(x + 5, y, 8, 9) }, 'r'); k.line(3, [x, y - 9], [x + 3, y - 16]); k.on('g', () => k.oval(x + 9, y - 14, 5, 2.6, -.4)) };
  S.robot = (k, t, a, u) => { floor(k); const reach = .5 - .5 * cos(t * 1.1), X = 330, step = sin(t * 1.1) * 3;
    k.solid(() => { k.line(4, [480, G - 54], [480, G - 2]); k.line(4, [550, G - 54], [550, G - 2]) }, 'b'); k.solid(() => k.line(5, [470, G - 56], [560, G - 56]), 'b'); apple(k, 515, G - 70);
    k.solid(() => k.line(8, [X - 44, G - 128], [X - 60, G - 88 + step]), 'a'); k.solid(() => { k.line(9, [X - 18, G - 50], [X - 20, G - 4]); k.line(9, [X + 18, G - 50], [X + 20, G - 4]) }, 'a'); k.solid(() => k.line(7, [X, G - 144], [X, G - 154]), 'a'); k.solid(() => k.box(X - 30, G - 186, 60, 34, 8), 'a'); k.solid(() => k.box(X - 46, G - 144, 92, 98, 10), 'a'); k.solid(() => k.box(X - 35, G - 135, 70, 80, 6), 'w', 2.6);
    k.solid(() => k.oval(X + 12, G - 169, 10), 's', 2.6); k.oval(X + 14, G - 169, 5);
    k.clip(c => c.rect(X - 35, G - 135, 70, 80), () => k.man(X - 8, G - 58, { s: .62, face: 'none', look: 1, L: [-14, -52], R: [22, -60], air: 1 })); slip(k, X + 16, G - 106, Math.floor(t * 1.2), .55);
    const hx = mix(X + 70, 500, reach), hy = mix(G - 100, G - 74, reach); k.solid(() => { k.line(3, [hx, hy], [hx + 11, hy - 7]); k.line(3, [hx, hy], [hx + 11, hy + 7]) }, 'a', 2.6); k.solid(() => k.line(8, [X + 46, G - 128], [mix(X + 64, 430, reach), mix(G - 116, G - 108, reach)], [hx, hy]), 'a');
    for (let i = 0; i < 4; i++) { const q = (t * .6 + i / 4) % 1; k.soft(sin(q * PI), () => k.solid(() => { k.oval(mix(X + 12, X + 14, q), mix(G - 156, G - 124, q), 2.6); k.oval(mix(X + 30, hx - 20, q), mix(G - 108, hy - 6, q), 2.6) }, 'y', 2)) }
    if (a === 0) k.fade(ss(.3, 1.1, u), () => k.tag('An apple!', 506, 60, t)); if (a === 1) k.fade(ss(.3, 1.1, u), () => k.tag('Just shapes', X, 24, t)) };
  const valve = (k, x, y, r) => { k.solid(() => k.oval(x, y, 8), 'a'); k.solid(() => k.at(x, y - 11, r, 1, 1, () => k.box(-10, -2, 20, 4, 2)), 'r', 2.4); k.oval(x, y, 2.6) };
  const wholeBrain = (k, x, y, s) => { halfBrain(k, x, y, 1, s); halfBrain(k, x, y, -1, s) };
  S.pipes = (k, t, a, u) => { floor(k); const Y = [56, 104, 152], X = [90, 210, 330, 450, 570], wx = 330 + sin(t * .5) * 200, near = X.reduce((p, x) => abs(x - wx) < abs(p - wx) ? x : p);
    if (a === 0) k.fade(.9 * ss(.3, 1.6, u), () => k.at(330, 104, 0, .94, .94, () => { const half = d => k.shape(c => { c.moveTo(d * 4, -86); c.bezierCurveTo(d * 70, -108, d * 150, -72, d * 142, -12); c.bezierCurveTo(d * 160, 46, d * 84, 88, d * 4, 68) }); for (const d of [-1, 1]) { k.solid(() => half(d), 'p'); k.curve(4, [d * 30, -52], [d * 82, -72], [d * 104, -28]); k.curve(4, [d * 30, 0], [d * 76, -26], [d * 116, 14]); k.curve(4, [d * 30, 44], [d * 62, 22], [d * 90, 50]) } }));
    k.solid(() => { X.forEach((x, i) => k.line(6, [x, Y[i % 2]], [x, Y[i % 2 + 1]])); for (const y of Y) k.line(6, [40, y], [620, y]) }, 's', 2.8);
    Y.forEach((y, j) => { for (let i = 0; i < 9; i++) { const x = 40 + ((t * (40 + j * 14) + i * 64 + j * 20) % 580); k.on('w', () => k.oval(x, y, 2.6)) } });
    X.forEach((x, i) => Y.forEach((y, j) => { if ((i + j) % 2) valve(k, x, y, x === near && j === 2 ? t * 3 : (i + j) * .7) }));
    k.man(wx, G, { face: 'none', look: sin(t * .5 + PI / 2) > 0 ? 1 : -1, walk: abs(near - wx) > 14 ? t * 7 : undefined, R: abs(near - wx) < 30 ? [near - wx, -64] : [13, -34] });
    if (a === 1) k.fade(ss(.3, 1.1, u), () => k.tag('Just plumbing', wx, G - 114, t)); if (a === 0) k.fade(ss(1, 1.8, u), () => k.tag('Like a brain', 560, 24, t)) };
  S.minds = (k, t, a, u) => { floor(k); const p1 = (t + 3) % 6, held = p1 < .1 || p1 > 4.6; k.man(70, G, { col: 's', face: 'none', look: 1, R: held ? [22, -74] : [13, -34] }); k.man(180, G, { col: 'g', face: 'none', look: -1, L: !held ? [-22, -74] : [-13, -34] }); swap(k, t + 3, [92, G - 74], [158, G - 74], undefined, 6);
    walls(k, 390, 600, 50, 150); asker(k, 320, false); worker(k, 510, t, (t % 6) > 1.5 && (t % 6) < 3.1 ? (((t % 6) - 1.5) / .8) % 1 : 0); swap(k, t, [348, 150], [500, G - 48], 150);
    k.soft(a < 0 ? .5 + .5 * sin(t * 3) : ss(.2, 1, u), () => words(k, a < 0 ? '?' : a === 0 ? '=' : '≠', 250, 110, 56)) };
  const shelf = (k, x, top) => { const C = ['r', 's', 'g', 'v', 'o', 'y']; k.on('b', () => k.box(x - 20, top, 40, G - top)); for (let y = top; y < G - 10; y += 26) for (let i = 0; i < 5; i++) { const d = rnd(x + y + i) * 6, h = min(20, G - y - 5) - d; k.on(C[Math.floor(rnd(x * 3 + y + i * 5) * 6)], () => k.box(x - 17 + i * 7, y + 4 + d, 6, h, 1)) } for (let y = top; y < G; y += 26) k.line(3, [x - 20, y], [x + 20, y]); k.line(3.4, [x - 20, top], [x - 20, G]); k.line(3.4, [x + 20, top], [x + 20, G]) };
  S.stack = (k, t, a, u) => { floor(k); const v = dial(t, a, u), b = mix(340, 630, v), top = mix(110, 24, v), s = mix(1, .62, v); walls(k, 120, b, top, 186); knob(k, 50, 50, v, 'Size');
    for (let i = 0; i < 8; i++) { const x = 270 + i * 46; k.fade(ss(x + 30, x + 50, b) * ss(0, .2, v), () => shelf(k, x, max(top + 46, mix(G - 40, top + 46, v)))) }
    k.man(180, G, { s, face: 'none', L: [-24, -44], R: [24, -44] }); k.at(180, G, 0, s, s, () => { k.solid(() => { k.line(4, [-42, -38], [-42, -2]); k.line(4, [42, -38], [42, -2]) }, 'b'); k.solid(() => k.line(5, [-50, -39], [50, -39]), 'b'); slip(k, -20, -56, Math.floor(t * 1.5), .6); for (let i = 0; i < Math.round(mix(2, 6, v)); i++) k.solid(() => k.box(16, -48 - i * 6, 28, 4, 1), 'w', 2) });
    k.soft(1 - ss(.3, .5, v), () => words(k, 'A few slips of paper', (120 + b) / 2 + 6, top + 24, 21)); k.soft(ss(.5, .7, v), () => words(k, 'Whole libraries of rules', (120 + b) / 2 + 20, top + 23, 22));
    if (a >= 0) k.fade(ss(1.2, 2, u), () => k.tag(a === 0 ? 'Still nobody' : 'Hmm…', 180, G - 88, t)) };
  S.fast = (k, t, a, u) => { floor(k); const v = dial(t, a, u), fast = ss(.45, .75, v); walls(k, 150, 560, 40, 150); knob(k, 50, 50, v, 'Speed');
    const rate = mix(.12, 5, v * v), f = (t * rate) % 1, x = 380 + sin(t * mix(.4, 13, v)) * mix(4, 40, v);
    k.fade(1 - fast, () => k.man(x, G, { face: 'none', L: [-24, -44], R: f > .02 && f < .98 ? [mix(24, -8, f), -50 - 8 * sin(f * PI)] : [24, -44] }));
    desk(k, 380); book(k, 380, G - 46, f); const dx = 380 + sin(t * 9) * 120;
    k.fade(fast, () => { const d = cos(t * 9) > 0 ? 1 : -1; k.man(dx, G, { s: .75, face: 'none', walk: t * 30, dir: d, lean: .5 * d, L: [-24, -60], R: [24, -60] }); for (let i = 0; i < 4; i++) k.line(3, [dx - d * (28 + i * 6), G - 18 - i * 11], [dx - d * (58 + i * 10), G - 18 - i * 11]) }); for (let i = 0; i < Math.round(mix(1, 6, v)); i++) slip(k, 184 + (i % 3) * 24, G - 14 - Math.floor(i / 3) * 30, i + Math.floor(t * rate), .7);
    card(k, v < .5 ? 'Years for one answer' : 'Answers right away', 355, 68, 22, 'y');
    if (a >= 0) k.fade(ss(1.2, 2, u), () => k.tag(a === 0 ? 'Same program' : 'A mind?', 380, G - 112, t)) };
  S.zoom = (k, t, a, u) => { const v = dial(t, a, u, a === 1 ? 0 : 1); knob(k, 46, 50, v, 'Level');
    k.fade(1 - ss(.25, .6, v), () => { const z = mix(1, .5, v); for (let r = 0; r < 5; r++) for (let c = 0; c < 11; c++) slip(k, 380 + (c - 5) * 44 * z, 104 + (r - 2) * 42 * z, r * 11 + c + Math.floor(t * 2 + rnd(r * 11 + c) * 3), .76 * z) });
    k.fade(ss(.4, .75, v), () => { const B = [['Read the question', 224, 54, 's'], ['Recall what it knows', 508, 54, 'g'], ['Get the joke', 508, 156, 'p'], ['Work out a reply', 224, 156, 'y']];
      arrow(k, 314, 54, 398, 54, 1, 3.6, 'w'); arrow(k, 508, 74, 508, 134, 1, 3.6, 'w'); arrow(k, 440, 156, 312, 156, 1, 3.6, 'w'); arrow(k, 224, 136, 224, 76, 1, 3.6, 'w'); B.forEach(([s, x, y, q]) => card(k, s, x, y, 20, q)) });
    words(k, v < .5 ? 'Up close: one shape at a time' : 'From further back: what the parts do', 364, 236, 22) };

  // ---- Williams: two people, each with a bubble of memories. You wear red, and yours are red too
  const mem = (k, x, y, mine, t, s = 1) => { k.solid(() => k.oval(x, y, 24 * s, 17 * s), mine ? 'r' : 's'); for (let i = 0; i < 3; i++) k.oval(x - 10 * s + i * 10 * s, y + sin(t * 2 + i) * 2, 3 * s) };
  const bolt = (k, x, y, t) => k.soft(.7 + .3 * sin(t * 20), () => k.solid(() => k.poly([x, y], [x - 12, y + 26], [x - 2, y + 26], [x - 10, y + 50], [x + 12, y + 18], [x + 2, y + 18], [x + 10, y]), 'y'));
  const bag = (k, x, y) => { k.solid(() => k.poly([x - 9, y - 16], [x + 9, y - 16], [x + 5, y - 5], [x - 5, y - 5]), 'b'); k.solid(() => k.oval(x, y + 6, 19, 17), 'b'); words(k, '$', x, y + 7, 24) };
  const swapPair = (k, t, q, A, B, s = 1, labels = true) => { k.solid(() => k.curve(2.6, [A, G - 90 * s], [(A + B) / 2, G - 150 * s], [B, G - 90 * s]), 'a', 2.4);
    k.man(A, G, { s, look: 1, face: 'calm' }); k.man(B, G, { s, col: 's', look: -1, dir: -1, face: 'calm' }); for (const x of [A, B]) k.solid(() => k.half(x, G - 77 * s, 13 * s), 'a');
    const y = G - 130 * s, h = sin(q * PI) * 40 * s; mem(k, mix(B, A, q), y + h * .5, false, t, s); mem(k, mix(A, B, q), y - h, true, t, s);
    if (labels) { under(k, 'You', A); under(k, 'Stranger', B) } };
  S.swap1 = (k, t, a, u) => { floor(k); const A = 210, B = 430, q = a < 0 ? ss(1.2, 3.2, t) : 1; swapPair(k, t, q, A, B);
    if (a < 0 && t > 3.4) k.tag('Your memories', B, G - 176, t);
    if (a >= 0) { const M = a ? A : B, Z = a ? B : A, d = ss(.2, 1.2, u); bag(k, M + 40, mix(-20, G - 22, d)); if (u > 1.2) bolt(k, Z + 34, G - 120, t) } };
  S.swap2 = (k, t, a, u) => { floor(k); const x = 360, q = a < 0 ? ss(1.4, 3.4, t) : 1; card(k, 'Tomorrow', 120, 50, 22); bolt(k, 120, 84, t);
    k.man(x, G, { look: -1, dir: -1, face: a === 0 ? 'shock' : 'calm', L: a === 0 ? [-14, -60 + sin(t * 18) * 3] : undefined, R: a === 0 ? [14, -60 - sin(t * 18) * 3] : undefined });
    k.fade(1 - q, () => mem(k, x - q * 140, G - 130 - q * 30, true, t)); mem(k, mix(620, x, q), G - 130, false, t);
    if (a === 0) k.tag('Still me', x, G - 172, t); if (a === 1) k.tag('Not me', x, G - 172, t) };
  S.swap3 = (k, t, a, u) => { floor(k); const q = ss(.6, 2.6, (t % 6)); words(k, 'Told from outside', 155, 26, 21); words(k, 'Told from inside', 480, 26, 21); k.line(3, [320, 14], [320, G]);
    swapPair(k, t, q, 80, 230, .8, false); k.man(480, G, { s: .8, look: -1, face: 'calm' }); k.fade(1 - q, () => mem(k, 480 - q * 80, G - 104, true, t, .8)); mem(k, mix(600, 480, q), G - 104, false, t, .8);
    if (a === 0) { k.tag('Me', 80, G - 150, t); k.tag('Me', 480, G - 150, t) } if (a === 1) k.tag('Me', mix(80, 230, q), G - 150, t); if (a === 2) k.fade(ss(.3, 1.2, u), () => ghost(k, 320, max(60, 120 - u * 10), t, .8)) };

  // ---- Mary's room. Inside, everything is black, white and grey, Mary too, until the end
  const RED = '#e4504f', BLUE = '#6aa8ff'; // stronger than the rest, since the colour is the point
  const room = (k, door, f) => { k.soft(.75, () => k.on('w', () => k.box(60, 44, 270, G - 42))); const dz = PI / 2 - door * 1.25; k.solid(() => { k.line(6, [60, G - 1], [60, 44], [330, 44], [330, 70]); k.line(6, [330, 182], [330, G - 1]) }, 'a'); k.solid(() => k.line(5, [330, 72], [330 + cos(dz) * 110, 72 + sin(dz) * 110]), 'a');
    k.solid(() => k.box(80, G - 70, 80, 71, 3), 'a'); for (let i = 0; i < 4; i++) k.solid(() => k.box(88 + i * 17, G - 62, 10, 26, 1), i % 2 ? 'k' : 'w', 2); k.line(3, [80, G - 32], [160, G - 32]); k.solid(() => k.box(220, 66, 90, 62, 6), 'k'); k.on('w', () => k.box(226, 72, 78, 50, 3)); const P = []; for (let i = 0; i < 20; i++) P.push([230 + i * 3.7, 98 + sin(i * .9) * 10]); k.line(3, ...P); f?.() };
  const tomato = (k, x, y, col, grey) => { k.solid(() => k.line(4, [x, y + 22], [x, G - 3]), grey ? 'a' : 'b'); k.solid(() => k.oval(x, y, 17, 15), col); k.solid(() => k.poly([x - 8, y - 14], [x - 3, y - 17], [x, y - 23], [x + 3, y - 17], [x + 8, y - 14], [x, y - 9]), grey ? 'a' : 'g', 2.4); k.solid(() => k.box(x - 26, y + 17, 52, 6, 2), grey ? 'a' : 'b') };
  const mary = (k, x, y, o) => k.man(x, y, { col: 'a', hair: 'pony', ...o });
  S.mary1 = (k, t, a, u) => { floor(k); const tt = a < 0 ? t : 99, door = ss(2, 3, tt), x = mix(200, 420, ss(3, 4.6, tt)), seen = ss(4.6, 5.2, tt);
    room(k, door); tomato(k, 520, G - 70, 'a', 1); k.fade(seen, () => tomato(k, 520, G - 70, RED));
    mary(k, x, G, { walk: tt > 3 && tt < 4.6 ? t * 9 : undefined, look: 1, face: seen > .5 ? 'shock' : 'calm', R: tt < 2 ? [20, -50] : undefined }); if (tt < 2) k.solid(() => k.box(x + 14, G - 62, 18, 14, 2), 'w', 2.4);
    if (a === 0) think(k, 440, 50, t, () => { k.solid(() => k.oval(426, 50, 11), RED, 2.6); words(k, '!', 456, 50, 32) }); if (a === 1) think(k, 440, 50, t, () => words(k, 'Knew it', 440, 50, 22)) };
  S.mary2 = (k, t, a, u) => { floor(k); room(k, 1); tomato(k, 560, G - 70, RED); const x = 430; mary(k, x, G, { look: 1, face: 'calm', R: a === 1 ? [30, -58 + sin(t * 6) * 4] : undefined });
    if (a < 0) think(k, x + 20, 56, t, () => words(k, '?', x + 20, 56, 34));
    if (a === 0) { k.fade(ss(0, .8, u), () => { k.solid(() => k.box(x + 10, 46, 50, 62, 4), RED); k.line(3, [x + 18, 58], [x + 52, 58]); k.line(3, [x + 18, 70], [x + 44, 70]) }); k.tag('A new fact', x + 35, 24, t) }
    if (a === 1) { k.line(5, [x + 22, G - 58], [x + 44, G - 86]); k.fade(ss(.3, 1.4, u), () => k.solid(() => k.box(x + 34, G - 134, 44, 40, 4), RED)); k.tag('A new skill', x + 56, G - 160, t) }
    if (a === 2) { k.fade(ss(0, 1, u), () => k.solid(() => k.ring(6, x + 35, 80, 36 + sin(t * 4) * 1.5, 38 + sin(t * 4) * 1.5), RED, 2.4)); k.solid(() => k.box(x + 14, 55, 42, 50, 4), 'w'); k.line(3, [x + 22, 68], [x + 48, 68]); k.line(3, [x + 22, 80], [x + 42, 80]); k.tag('Old fact, new way', x + 35, 24, t) } };
  const banana = (k, x, y, col, r = 0) => k.at(x, y, r, 1, 1, () => { k.line(5, [30, -8], [34, -14]); k.solid(() => k.shape(c => { c.moveTo(-28, -8); c.quadraticCurveTo(0, 22, 31, -8); c.quadraticCurveTo(0, 6, -28, -8) }), col) });
  S.mary3 = (k, t, a, u) => { floor(k); room(k, 1); const tt = a < 0 ? t : 99, cx = mix(700, 500, ss(.3, 2.2, tt)), x = 410;
    mary(k, x, G, { look: 1, face: a === 0 ? 'shock' : 'calm', R: tt > 2.4 ? [26, -50] : undefined }); k.man(cx, G, { col: 'g', look: -1, dir: -1, walk: tt < 2.2 ? t * 9 : undefined, face: a === 0 ? 'sad' : 'happy', L: [-28, -50] });
    banana(k, mix(cx - 34, x + 40, ss(2.2, 3, tt)), G - 58, BLUE, -.2);
    if (a === 0) k.tag('You tried to trick me!', x, G - 114, t); if (a === 1) think(k, x + 20, 60, t, () => words(k, 'Yellow?', x + 20, 60, 22)) };
  const robotAt = (k, x, glow, t, o = {}) => { k.line(5, [x - 16, G - 60], [x - 28, G - 38]); k.line(5, [x + 16, G - 60], o.arm ? [x + 30, G - 70] : [x + 28, G - 38]); k.solid(() => { k.line(4, [x - 8, G - 26], [x - 10, G - 3]); k.line(4, [x + 8, G - 26], [x + 10, G - 3]) }, 'a'); k.line(4, [x, G - 104], [x, G - 116]); k.solid(() => k.oval(x, G - 118, 3.5), 'w', 2.4); k.solid(() => k.box(x - 17, G - 104, 34, 32, 5), 'a'); k.solid(() => k.box(x - 16, G - 66, 32, 40, 4), 'a');
    k.solid(() => k.box(x - 11, G - 98, 22, 18, 3), 'w', 2.4); if (glow > 0) k.fade(glow, () => k.on(RED, () => k.box(x - 11, G - 98, 22, 18, 3))); k.solid(() => k.oval(x, G - 46, 7), 'w', 2.4); k.at(x, G - 46, o.dial || 0, 1, 1, () => k.line(3, [0, 0], [0, -6])) };
  S.mary4 = (k, t, a, u) => { floor(k); const tt = a < 0 ? t : 99, turn = ss(.5, 3, tt) * 4, door = ss(3.6, 4.4, tt), x = mix(190, 420, ss(4.4, 5.8, tt));
    room(k, door); tomato(k, 540, G - 70, RED); robotAt(k, x, ss(1, 3, tt), t, { dial: turn, arm: tt < 3 });
    if (tt > 1.4 && tt < 3.6) k.tag('Setting myself to red', 190, 40, t); if (a === 0) think(k, x + 26, 46, t, () => words(k, '!', x + 26, 46, 34)); if (a === 1) k.tag('Just as I set it', x, 52, t) };

  // ---- the experience machine
  const tank = (k, t, lvl = 1, f) => { const x0 = 360, x1 = 520, y0 = 70, y = mix(G - 6, y0 + 30, lvl); k.soft(.55, () => k.on('w', () => k.box(x0, y0, x1 - x0, G - y0)));
    if (lvl > .02) { k.soft(.85, () => k.on('s', () => k.shape(c => { c.moveTo(x0, G); for (let x = x0; x <= x1; x += 8) c.lineTo(x, y + sin(t * 1.5 + x / 14) * 2); c.lineTo(x1, G) }))); const P = []; for (let x = x0; x <= x1; x += 8) P.push([x, y + sin(t * 1.5 + x / 14) * 2]); k.line(3, ...P); for (let i = 0; i < 5; i++) { const q = (t * .4 + i / 5) % 1, by = mix(G - 10, y + 10, q); if (by > y + 6) k.ring(2.2, x0 + 24 + i * 28 + sin(t + i) * 4, by, 3.4) } } f?.(y);
    k.line(6, [x0, y0], [x0, G], [x1, G], [x1, y0]); k.on('w', () => k.line(4, [x0 + 11, y0 + 10], [x0 + 11, y0 + 50]));
    k.solid(() => k.box(560, G - 120, 60, 121, 5), 'v'); for (let i = 0; i < 3; i++) k.solid(() => k.oval(575 + i * 15, G - 100, 4), i === Math.floor(t * 2) % 3 ? 'y' : 'w', 2.2); k.solid(() => k.box(572, G - 82, 36, 22, 3), 's', 2.4); k.line(2.6, [576, G - 70], [584, G - 70], [588, G - 78], [594, G - 64], [598, G - 70], [604, G - 70]); return y };
  const dream = (k, t, x, y) => { think(k, x, y, t, () => { for (let i = 0; i < 3; i++) { const z = t * .8 + i * 2.1, r = 8 + 2 * sin(t * 3 + i), P = []; for (let j = 0; j < 10; j++) { const w = j * PI / 5 - PI / 2, q = j % 2 ? r * .5 : r; P.push([x - 24 + i * 24 + cos(w) * q, y + sin(z) * 4 + sin(w) * q]) } k.solid(() => k.poly(...P), ['y', 'p', 'o'][i], 2.2) } }) };
  const floater = (k, t, y) => { k.man(476 + sin(t) * 3, y + 34, { lying: 1, face: 'sleep', L: [-13, -34], R: [13, -34] }); k.solid(() => k.line(2.6, [404, y + 20], [420, 60], [590, 60], [590, G - 122]), 'r', 2.2) };
  S.exp1 = (k, t, a, u) => { floor(k); const tt = a === 0 ? u : 0;
    tank(k, t, 1, y => { if (a === 0 && tt > 2.2) floater(k, t, y) });
    if (a !== 0 || tt < 2.2) { const x = a === 1 ? mix(240, -60, ss(.2, 3, u)) : mix(240, 340, ss(0, 1.4, tt)), up = a === 0 ? ss(1.4, 2.2, tt) : 0; if (x > -50) k.man(x + up * 60, G - sin(up * PI) * 80 - up * 30, { walk: a === 1 || (a === 0 && tt < 1.4) ? t * 9 : undefined, dir: a === 1 ? -1 : 1, look: a === 1 ? -1 : 1, face: a === 1 ? 'happy' : 'calm', air: up > 0 }) }
    if (a === 0 && tt > 2.6) dream(k, t, 460, 34); if (a < 0) k.tag('For life?', 440, 40, t) };
  S.exp2 = (k, t, a, u) => { floor(k); tank(k, t, 1, y => floater(k, t, y)); dream(k, t, 460, 34);
    const yr = 1 + Math.floor(t / 3); card(k, 'Year ' + (yr * 2 - 1) + ' to ' + yr * 2, 135, 40, 22);
    for (let i = 0; i < 9; i++) { const b = (i + yr) % 9, out = b === 0 ? sin(min(1, t % 3) * PI) * 30 : 0; k.solid(() => k.box(66 + i * 16, G - 104 + (i % 2) * 4 - out, 11, 40 - (i % 2) * 4, 2), b === 0 ? 'y' : ['s', 'g', 'v', 'o', 'p'][i % 5], 2.4) } k.solid(() => { k.box(58, G - 111, 156, 5, 2) }, 'b', 2.4); k.solid(() => k.box(58, G - 61, 156, 6, 2), 'b', 2.4);
    if (a >= 0) k.tag(a ? 'No difference' : 'Better', 274, 92, t) };
  S.exp3 = (k, t, a, u) => { floor(k); const out = a === 0 ? ss(.4, 1.2, u) : 0, lvl = 1 - (a === 0 ? ss(1.2, 2.6, u) : 0);
    k.line(4, [326 - out * 60, 128], [400 - out * 30, 128]); tank(k, t, lvl, y => { if (a === 0 && u > 2.6) k.man(440, G, { face: 'shock', look: -1, dir: -1 }); else floater(k, t, y) });
    k.solid(() => k.box(300 - out * 60, 119, 26, 18, 3), 'o');
    if (a !== 0 || u < 1.2) dream(k, t, 460, 34);
    if (a < 0) k.tag('Unplug?', 296, 92, t); if (a === 0 && u > 2.6) { k.solid(() => k.box(110, G - 120, 70, 121, 4), 'b'); k.solid(() => k.box(120, G - 110, 50, 111, 2), 'w', 2.4); words(k, '?', 145, G - 56, 42); k.tag('Real life', 145, G - 148, t) } if (a === 1) k.tag('Staying', 292, 92, t) };
  S.exp4 = (k, t, a, u) => { floor(k); const X = [120, 320, 520], P = [54, 13, 50], L = ['Unknown', 'Prison', 'Monaco'];
    X.forEach((x, i) => { k.solid(() => k.box(x - 38, 80, 76, 147, 4), 'b'); k.solid(() => k.box(x - 28, 90, 56, 136, 2), i === 2 ? 's' : 'w', 2.4); if (i === 0) words(k, '?', x, 134, 42);
      if (i === 1) for (let j = 0; j < 4; j++) k.line(4.4, [x - 18 + j * 12, 90], [x - 18 + j * 12, 226]);
      if (i === 2) { k.solid(() => k.line(4, [x + 6, 180], [x + 2, 132]), 'b', 2.4); k.solid(() => { for (const z of [-2.6, -1.9, -1.2, -.5]) k.curve(4, [x + 2, 130], [x + 2 + cos(z) * 14, 123 + sin(z) * 12], [x + 2 + cos(z) * 22, 132 + sin(z) * 10]) }, 'g', 2.2); k.solid(() => k.oval(x - 15, 104, 6), 'y', 2.4) }
      const h = (a < 0 ? ss(.5 + i * .4, 1.6 + i * .4, t) : 1) * P[i] * .8; if (h > 1) k.solid(() => k.box(x - 28, G - h, 56, h, 2), 'r', 2.4); under(k, P[i] + '% unplug', x); words(k, L[i], x, 63, 21) });
    if (a >= 0) k.tag(['Status quo', 'Reality, up to a point', 'What’s outside'][a], 320, 26, t) };
  // Kagan's deceived businessman: he smiles; behind his back, faint until you answer, what's really going on
  S.exp5 = (k, t, a, u) => { floor(k); const X = 320, see = a === 1 ? ss(0, 1, u) : 0;
    k.fade(.45 + .55 * see, () => { k.man(90, G, { col: 's', hair: 'pony', skirt: 1, look: 1, face: 'happy', R: [20, -46] }); k.man(130, G, { col: 'o', look: -1, dir: -1, face: 'happy', L: [-20, -46] }); heart(k, 110, G - 112 + sin(t * 2) * 3, 1.1);
      const px = 520 + ((t * 30) % 140); k.man(px, G, { col: 'g', walk: t * 9, look: 1, face: 'happy', R: [26, -44] }); bag(k, px + 38, G - 52);
      for (const [x, d, col] of [[220, 1, 'p'], [430, -1, 'b']]) { k.man(x, G, { s: .85, col, look: d, dir: d, face: 'happy', L: [-10, -60 + sin(t * 9) * 3], R: [10, -60 - sin(t * 9) * 3] }); words(k, 'ha ha', x, G - 94 + sin(t * 9) * 2, 20) } });
    k.man(X, G, { col: 'v', face: 'happy', look: 0, L: [-14, -36], R: [14, -36] }); k.solid(() => k.poly([X - 3, G - 54], [X + 3, G - 54], [X + 4, G - 38], [X, G - 34], [X - 4, G - 38]), 'y', 1.8);
    think(k, X - 40, 52, t, () => { heart(k, X - 56, 51, 1.1); heart(k, X - 24, 51, 1.1) }, -1);
    if (a < 0) k.tag('Behind his back', 110, 70, t); if (a === 0) k.tag('A good life', 470, 60, t); if (a === 1) k.tag('A bad life', 470, 60, t) };

  // ---- Dennett, where am I? A brain in a vat, joined by radio to a body
  const bubbles = (k, x, y, n, gap, rise, t) => { for (let i = 0; i < n; i++) { const q = (t * .5 + i / n) % 1; k.ring(2, x + i * gap, y - q * rise, 2.6) } };
  const vat = (k, x, t, s = 1) => k.at(x, G, 0, s, s, () => { k.soft(.8, () => k.on('s', () => k.box(-30, -86, 60, 60))); bubbles(k, -20, -30, 3, 20, 50, t); wholeBrain(k, 0, -56, 1); k.line(5, [-30, -26], [-30, -96], [30, -96], [30, -26]); k.solid(() => k.line(5, [-34, -98], [34, -98]), 'v'); k.solid(() => k.box(-46, -26, 92, 27, 4), 'v'); k.solid(() => { k.oval(-28, -13, 3.6); k.oval(-14, -13, 3.6) }, 'y', 2) });
  const radio = (k, x1, y1, x2, y2, t, n = 1) => { for (let i = 0; i < 4; i++) { if (i >= n * 4) continue; const q = (t * .7 + i / 4) % 1, x = mix(x1, x2, q), y = mix(y1, y2, q) - sin(q * PI) * 40; { const d = x2 > x1 ? 0 : PI; k.solid(() => { k.ring(3.4, x, y, 18, 18, d - .7, d + .7); k.ring(3.4, x, y, 8, 8, d - .7, d + .7) }, 'y', 2) } } };
  const computer = (k, x) => { k.solid(() => k.box(x - 9, G - 28, 18, 18), 'a'); k.solid(() => k.box(x - 34, G - 12, 68, 13, 3), 'a'); k.solid(() => k.box(x - 42, G - 98, 84, 72, 6), 'a'); k.solid(() => k.box(x - 32, G - 88, 64, 52, 3), 's', 2.4); wholeBrain(k, x, G - 61, .8) };
  S.where1 = (k, t, a, u) => { floor(k); vat(k, 200, t); k.man(360, G, { look: -1, dir: -1, face: 'calm', L: [-22, -48] }); radio(k, 200, G - 110, 360, G - 96, t); under(k, 'Houston', 320);
    if (a < 0) k.tag('Where am I?', 430, 82, t); if (a === 0 || a === 2) k.tag('Here', 360, G - 118, t); if (a === 1 || a === 2) k.tag('Here', 200, G - 124, t + 1) };
  S.where2 = (k, t, a, u) => { const tt = a < 0 ? t : 99, cut = 1 - ss(1, 4, tt); land(k, G + 2, -9, 240); vat(k, 120, t); under(k, 'Houston', 120);
    // Tulsa, and the tunnel a mile under it
    k.solid(() => k.box(300, 60, 380, 240, 6), 'b'); k.solid(() => k.box(320, 110, 360, 118, 8), 'w', 2.6); k.solid(() => k.box(300, 60, 380, 12, 3), 'g'); words(k, 'Tulsa', 470, 42, 20); k.solid(() => k.box(566, G - 34, 54, 35, 6), 'y'); k.at(593, G - 16, 0, 1, 1, () => { for (let i = 0; i < 3; i++) { const z = PI / 6 + i * PI * 2 / 3; k.shape(c => { c.moveTo(0, 0); c.arc(0, 0, 12, z, z + PI / 3) }) } k.on('y', () => k.oval(0, 0, 3.6)); k.oval(0, 0, 2.2) });
    k.man(470, G, { face: cut < .2 ? 'sleep' : 'calm', look: 1, L: cut < .5 ? [-10, -30] : [-16, -48], R: cut < .5 ? [10, -30] : [20, -50] }); radio(k, 120, G - 110, 470, G - 96, t, cut);
    if (a === 0) k.tag('Here', 470, G - 114, t); if (a === 1) k.tag('Here', 120, G - 124, t) };
  S.where3 = (k, t, a, u) => { floor(k); vat(k, 110, t); computer(k, 530); const on = Math.floor(t / 2.5) % 2, X = 320;
    k.man(X, G, { face: 'calm', look: on ? 1 : -1 }); k.solid(() => k.box(X + 11, G - 40, 20, 13, 3), 'a', 2.4); k.solid(() => k.box(X + (on ? 21 : 13), G - 38, 8, 9, 1), 'y', 1.8);
    radio(k, on ? 530 : 110, G - 100, X, G - 96, t, 1); under(k, 'Yorick', 110); under(k, 'Hubert', 530);
    if (a === 0 || a === 3) k.tag('Me', 110, G - 124, t); if (a === 1 || a === 3) k.tag('Me', 530, G - 122, t + 1); if (a === 2) k.tag('Me', X, G - 120, t) };
  S.where4 = (k, t, a, u) => { floor(k); const tt = a < 0 ? t : 99, X = 300; k.solid(() => k.poly([X + 32, G], [X + 42, G - 70], [X + 88, G - 70], [X + 98, G]), 'b'); k.solid(() => k.box(X + 34, G - 78, 62, 9, 3), 'b');
    k.man(X, G, { face: tt > 2.2 ? 'shock' : 'happy', look: 1, R: tt > 1.4 && tt < 2 ? [16, -36] : [26, -52 + sin(t * 4) * 3] }); k.solid(() => k.box(X - 6, G - 40, 20, 13, 3), 'a', 2.4);
    if (tt > 1.6) k.solid(() => k.box(X + (tt > 1.8 ? 4 : -4), G - 38, 8, 9, 1), 'y', 1.8); if (tt > 2.2) k.fade(ss(2.2, 2.6, tt), () => card(k, 'Thank God!', X - 10, G - 134, 26));
    if (a === 0) k.tag('One', 470, 60, t); if (a === 1) { vat(k, 120, t, .7); computer(k, 540); k.tag('Two', 470, 60, t) } };

  // ---- zombies: two of you, and only one with the light on. From outside there's nothing to tell them apart
  const glow = (k, x, y, t) => { for (let i = 0; i < 8; i++) { const z = i * PI / 4 + t * .5; k.line(3, [x + cos(z) * 13, y + sin(z) * 13], [x + cos(z) * (19 + sin(t * 3 + i) * 2), y + sin(z) * (19 + sin(t * 3 + i) * 2)]) } k.solid(() => k.oval(x, y, 7), 'y') };
  const two = (k, t, say = true) => { floor(k); const w = [18, -80 + sin(t * 8) * 5]; for (const x of [200, 440]) k.man(x, G, { s: 1.15, face: 'happy', R: w }); under(k, 'You', 200, 21); under(k, 'Zombie you', 440, 21); if (say) for (const x of [118, 358]) card(k, 'Ouch!', x, 104, 21) };
  S.zom1 = (k, t, a, u) => { two(k, t); glow(k, 200, 74, t); k.dash([4, 7], 0, () => k.ring(3, 440, 74, 16));
    if (a >= 0) k.tag(['I can picture it', 'Makes no sense', 'Who knows?'][a], 320, 34, t) };
  S.zom2 = (k, t, a, u) => { floor(k); const w = [18, -80 + sin(t * 8) * 5], fig = x => k.man(x, G, { s: 1.15, face: 'happy', R: w }); fig(200); under(k, 'You', 200, 21); under(k, 'Zombie you', 440, 21); glow(k, 200, 74, t);
    // no such thing: gone. Only in thought: a faint one
    if (a === 0 || a === 1) k.fade(1 - ss(.2, 1.4, u) * (a ? .7 : 1), () => fig(440)); else fig(440);
    if (a < 0) k.soft(.6 + .4 * sin(t * 2), () => words(k, '?', 440, 70, 46));
    if (a >= 0) k.tag(['No such thing', 'Only in thought', 'Could be', 'Who knows?'][a], 440, 74, t) };
  S.zom3 = (k, t, a, u) => { floor(k); for (const [x, on, name] of [[170, 1, 'You'], [450, 0, 'Zombie you']]) { k.man(x, G, { face: 'calm', look: 1, L: [12, -40], R: [34, -44] }); k.solid(() => k.line(4, [x + 66, G - 34], [x + 66, G - 2]), 'b'); k.solid(() => k.box(x + 6, G - 40, 66, 7, 2), 'b'); k.solid(() => k.box(x + 24, G - 48, 34, 6, 1), 'w', 2.4); under(k, name, x, 21); card(k, 'Why do I feel?', x + 14, 100, 21); if (on) glow(k, x - 60, G - 66, t) }
    if (a >= 0) k.tag(['Empty words', 'Means it', 'Who knows?'][a], 450, 50, t) };
  S.zom4 = (k, t, a, u) => { floor(k); const glass = (x, label, col) => { k.on(col, () => k.poly([x - 26, G - 62], [x + 26, G - 62], [x + 21, G - 2], [x - 21, G - 2])); k.line(3, [x - 26, G - 62], [x + 26, G - 62]); k.line(4.6, [x - 32, G - 90], [x - 22, G], [x + 22, G], [x + 32, G - 90]); card(k, label, x, G - 116, 21) };
    glass(80, 'H₂O', 's'); glass(200, 'XYZ?', 'o'); k.line(3, [290, 70], [290, G]); k.man(390, G, { face: 'happy' }); glow(k, 390, G - 116, t); k.man(530, G, { face: 'happy' }); card(k, 'Zombie?', 530, G - 116, 21); under(k, 'Water', 140, 21); under(k, 'Mind', 460, 21);
    if (a >= 0) k.tag(['Possible', 'Not shown', 'Who knows?'][a], 290, 40, t) };
