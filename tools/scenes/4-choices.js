  // ---- Newcomb's boxes
  const bill = (k, s, x, y) => { card(k, s, x, y, 18, 'g') };
  const carton = (k, x, col, f, w = 46) => { k.solid(() => k.box(x - w, G - 72, 2 * w, 72, 4), col); k.solid(() => k.box(x - w + 8, G - 65, 2 * w - 16, 57, 3), 'w', 2.2); f?.() };
  const openBox = (k, x, s) => { k.solid(() => { k.poly([x - 46, G - 72], [x - 62, G - 86], [x - 58, G - 90], [x - 40, G - 74]); k.poly([x + 46, G - 72], [x + 62, G - 86], [x + 58, G - 90], [x + 40, G - 74]) }, 'y'); carton(k, x, 'y', () => s && bill(k, s, x, G - 36)) };
  const shut = (k, x, lid, inside, glass) => {
    if (glass) { k.soft(.7, () => k.on('s', () => k.box(x - 62, G - 74, 124, 74))); if (inside) bill(k, inside, x, G - 36); k.line(5, [x - 62, G - 74], [x - 62, G], [x + 62, G], [x + 62, G - 74], [x - 62, G - 74]); k.on('w', () => { k.line(3.4, [x - 50, G - 60], [x - 34, G - 66]); k.line(3.4, [x + 36, G - 10], [x + 50, G - 16]) }); return }
    if (lid > 0) carton(k, x, 'v', () => inside && bill(k, inside, x, G - 36), 62); else k.solid(() => k.box(x - 62, G - 74, 124, 74, 4), 'v'); k.at(x - 64, G - 76, -lid * 1.9, 1, 1, () => k.solid(() => k.box(0, -8, 128, 10, 3), 'v')) };
  S.boxes = (k, t, a, u) => { floor(k); const lid = a < 0 ? 0 : ss(1.4, 2.2, u);
    k.man(100, G, { col: 'g', hair: 'hat', look: 1, face: 'calm', R: [30, -70], L: [-13, -34] }); k.tag('Predictor', 100, G - 112, t); openBox(k, 290, '$1,000'); shut(k, 500, lid, a === 0 ? '$1,000,000' : '', false);
    if (a < 0) k.soft(.5 + .5 * sin(t * 3), () => words(k, '?', 500, G - 38, 40)); else k.man(386, G, { look: 1, face: lid > .9 ? (a === 0 ? 'happy' : 'sad') : 'calm', L: a === 1 ? [-46, -44] : [-13, -34], R: [44, -50] });
    if (a === 1 && lid > .9) words(k, 'empty', 500, G - 38, 20) };
  S.rules = (k, t, a, u) => { floor(k); openBox(k, 230, '$1,000'); shut(k, 410, 0); const p = a < 0 ? 0 : ss(0, 1, u);
    words(k, a === 1 ? 'Already full, or already empty.' : a === 0 ? 'One box: about $990,000 on average' : 'Which rule?', 320, 40, 23);
    if (a === 0) k.soft(p, () => words(k, 'Both: about $11,000', 320, 72, 21)); if (a === 1) { k.soft(p, () => words(k, 'Either way, +$1,000', 320, 72, 21)); arrow(k, 230, 92, 230, G - 88, p) } };
  S.glass = (k, t, a, u) => { floor(k); const w = a < 0 ? 0 : ss(.6, 2.6, u), x = mix(380, 560, w), held = f => k.at(x + 4, G - 34 - G * .5, 0, .5, .5, f);
    if (a !== 1) openBox(k, 230, '$1,000'); if (a < 0) { shut(k, 410, 0, '$1,000,000', true); k.man(560, G, { look: -1, face: 'shock' }); return }
    k.man(x, G, { walk: w > 0 && w < 1 ? t * 8 : undefined, look: 1, R: [28, -50], L: [-20, -50], face: w >= 1 ? 'happy' : 'calm' }); held(() => { if (a === 1) k.at(0, -80, 0, 1, 1, () => openBox(k, 0, '$1,000')); shut(k, 0, 0, '$1,000,000', true) }) };
  S.twin = (k, t, a, u) => { floor(k); k.solid(() => k.box(312, 20, 16, G - 19, 2), 'a'); const p = a < 0 ? 0 : ss(.3, 1.2, u);
    for (const [x, d] of [[200, 1], [440, -1]]) { k.man(x, G, { col: 'o', look: d, face: a === 1 ? 'shock' : 'calm', R: a === 0 ? [d > 0 ? 6 : -6, -66] : [13, -34], L: a === 1 ? [-24 * d, -60] : [-13, -34] }); if (a === 1) k.soft(p, () => { for (let i = 0; i < 3; i++) k.line(3.4, [x + d * (20 + i * 6), G - 80 - i * 8], [x + d * (32 + i * 8), G - 88 - i * 12]) }); if (a >= 0) k.fade(p, () => card(k, a === 0 ? '1 year' : '5 years', x, 44, 22)) } };
  const helix = (k, x, t) => { for (let y = 36; y < 210; y += 16) k.line(3, [x + 22 * sin(y / 22 + t), y], [x + 22 * sin(y / 22 + t + PI), y]); for (const [s, col] of [[0, 'p'], [PI, 's']]) { const P = []; for (let y = 30; y <= 210; y += 4) P.push([x + 22 * sin(y / 22 + t + s), y]); k.solid(() => k.line(4.4, ...P), col, 2.6) } };
  S.gene = (k, t, a, u) => { floor(k); helix(k, 470, t * .6); k.tag('A gene', 470, 26, t); const smoke = a !== 0;
    k.man(230, G, { look: 1, face: a === 0 ? 'sad' : a === 1 ? 'happy' : 'calm', R: smoke ? [16, -78] : [13, -34], L: [-13, -34] });
    if (smoke) { k.solid(() => k.line(3, [246, G - 78], [262, G - 82]), 'w', 2.2); k.on('r', () => k.oval(263, G - 82, 2.6)); for (let i = 0; i < 3; i++) { const q = (t * .5 + i / 3) % 1; k.soft(1 - q, () => k.ring(2.8, 268 + q * 20, G - 94 - q * 60, 4 + q * 8)) } } else k.solid(() => k.line(3, [280, G - 3], [296, G - 3]), 'w', 2.2) };
  S.toxin = (k, t, a, u) => { floor(k); k.solid(() => { k.line(4, [396, G - 56], [396, G - 2]); k.line(4, [524, G - 56], [524, G - 2]) }, 'b'); k.solid(() => k.line(6, [380, G - 58], [540, G - 58]), 'b'); k.solid(() => k.box(458, G - 125, 14, 15, 2), 'b'); k.solid(() => k.box(449, G - 112, 32, 50, 7), 'g'); k.on('w', () => { k.oval(465, G - 91, 9); k.box(460, G - 86, 10, 9, 2) }); k.oval(461.5, G - 91, 2.3); k.oval(468.5, G - 91, 2.3);
    card(k, '11:59 PM', 320, 36, 22); k.man(250, G, { look: 1, face: a === 1 ? 'sad' : 'calm', L: a === 1 ? [-26, -64] : [-13, -34], R: a === 1 ? [26, -64] : [10, -66] });
    if (a === 0) think(k, 330, 98, t, () => words(k, u < 2 ? 'I will…' : 'Will I?', 330, 98, 21)); if (a === 1 && u > .8) k.tag('No million', 250, G - 112, t) };
  // ---- Sleeping Beauty
  const coin = (k, x, y, t, s = 'H') => { const r = 24 * abs(cos(t * 3)) + 2; k.solid(() => k.oval(x, y, r, 24), 'y'); if (r > 14) { k.at(x, y, 0, r / 26, 1, () => k.ring(1.8, 0, 0, 19, 19)); words(k, s, x, y + 1, 25) } };
  S.sleep = (k, t, a, u) => { floor(k); bed(k, 170, () => patient(k, 170, 'calm', 'p')); k.soft(.6 + .4 * sin(t * 2), () => words(k, 'z', 118 + sin(t) * 4, G - 76, 24));
    if (a < 0) { coin(k, 170, 70, t, sin(t * 3) > 0 ? 'H' : 'T'); return }
    const C = a === 0 ? ['Heads, Monday', 'Tails, Monday', 'Tails, Tuesday'] : ['Heads', 'Tails'];
    C.forEach((s, i) => k.fade(ss(i * .3, i * .3 + .6, u), () => { const y = 58 + i * 52; card(k, s, 410, y, 22, s[0] === 'H' ? 'y' : 's'); words(k, a === 0 ? '1 in 3' : '1 in 2', 560, y, 22) })) };
  S.thousand = (k, t, a, u) => { floor(k); bed(k, 150, () => patient(k, 150, 'calm', 'p')); const n = a < 0 ? Math.floor(t * 40) % 1001 : 1000;
    words(k, 'Tails: waking ' + n.toLocaleString('en'), 440, 54, 24); words(k, 'Heads: one waking', 440, 92, 22);
    if (a >= 0) k.fade(ss(.2, 1, u), () => card(k, a === 0 ? 'Heads: about 1 in 1,000' : 'Heads: still 1 in 2', 440, 148, 22, 'y')) };
  S.monday = (k, t, a, u) => { floor(k); bed(k, 170); k.man(150, G - 24, { s: .9, col: 'p', face: 'calm', look: 1, L: [-13, -34], R: [13, -34], air: 1 }); k.man(420, G, { col: 'g', hair: 'bun', skirt: 1, look: -1, face: 'happy', L: [-30, -84], R: [-4, -84] }); k.solid(() => k.box(324, 86, 130, 44, 5), 'w'); words(k, 'Monday', 389, 108, 25);
    if (a >= 0) k.fade(ss(.3, 1.2, u), () => card(k, 'Heads: ' + (a === 0 ? '1 in 2' : '2 in 3'), 552, 150, 22, 'y')); else coin(k, 560, 150, t * .2, 'H') };
  S.bets = (k, t, a, u) => { floor(k); bed(k, 150); k.man(130, G - 24, { s: .9, col: 'p', face: a === 1 ? 'calm' : 'happy', look: 1, R: a === 1 ? [22, -50 + sin(t * 8) * 3] : [24, -46], L: [-13, -34], air: 1 });
    card(k, 'Heads: win $15', 440, 44, 22, 'y'); card(k, 'Tails: lose $10', 440, 90, 22, 's');
    if (a === 0) k.soft(ss(.5, 1.5, u), () => { words(k, 'Monday −$10, Tuesday −$10', 440, 142, 20); words(k, 'So tails costs you $20', 440, 172, 21) }); if (a === 1) k.soft(ss(.5, 1.5, u), () => words(k, 'No bet, nothing lost', 440, 150, 22)) };
  // ---- the arrow in the wood, and what comes after
  const tree = (k, x, h) => { k.solid(() => k.box(x - 5, G - 32, 10, 33, 2), 'b'); k.solid(() => k.poly([x - h * .36, G - 28], [x, G - h], [x + h * .36, G - 28]), 'g') };
  const wood = k => { for (const [x, h] of [[430, 170], [560, 186], [500, 140], [618, 150]]) tree(k, x, h) };
  S.arrow = (k, t, a, u) => { floor(k); wood(k); const q = a < 0 ? (t * .5) % 1 : 1, x = mix(130, 470, q), y = G - 70 - sin(q * PI) * 50;
    k.man(90, G, { look: 1, face: a === 0 ? 'sad' : 'calm', L: [40, -60], R: [10, -56] }); k.line(1.8, [126, G - 104], [q < .1 ? 118 : 126, G - 64], [126, G - 24]); k.solid(() => k.curve(3, [126, G - 104], [152, G - 64], [126, G - 24]), 'b', 2.4);
    if (a >= 0) k.man(528, G, { s: .8, col: 's', look: -1, face: 'shock', L: [-20, -60], R: [-6, -44] });
    { const r = q < 1 ? atan2(-cos(q * PI), 3) * .5 : 0; k.at(x, y, r, 1, 1, () => { k.line(4, [-34, 0], [0, 0]); k.solid(() => k.poly([8, 0], [-5, -5], [-5, 5]), 'a', 2.4); k.solid(() => k.poly([-40, -5], [-30, 0], [-40, 5]), 'r', 2.2) }) }
    if (a >= 0) k.tag('Ow!', 528, G - 100, t) };
  S.bottle = (k, t, a, u) => { floor(k); wood(k); const later = a >= 0 ? ss(.4, 1.4, u) : 0;
    if (later < .5) { const w = a < 0 ? (t * .25) % 1 : 1, x = mix(40, 360, w); k.fade(1 - later * 2, () => k.at(220, G - 6, .3, 1, 1, () => { k.solid(() => k.box(-2.5, -24, 5, 10, 1), 'g', 2.4); k.solid(() => k.box(-6, -14, 12, 20, 3), 'g', 2.4) })); k.man(x, G, { walk: t * 9, look: 1 }) }
    if (later > 0) { k.fade(later, () => { card(k, 'A hundred years later', 200, 44, 22); for (const [x, r] of [[206, 0], [224, 1.4], [240, 2.2]]) k.at(x, G - 4, r, 1, 1, () => k.solid(() => k.poly([0, -7], [6, 2], [-6, 3]), 'g', 2)) }); const c = ss(1.4, 3, u); k.man(mix(-40, 200, c), G, { s: .62, col: 'o', hair: 'tuft', walk: c < 1 ? t * 10 : undefined, look: 1, face: c >= 1 ? 'sad' : 'calm' }); if (c >= 1) k.tag('Ow!', 200, G - 76, t) } };
  S.others = (k, t, a, u) => { floor(k); k.solid(() => k.box(315, 30, 10, G - 29, 2), 'a'); card(k, 'If we save', 160, 40, 22); card(k, 'If we use it up', 480, 40, 22);
    [['', 70, 'r'], ['bun', 130, 's'], ['hat', 190, 'g'], ['pony', 250, 'v']].forEach(([h, x, col], i) => k.man(x, G, { s: .82, col, hair: h, skirt: i % 2, face: 'happy', look: sin(t + i) > 0 ? 1 : -1 }));
    [['cap', 390, 'o'], ['tuft', 450, 'p'], ['', 510, 'b'], ['bun', 570, 'y']].forEach(([h, x, col], i) => k.man(x, G, { s: .82, col, hair: h, skirt: (i + 1) % 2, face: a === 0 ? 'sad' : 'calm', look: sin(t + i) > 0 ? 1 : -1 }));
    if (a >= 0) k.soft(ss(.3, 1.2, u), () => words(k, a === 0 ? 'Wronged?' : a === 1 ? 'Glad to be here' : 'Not wronged, but worse off', 482, 88, 21)) };
  S.wars = (k, t, a, u) => { floor(k); for (const x of [213, 426]) k.solid(() => k.box(x - 4, 130, 8, G - 129, 2), 'a'); card(k, 'Peace', 106, 34, 21); card(k, '99% die', 320, 34, 21); card(k, 'Everyone dies', 534, 34, 21);
    for (let i = 0; i < 5; i++) k.man(36 + i * 34, G, { s: .62, col: ['r', 's', 'g', 'v', 'o'][i], hair: ['', 'bun', 'hat', 'pony', 'tuft'][i], face: 'happy', look: sin(t * .8 + i) > 0 ? 1 : -1 }); k.man(320, G, { s: .62, col: 's', face: 'sad' });
    if (a >= 0) { const p = ss(.2, 1.2, u), x1 = a === 0 ? 150 : 364, x2 = a === 0 ? 276 : 490; arrow(k, x1, 98, x2, 98, p, 6); k.soft(p, () => words(k, 'the bigger step', (x1 + x2) / 2, 72, 20)) } };
  // ---- talking with God
  const cloud = (k, x, y, t) => { for (let i = 0; i < 5; i++) { const r = PI * (.15 + i * .175); k.fade(.5 + .5 * sin(t * 2 + i), () => k.solid(() => k.line(3, [x + cos(r) * 80, y + 38 + sin(r) * 30], [x + cos(r) * 104, y + 44 + sin(r) * 44]), 'y', 2.4)) } k.solid(() => { k.oval(x - 46, y + 8, 30, 22); k.oval(x, y - 6, 40, 30); k.oval(x + 46, y + 8, 30, 22); k.box(x - 70, y + 8, 140, 22, 11) }, 'w') };
  S.which = (k, t, a, u) => { floor(k); cloud(k, 470, 56, t); k.man(110, G, { look: 1, face: 'calm', L: [-13, -34], R: [14, -60] }); card(k, 'Good', 290, 166, 26, 'y'); const p = a < 0 ? 0 : ss(.2, 1.6, u);
    if (a === 0) { arrow(k, 424, 112, 328, 150, p); k.soft(p, () => words(k, 'commanded, so good', 474, 192, 21)) } if (a === 1) { arrow(k, 330, 150, 426, 112, p); k.soft(p, () => words(k, 'good, so commanded', 474, 192, 21)) } };
  S.cruel = (k, t, a, u) => { floor(k); cloud(k, 470, 56, t); k.man(130, G, { look: 1, face: a === 1 ? 'shock' : a === 2 ? 'happy' : 'calm', bob: a === 0 ? abs(sin(t * 4)) * -3 : 0, L: a === 1 ? [-30, -60] : [-13, -34], R: a === 1 ? [30, -60] : [13, -34] }); k.man(300, G, { s: .9, col: 's', hair: 'bun', skirt: 1, look: -1, face: 'shock' });
    if (a < 0) k.tag('Be cruel?', 470, 146, t); if (a === 0) k.tag('If God says so', 130, G - 112, t); if (a === 1) k.tag('Still wrong', 130, G - 112, t); if (a === 2) k.fade(ss(.2, 1.2, u), () => heart(k, 470, 56, 2.6)) };

  // ---- Gettier cases
  const handsAt = (k, x, y, r, h, m, sec) => { k.line(6, [x, y], [x + cos(h) * r * .5, y + sin(h) * r * .5]); k.line(4.4, [x, y], [x + cos(m) * r * .78, y + sin(m) * r * .78]); if (sec !== undefined) k.on('r', () => k.line(2.6, [x, y], [x + cos(sec) * r * .85, y + sin(sec) * r * .85])); k.oval(x, y, 4.4) };
  S.clock = (k, t, a, u) => { floor(k); const cx = 430, cy = 82, r = 48;
    k.solid(() => k.line(8, [cx, cy + r], [cx, G - 4]), 'v'); k.solid(() => k.box(cx - 16, G - 7, 32, 9, 3), 'v'); k.solid(() => k.oval(cx, cy, r + 7), 'v'); k.solid(() => k.oval(cx, cy, r - 1), 'w', 2.4); for (let i = 0; i < 12; i++) { const z = i / 12 * PI * 2; k.line(i % 3 ? 2.4 : 4.4, [cx + cos(z) * r * .8, cy + sin(z) * r * .8], [cx + cos(z) * r * .88, cy + sin(z) * r * .88]) }
    handsAt(k, cx, cy, r, -PI / 2 + PI / 3, -PI / 2, 1.9 + sin(t * 24) * .015);
    const x = a < 0 ? mix(70, 270, ss(0, 2.2, t)) : 270; k.man(x, G, { walk: a < 0 && t < 2.2 ? t * 9 : undefined, look: 1, face: a === 1 ? 'sad' : 'calm', R: [10, -40] });
    if (a >= 0 || t > 2.6) think(k, 210, 56, t, () => words(k, '2:00', 210, 56, 28), -1);
    if (a >= 0) { k.soft(ss(0, .8, u), () => { k.line(2, [cx - r * .7, cy - r * .7], [cx - r * .2, cy - r * .4]); k.line(2, [cx - r * .7, cy - r * .7], [cx - r * .35, cy - r * .15]); k.ring(1.8, cx - r * .62, cy - r * .62, 10, 10, 0, PI / 2); k.ring(1.8, cx - r * .62, cy - r * .62, 18, 18, 0, PI / 2) }); card(k, 'Stopped yesterday', 560, 166, 19); k.tag(a ? 'Lucky' : 'I know', 310, 112, t) } };
  const coin9 = (k, x, y, col = 'y') => { k.solid(() => k.oval(x, y, 6), col, 2.4); k.ring(1.6, x, y, 3) };
  S.coins = (k, t, a, u) => { floor(k); const tt = a < 0 ? t : 99, S1 = 170, J = 330;
    k.man(S1, G, { look: 1, face: tt > 4.4 ? 'happy' : 'calm', R: tt > 4.4 ? WAVE(t) : undefined }); k.man(J, G, { col: 's', look: -1, dir: -1, face: tt > 4.4 ? 'sad' : 'calm' });
    k.tag('Smith', S1, G - 116, 0); k.tag('Jones', J, G - 116, 0);
    const n = min(10, Math.floor(ss(.3, 2.3, tt) * 10.99)); for (let i = 0; i < n; i++) coin9(k, J - 34 + (i % 5) * 18, 40 + Math.floor(i / 5) * 18);
    if (tt > 2.4) k.fade(ss(2.4, 3, tt), () => { const bx = S1 - 50, by = 42; k.solid(() => { k.oval(bx, by, 88, 31); k.oval(bx - 24, by + 38, 6); k.oval(bx - 16, by + 51, 4) }, 'w'); words(k, 'Jones gets the job,', bx, by - 9, 18); words(k, 'with ten coins', bx, by + 11, 18) });
    // the job: a star that flies to Smith, and the coins in his own pocket
    const q = ss(3.4, 4.4, tt); k.at(mix(540, S1 + 34, q), mix(120, G - 92, q) - sin(q * PI) * 40, t * (1 - q) * 2, 1, 1, () => { const P = []; for (let i = 0; i < 10; i++) { const z = i * PI / 5 - PI / 2, r = i % 2 ? 8 : 17; P.push([cos(z) * r, sin(z) * r]) } k.solid(() => k.poly(...P), 'y') });
    if (q < .2) words(k, 'The job', 540, 156, 20);
    if (tt > 4.6) for (let i = 0; i < 10; i++) k.fade(ss(4.6 + i * .08, 4.8 + i * .08, tt), () => coin9(k, S1 + 28 + (i % 5) * 16, G - 40 + Math.floor(i / 5) * 16, 'o'));
    if (a >= 0) k.tag(a ? 'Lucky' : 'Knew', 470, 66, t) };
  const fluff = (k, x, y) => { for (const d of [-18, -6, 8, 20]) k.line(5, [x + d, y + 14], [x + d, y + 32]); k.solid(() => { for (const [dx, dy, r] of [[-22, 0, 14], [-6, -8, 15], [12, -6, 15], [24, 2, 13], [0, 6, 15], [-14, 8, 12], [16, 9, 12]]) k.oval(x + dx, y + dy, r) }, 'w'); k.curve(2.2, [x - 12, y - 2], [x - 5, y + 5], [x + 2, y - 2]); k.curve(2.2, [x + 6, y + 6], [x + 13, y + 13], [x + 20, y + 6]) };
  const sheepAt = (k, x, y) => { fluff(k, x, y); k.oval(x + 31, y - 13, 7, 4.4, -.5); k.oval(x + 40, y - 6, 10.5, 9.5); k.on('w', () => k.oval(x + 42, y - 8, 2.2)) };
  const dogAt = (k, x, y, t) => { const w = sin(t * 14) * .5 * (sin(t * 1.3) > .3 ? 1 : 0); k.solid(() => k.line(4, [x - 34, y - 2], [x - 34 - cos(w - .9) * 18, y - 2 - sin(.9 + w) * 18]), 'w'); fluff(k, x, y); k.solid(() => { k.oval(x + 40, y - 6, 10, 8.5); k.oval(x + 52, y - 3, 7.5, 5) }, 'w'); k.solid(() => k.oval(x + 33, y - 3, 4.4, 8, .3), 'b', 2.6); k.oval(x + 43, y - 8, 1.9); k.oval(x + 58, y - 5, 2.8) };
  S.sheep = (k, t, a, u) => { const hx = 520, hill = x => G - 92 * max(0, 1 - ((x - hx) / 130) ** 2);
    const peek = a >= 0 ? ss(.4, 1.4, u) * 34 : 0; sheepAt(k, hx + 10, G - 56 - peek * 1.4);
    land(k); k.solid(() => k.shape(c => { c.moveTo(hx - 134, G + 2); for (let x = hx - 130; x <= hx + 130; x += 8) c.lineTo(x, min(G + 2, hill(x))); c.lineTo(hx + 134, G + 2) }), 'g'); dogAt(k, 300, G - 34, t);
    if (sin(t * 1.3) > .3 && (t * 1.3 / (PI * 2)) % 1 < .3) words(k, 'Woof', 376, G - 72, 21);
    k.man(80, G, { look: 1, face: 'calm' }); think(k, 158, 60, t, () => words(k, 'A sheep!', 158, 60, 21));
    if (a >= 0 && peek > 30) k.tag('The real sheep', hx + 20, G - 156, t); if (a >= 0) k.tag(a ? 'Lucky' : 'I know', 270, 124, t) };
  const barn = (k, x, real, fall = 0) => k.at(x, G, 0, 1, 1 - fall * .92, () => { const col = real === 2 ? 'y' : 'r'; if (real) k.solid(() => k.poly([34, 0], [34, -46], [56, -54], [56, -8]), col); else k.solid(() => k.line(3.4, [-26, -4], [-52, 0], [-28, -40]), 'b', 2.4); k.solid(() => k.poly([-34, 0], [-34, -46], [0, -72], [34, -46], [34, 0]), col); k.solid(() => k.box(-12, -30, 24, 30, 2), 'w', 2.4); k.solid(() => k.oval(0, -50, 5.5), 'w', 2.4); k.line(2.4, [-12, -30], [12, 0]); k.line(2.4, [12, -30], [-12, 0]) });
  S.barns = (k, t, a, u) => { land(k); const X = [90, 210, 340, 470, 590], R = 2, fall = a >= 0 ? ss(.4, 1.4, u) : 0;
    X.forEach((x, i) => barn(k, x, i === R ? (a >= 0 ? 2 : 1) : 0, i === R ? 0 : fall));
    const cx = ((t * 70) % 820) - 90, cy = 10; k.at(0, cy, 0, 1, 1, () => { k.solid(() => k.shape(c => { c.moveTo(cx - 22, G - 30); c.lineTo(cx - 14, G - 50); c.lineTo(cx + 16, G - 50); c.lineTo(cx + 26, G - 30) }), 's'); k.solid(() => k.box(cx - 38, G - 33, 76, 21, 7), 's'); k.solid(() => k.poly([cx - 12, G - 33], [cx - 8, G - 44], [cx + 1, G - 44], [cx + 1, G - 33]), 'w', 2.2); k.solid(() => k.poly([cx + 7, G - 33], [cx + 7, G - 44], [cx + 13, G - 44], [cx + 19, G - 33]), 'w', 2.2); for (const q of [-20, 20]) { k.solid(() => k.oval(cx + q, G - 9, 7), 'a'); k.oval(cx + q, G - 9, 2.4) } });
    if (abs(cx - X[R]) < 60) think(k, cx + 60, 40, t, () => words(k, 'A barn!', cx + 60, 40, 21));
    if (a >= 0) k.tag(a ? 'Lucky' : 'He knows', X[R], 128, t) };
  const brick = (k, s, x, y, w = 150, col = 'y') => { k.solid(() => k.box(x - w / 2, y - 17, w, 34, 5), col); words(k, s, x, y, 21) };
  S.know = (k, t, a, u) => { floor(k); const tt = a < 0 ? t : 99, x = 250;
    ['Belief', 'True', 'Justified'].forEach((s, i) => { const q = ss(.3 + i * .5, .8 + i * .5, tt); if (q > 0) brick(k, s, x, G - 19 - i * 39 - (1 - q) * 120, 160, ['p', 's', 'g'][i]) });
    if (a < 0) { if (tt > 2) brick(k, '?', x + sin(t * 2) * 8, G - 152 + sin(t * 3) * 6, 60); return }
    if (a === 0) k.tag('Knowledge', x, G - 142, t);
    if (a === 1) { brick(k, '+ something', x, G - 136 - 80 * (1 - ss(0, .8, u)), 160); k.tag('Knowledge', x, G - 182, t) }
    if (a === 2) { k.fade(ss(.3, 1, u), () => brick(k, 'Knowledge', 470, G - 70, 170)); words(k, 'not built from parts', 470, G - 32, 19) } };

  // ---- Frankfurt: Jones votes for Lee or Kim; Black hides with a remote control
  const ballot = (k, x, s) => { k.solid(() => k.box(x - 34, G - 58, 68, 58, 5), s === 'Lee' ? 's' : 'o'); k.line(4.4, [x - 14, G - 49], [x + 14, G - 49]); words(k, s, x, G - 24, 24) };
  const voter = (k, t, tt, o = {}) => { ballot(k, 450, 'Lee'); ballot(k, 550, 'Kim'); const x = mix(130, 390, ss(0, 1.6, tt)), q = ss(3.2, 4.2, tt);
    k.man(x, G, { col: 'g', walk: tt < 1.6 ? t * 9 : undefined, look: 1, face: o.face || 'calm', R: tt > 3 && tt < 4.4 ? [30, -56] : [16, -40] });
    if (tt > 1.6 && tt < 3.2 && !o.noThink) think(k, x - 40, 66, t, () => words(k, sin(t * 3) > 0 ? 'Lee?' : 'Kim?', x - 40, 66, 24), -1);
    if (q < 1 && tt > 2.6) k.solid(() => k.box(mix(x + 24, 444, q) - 9, mix(G - 70, G - 60, q) + q * q * 14, 18, 12, 2), 'w', 2.4); return x };
  const blackAt = (k, t, on) => { k.man(60, G, { col: 'k', hair: 'hat', look: 1, face: 'calm', R: [22, -52], L: [-12, -40] }); k.solid(() => k.box(104, G - 150, 22, 151, 3), 'b'); k.line(3.4, [92, G - 60], [99, G - 80]); k.solid(() => k.box(78, G - 63, 18, 14, 3), 'a', 2.4); k.on('r', () => k.oval(84, G - 56, 2.6));
    if (on) for (let i = 1; i < 4; i++) k.solid(() => k.ring(2.6, 104, G - 84, i * 13, i * 13, -.7, .7), 'y', 2) };
  const chip = (k, x, glow, t) => { const y = G - 82; k.solid(() => k.box(x - 6, y - 4, 12, 8, 1), glow ? 'y' : 'a', 2.2); if (glow) for (let i = 0; i < 4; i++) { const z = i * PI / 2 + t * 6; k.line(2.6, [x + cos(z) * 13, y + sin(z) * 13], [x + cos(z) * 19, y + sin(z) * 19]) } };
  S.jones1 = (k, t, a, u) => { floor(k); voter(k, t, a < 0 ? t : 99, { face: a >= 0 ? 'happy' : 'calm' }); if (a >= 0) k.tag(a ? 'Not responsible' : 'Responsible', 390, 96, t) };
  S.jones2 = (k, t, a, u) => { floor(k); blackAt(k, t, false); const x = voter(k, t, a < 0 ? t : 99); chip(k, x + 1.5, false, t); if (a < 0 && t < 2) k.tag('Black', 60, G - 122, t);
    if (a < 0 && t > 4.4) k.tag('It did nothing', x, G - 124, t); if (a >= 0) k.tag(a ? 'No choice' : 'Responsible', x, G - 124, t) };
  S.jones3 = (k, t, a, u) => { floor(k); ballot(k, 450, 'Lee'); ballot(k, 550, 'Kim'); const x = 360, ph = t % 4, lean = ss(.6, 1.8, ph) * (ph < 2.2 ? 1 : 0), zap = ph > 1.8 && ph < 2.4; blackAt(k, t, zap);
    k.man(x, G, { col: 'g', look: 1, lean: lean * .4, face: zap ? 'shock' : 'calm' }); chip(k, x + 1.5 + lean * 5, zap, t);
    think(k, x - 66, 62, t, () => words(k, lean > .5 && !zap ? 'Kim…' : 'Lee', x - 66, 62, 25), -1);
    if (a >= 0) k.tag(a ? 'Too thin' : 'Free here', x + 92, 80, t) };
  S.jones4 = (k, t, a, u) => { floor(k); k.man(80, G, { col: 'k', hair: 'hat', look: 1, face: 'calm', R: [24, -50] }); k.solid(() => k.line(7, [195, G - 30], [195, G - 3]), 'v'); k.solid(() => k.box(130, G - 120, 130, 90, 8), 'v'); k.solid(() => k.box(140, G - 110, 110, 70, 4), 'w', 2.4);
    const P = []; for (let i = 0; i <= 40; i++) P.push([143 + i * 2.6, G - 68 + sin(i * .7 + t * 4) * 10 * rnd(i + Math.floor(t * 2))]); k.on('r', () => k.line(3.2, ...P)); words(k, '?', 236, G - 96, 24);
    ballot(k, 450, 'Lee'); ballot(k, 550, 'Kim'); k.man(360, G, { col: 'g', look: 1, face: 'calm' }); think(k, 340, 74, t, () => words(k, rnd(Math.floor(t * 1.5)) > .5 ? 'Lee?' : 'Kim?', 340, 74, 24));
    card(k, 'When to step in?', 180, 38, 20); if (a >= 0) k.tag(a ? 'Begs the question' : 'Still works', 500, 124, t) };
  S.jones5 = (k, t, a, u) => { floor(k); const T = a < 0 ? (t % 6) : u + .2, n = 11, X = i => 40 + i * 30, gap = a === 1;
    for (let i = 0; i < n; i++) { const r = gap && i > 7 ? 0 : ss(.3 + i * .22, .55 + i * .22, T) * .95; k.at(X(i), G, r, 1, 1, () => k.solid(() => k.box(-5, -44, 10, 44, 2), i % 2 ? 'v' : 'y')) }
    const end = .55 + (n - 1) * .22, x = 420 + (a === 0 || a === 1 ? 140 * ss(end, end + 1.4, T) : 0), fall = a === 2 ? ss(end, end + .5, T) : 0;
    k.man(x, G, { col: 'g', walk: (a === 0 || a === 1) && T > end && T < end + 1.4 ? t * 9 : undefined, look: 1, lying: fall * .9, face: a === 2 ? 'sad' : a >= 0 ? 'happy' : 'calm' });
    words(k, 'causes', 190, 152, 21); if (a >= 0) k.tag(['Free and caused', 'Not fully caused', 'Not free'][a], 440, 80, t) };

  // ---- the heap: a pile of dots; with n grains, it shrinks so that each dot stays the same size
  const GR = Array.from({ length: 900 }, (_, i) => { const h = 1 - Math.sqrt(rnd(i + 7)), x = (rnd(i + 900) - .5) * 2 * (1 - h); return [x, h] }).sort((p, q) => q[1] - p[1]);
  const pile = (k, cx, n, o = {}) => { const N = GR.length, show = min(N, n), sc = n >= N ? (n / 10000) ** (1 / 3) : (N / 10000) ** (1 / 3) * Math.sqrt(n / N), w = 200 * sc, h = 150 * sc, P = [];
    for (let j = 0; j < show; j++) { const i = Math.floor(j * N / show), [x, y] = GR[i], jt = o.fuzz && y < .25 ? sin(o.t * 6 + i) * 3 : 0; P.push([cx + x * w + jt, G - 2 - y * h + jt * .5]) }
    // all in one go, since there are so many: the outline, then the sand
    const c = k.c, dots = r => { c.beginPath(); for (const [x, y] of P) { c.moveTo(x + r, y); c.arc(x, y, r, 0, PI * 2) } c.fill() }; const loose = show < 60; k.pen('k'); dots(loose ? 5 : 5.2); k.pen('y'); if (!loose) k.poly([cx - w * .9, G - 2], [cx, G - 2 - h * .9], [cx + w * .9, G - 2]); dots(loose ? 2.8 : 2.6); k.pen('k');
    if (!loose) for (let j = 0; j < P.length; j += 9) k.oval(...P[j], 1.6); return h };
  const grains = n => n.toLocaleString('en') + (n === 1 ? ' grain' : ' grains');
  S.heap1 = (k, t, a, u) => { floor(k); pile(k, 320, 10000); card(k, grains(10000), 320, 34, 24); if (a >= 0) k.tag(a ? 'Not yet' : 'A heap', 470, 100, t) };
  S.heap2 = (k, t, a, u) => { floor(k); const tt = a < 0 ? t : 99, h = pile(k, 260, 10000), L = [470, 100], R = 62, pick = ss(1.2, 2, tt), lift = ss(2.2, 3.4, tt);
    k.line(3.4, [260, G - h], [L[0] - R * .8, L[1] + R * .6]); k.solid(() => k.oval(L[0], L[1], R + 5), 'v'); k.solid(() => k.oval(L[0], L[1], R), 'w', 2.4);
    k.clip(c => c.arc(L[0], L[1], R - 1, 0, PI * 2), () => { const g = (x, y) => k.solid(() => k.oval(x, y, 7, 6), 'y', 2.4); for (let i = 0; i < 26; i++) { const gx = L[0] - 60 + (i % 7) * 20 + (Math.floor(i / 7) % 2) * 10, gy = L[1] + 14 + Math.floor(i / 7) * 16; if (i === 3 && lift > 0) continue; g(gx, gy) }
      const gx = L[0], gy = L[1] + 14 - lift * 60; if (lift > 0 || pick > 0) g(gx, gy); const dy = pick < 1 ? (1 - pick) * -40 : 0; k.solid(() => { k.line(3, [gx + 30, L[1] - 70], [gx + 5, gy - 6 + dy]); k.line(3, [gx + 42, L[1] - 62], [gx + 9, gy - 2 + dy]) }, 'a', 2.4) });
    card(k, grains(lift > .5 ? 9999 : 10000), 130, 34, 24); if (a >= 0) k.tag(a ? 'Not a heap' : 'Still a heap', 108, 104, t) };
  S.heap3 = (k, t, a, u) => { floor(k); const q = a < 0 ? ss(.5, 8, t) : 1, n = max(1, Math.round(9999 ** (1 - q ** .8))); pile(k, 320, n); card(k, grains(n), 320, 34, 24);
    if (n === 1) { k.ring(3, 320, G - 2, 14); if (a < 0) k.tag('A heap?', 320, G - 42, t) } else if (a < 0 && (t * .9) % 2 < 1) k.tag('Still a heap?', 484, 96, t);
    if (a >= 0) k.tag(a ? 'A heap!' : 'Not a heap', 320, G - 42, t) };
  const blend = (k, p, A, B) => { const rgb = q => [1, 3, 5].map(i => parseInt(k.pal[q].slice(i, i + 2), 16)), a = rgb(A), b = rgb(B); return `rgb(${a.map((v, i) => Math.round(mix(v, b[i], p))).join(',')})` };
  S.heap4 = (k, t, a, u) => { const n = 24, x0 = 56, w = 22, Y = 112; k.solid(() => k.box(x0, Y, n * w, 56, 5), 'r');
    k.clip(c => c.roundRect(x0, Y, n * w, 56, 5), () => { for (let i = 0; i < n; i++) k.on(blend(k, i / (n - 1), 'r', 'y'), () => k.c.fillRect(x0 + i * w, Y, w + .5, 56)) });
    const i = Math.floor((sin(t * .5) * .5 + .5) * (n - 1.01)); if (a < 0) { k.solid(() => k.poly([x0 + i * w + 11, Y + 64], [x0 + i * w + 2, Y + 80], [x0 + i * w + 20, Y + 80]), 'w'); for (const [j, x] of [[i, 250], [i + 1, 340]]) k.solid(() => k.box(x, 24, 50, 50, 6), blend(k, j / (n - 1), 'r', 'y')); words(k, '=', 320, 49, 36) }
    if (a === 0) { const x = x0 + 11 * w; k.dash([4, 7], 0, () => k.line(4, [x, Y - 22], [x, Y + 76])); k.tag('Somewhere here?', x, Y - 42, t) }
    if (a === 1) { k.line(4, [x0 + 6 * w, Y - 12], [x0 + 6 * w, Y - 20], [x0 + 17 * w, Y - 20], [x0 + 17 * w, Y - 12]); k.tag('A blurry stretch', x0 + 11.5 * w, Y - 46, t) }
    words(k, 'Red', x0 + 13, Y + 98, 20); words(k, 'Yellow', x0 + (n - 1) * w + 4, Y + 98, 20) };
  S.heap5 = (k, t, a, u) => { floor(k); pile(k, 200, 3000, { fuzz: a === 1, t }); const rx = 380;
    k.line(4.4, [rx, 180], [600, 180]); for (let i = 0; i <= 10; i++) k.line(3, [rx + i * 22, 180], [rx + i * 22, i % 5 ? 170 : 163]); words(k, '1', rx, 202, 19); words(k, '10,000', 592, 202, 19); words(k, 'Grains', 486, 210, 19);
    if (a < 0) k.tag('Where does it stop?', 490, 126, t);
    if (a === 0) { k.solid(() => k.line(3, [rx + 70, 140], [rx + 70, 186]), 'r'); k.fade(.88, () => k.solid(() => { for (const [dx, dy, r] of [[-26, 0, 16], [0, -8, 20], [26, 0, 16], [0, 7, 14]]) k.oval(rx + 70 + dx + sin(t + dx) * 2, 156 + dy, r) }, 'w')); k.tag('A line we can’t see', rx + 80, 98, t) }
    if (a === 1) k.tag('Fuzzy edges', 200, 74, t);
    if (a === 2) { for (let j = 0; j < 5; j++) k.soft(.25, () => words(k, '“heap”', 490 + (j - 2) * 2.4, 120 + sin(j) * 2, 46)); k.tag('Not precise', 490, 62, t) } };
