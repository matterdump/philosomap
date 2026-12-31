  // ---- the pond. You wear red, and the child orange
  const water = (k, x, w, t) => { const y = G + 4; k.solid(() => k.oval(x, y, w, 17), 's'); k.on('w', () => { for (const [i, [dx, dy, l]] of [[-.62, 4, 26], [.5, 8, 34], [-.12, 13, 30], [.7, -2, 18], [-.7, -4, 14]].entries()) { const q = sin(t * 1.6 + i) * 4; k.curve(3, [x + dx * w - l / 2 + q, y + dy - 2], [x + dx * w + q, y + dy - 7], [x + dx * w + l / 2 + q, y + dy - 2]) } }) };
  // a child in the water: d from 0, struggling, to 1, gone under
  const inWater = (k, x, t, d = 0, s = .62) => { const y = G + 8, b = sin(t * 5) * 3, f = 26 + b + d * 62; if (d < 1) k.man(x, y + f * s, { s, col: 'o', clip: -f, face: 'shock', hair: 'tuft', L: [-19 + sin(t * 9) * 5, -92 + cos(t * 9) * 5], R: [19 + cos(t * 8) * 5, -92 + sin(t * 8) * 5] });
    if (d < .98) for (const r of [0, .5]) { const q = (t * .7 + r) % 1; k.soft((1 - q) * (1 - d * .5), () => k.ring(2.6, x, y - 1, 12 + q * 24, 3 + q * 5)) }
    if (d > .4) for (let i = 0; i < 4; i++) { const q = (t * .9 + i / 4) % 1; k.soft(sin(q * PI) * ss(.4, .8, d) * .9, () => k.ring(2.2, x + sin(i * 7) * 9, y - 2 - q * 22, 2.4 + i % 3)) } };
  const saved = (k, x, t, s = .62) => k.man(x, G, { s, col: 'o', hair: 'tuft', face: 'happy', L: [-12, -34], R: WAVE(t) });
  // you wade in, pick the child up and carry them back. x0: where you stand, X: where the child is
  const rescue = (k, t, u, x0, X, o = {}) => { const go = ss(.1, 1.7, u), back = ss(2.3, 3.9, u), x = mix(x0, X - 26, go - back), deep = 24 * ss(.55, 1, (x - x0) / (X - 26 - x0)), carry = u > 2.1 && u < 4, moving = u > .1 && u < 1.7 || u > 2.3 && u < 3.9;
    if (u < 2.1) inWater(k, X, t);
    if (u >= 4) saved(k, x0 + 44, t);
    k.man(x, G + deep, { ...o, clip: deep > 3 ? -deep : undefined, walk: moving ? t * 10 : undefined, dir: back > 0 && back < 1 ? -1 : 1, look: 1, lean: moving ? .4 : 0, face: u > 2.1 ? 'happy' : 'shock', L: carry ? [24, -46] : u > 1.5 && u < 2.3 ? [24, -26] : [-13, -34], R: carry ? [28, -40] : u > 1.5 && u < 2.3 ? [30, -30] : [13, -34] });
    if (carry) k.man(x + 23, G + deep - 26, { s: .62, col: 'o', hair: 'tuft', face: 'calm', L: [-14, -52], R: [12, -40], air: 1 });
    if (u > 4) for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i / 4) % 1; k.soft(1 - q, () => k.solid(() => k.oval(x + (i % 2 ? 11 : -11) + sin(i * 5) * 3, G - 6 + q * 8, 1.6, 2.4), 's', 1.6)) } };
  const tuftOf = (k, x) => { k.line(3, [x - 5, G + 1], [x - 8, G - 8]); k.line(3, [x, G + 1], [x, G - 11]); k.line(3, [x + 5, G + 1], [x + 8, G - 8]) };
  S.pond = (k, t, a, u) => { floor(k); for (const x of [40, 262, 604]) tuftOf(k, x); water(k, 430, 120, t);
    if (a === 0) return rescue(k, t, u, 150, 430);
    if (a === 1) { inWater(k, 430, t, ss(1.6, 3.4, u)); const x = 150 - 260 * ss(0, 3.6, u); if (x > -40) k.man(x, G, { walk: t * 9, dir: -1, look: -1 }); return }
    inWater(k, 430, t); k.man(150, G, { ...PANIC(t), look: 1 });
    // the new shoes, still shiny
    k.solid(() => { k.line(4, [143, G - 3], [136, G - 3]); k.line(4, [157, G - 3], [165, G - 3]) }, 'w', 2.4); glint(k, 182, G - 14, t, 7, 4) };
  S.crowd = (k, t, a, u) => { floor(k); const P = [[262, 'hat', 'g'], [318, 'bun', 'p'], [544, 'cap', 'v'], [586, 'pony', 's'], [622, '', 'b']];
    P.forEach(([x, hair, col], i) => { const turn = sin(t * .9 + i * 2) > .5 ? -1 : 1, d = x > 400 ? -1 : 1; k.man(x, G - 8, { s: .86, hair, col, look: a === 1 && u > 3 ? 0 : turn * d, skirt: i % 2, L: i === 2 ? [8, -48] : [-10, -44], R: i === 2 ? [-8, -46] : i === 3 ? [-14, -58] : [10, -44] }) }); water(k, 430, 86, t);
    if (a === 0) return rescue(k, t, u, 120, 430); inWater(k, 430, t, a === 1 ? ss(1.6, 3.4, u) : 0);
    if (a === 1) { const x = mix(120, 206, ss(0, 1.2, u)); return k.man(x, G, { walk: u < 1.2 ? t * 9 : undefined, look: 1, L: [-10, -44], R: [10, -44], face: u > 3 ? 'sad' : 'calm' }) }
    k.man(120, G, { ...PANIC(t), look: sin(t * 2) > 0 ? 1 : -1 }) };
  // ---- the car
  const train = (k, x, y, r = 0) => k.at(x, y, r, 1, 1, () => { k.solid(() => k.poly([0, -38], [18, -8], [0, -8]), 'a'); k.solid(() => k.box(-34, -84, 13, 26, 2), 'a'); k.solid(() => k.box(-150, -62, 150, 52, 7), 'g'); k.solid(() => k.box(-146, -78, 58, 17, 5), 'o'); k.solid(() => { for (const q of [-137, -113]) k.box(q, -55, 16, 18, 3) }, 's', 2.4); k.line(3.4, [-80, -34], [-4, -34]); k.solid(() => k.oval(-8, -48, 4), 'y', 2.4); for (const q of [-126, -92, -56, -22]) { k.solid(() => k.oval(q, -8, 8.5), 'a'); k.oval(q, -8, 2.6) } });
  const bugatti = (k, x, y, crush) => k.at(x, y, 0, 1 - crush * .42, 1 + crush * .1, () => { if (crush) k.solid(() => k.poly([-20, -30], [-6, -62], [8, -30], [20, -58], [34, -24]), 'a'); k.solid(() => k.shape(c => { c.moveTo(-62, -12); c.bezierCurveTo(-62, -34, -40, -36, -24, -38); c.bezierCurveTo(-12, -56, 16, -56, 22, -38); c.lineTo(58, -32); c.lineTo(62, -12) }), 'v');
    if (!crush) { k.solid(() => k.poly([-14, -39], [-6, -47], [10, -47], [14, -39]), 's', 2.2); k.curve(3, [-50, -22], [-8, -34], [34, -22]) } else k.line(3.4, [-40, -30], [-12, -14], [2, -30], [26, -12]); for (const q of [-40, 40]) { k.solid(() => k.oval(q, -8, 10.5), 'w'); k.oval(q, -8, 4) } });
  const track = (k, P, Q) => { k.solid(() => { for (const [x, y] of P) k.line(3, [x, y + 3], [x, y + 11]) }, 'b', 2.2); k.line(4.4, ...Q) };
  S.car = (k, t, a, u) => { const Y = 118, side = x => mix(Y, G, ss(230, 400, x)), sw = a === 0 ? 1 : 0; land(k, Y - 30);
    { const P = [], Q = []; for (let x = 200; x <= 660; x += 10) Q.push([x, side(x)]); for (let x = 260; x < 650; x += 18) P.push([x, side(x)]); track(k, P, Q); const M = []; for (let x = 5; x < W; x += 18) M.push([x, Y]); track(k, M, [[-10, Y], [660, Y]]) }
    const x = a < 0 ? 58 + sin(t * 30) * .8 : a === 0 ? min(58 + 330 * u * (1 + u * .2), 462) : 58 + 300 * u * (1 + u * .2), y = sw ? side(x - 40) : Y, hit = a === 0 ? ss(0, .12, (x - 420) / 42) : 0, X = 530, T = a === 1 ? cl((x - X + 20) / 30) : 0;
    if (T < 1) k.man(X, Y - 2, { s: .62, col: 'o', hair: 'tuft', ...(a === 0 && u > 1.6 ? { face: 'happy', R: WAVE(t) } : PANIC(t)), look: -1 }); else { const q = u - 1.12; k.at(X + 40 + q * 20, min(Y - 6, Y - 60 - 70 * q + 90 * q * q), min(q * 4, 5), .8, .8, () => { k.solid(() => k.half(0, 0, 12), 's'); k.line(4.4, [-13, 0], [20, 0]) }) }
    if (hit) for (let i = 0; i < 9; i++) { const q = u - 1.05, px = 500 + (rnd(i) * 200 - 70) * q, py = min(G, G - 30 - (90 + rnd(i + 9) * 130) * q + 190 * q * q); if (q > 0) k.at(px, py, q > 1.6 ? i : i + q * 8, 1, 1, () => i % 3 ? k.solid(() => k.line(3, [-6, 0], [6, 2]), 'v', 2.4) : k.solid(() => k.ring(2.6, 0, 0, 7), 'w', 2.2)) }
    bugatti(k, 548, G - 2, hit); if (a !== 1 && !hit) glint(k, 610, G - 58, t, 8);
    if (x < 850) train(k, x + 18, y, sw && x > 270 && x < 450 ? .32 * sin((x - 270) / 180 * PI) : 0);
    if (a < 0) for (let i = 0; i < 3; i++) k.soft(.5 + .5 * sin(t * 9 + i), () => k.line(3.6, [2 + i * 4, 60 + i * 20], [-24, 60 + i * 20]));
    const l = mix(-.5, .5, a === 0 ? ss(0, .25, u) : 0), lx = 192 + sin(l) * 40, ly = G - 6 - cos(l) * 40; k.line(6, [192, G - 4], [lx, ly]); k.solid(() => k.oval(lx, ly, 5.6), 'r'); k.solid(() => k.half(192, G, 11, 9), 'a'); k.line(5, [176, G + 1], [208, G + 1]);
    if (a === 1 && u > 2.4) k.man(mix(150, 462, ss(2.4, 4, u)), G, { hair: 'hat', walk: u < 4 ? t * 9 : undefined, look: 1, face: 'sad', R: u > 4 ? [22 + sin(t * 6) * 5, -40] : undefined }); else k.man(150, G, { hair: 'hat', face: hit ? 'sad' : 'shock', look: 1, L: hit ? [-9, -72] : [-13, -34], R: a === 0 ? (hit ? [9, -72] : [lx - 150, ly - G]) : [22, -50 + sin(t * 8) * 4] }) };
  // ---- far away, over the curve of the world
  const world = k => { const f = x => G - 18 + (x - 320) ** 2 * .00016; for (const [x, h, c] of [[262, 26, 'v'], [318, 30, 'v'], [288, 40, 'v'], [346, 36, 'v']]) { k.solid(() => k.poly([x - h * .75, f(x) + 6], [x, f(x) - h], [x + h * .75, f(x) + 6]), c); if (h > 30) k.on('w', () => k.poly([x - 6, f(x) - h + 11], [x, f(x) - h + 3], [x + 6, f(x) - h + 11], [x, f(x) - h + 14])) }
    k.solid(() => k.shape(c => { c.moveTo(-9, 280); for (let x = -9; x <= 650; x += 10) c.lineTo(x, f(x)); c.lineTo(650, 280) }), 'g') };
  const buoy = (k, x, y, r, r2, turn = 0) => { k.solid(() => k.ring(6.5, x, y, r, r2), 'r'); k.on('w', () => { for (let i = 0; i < 4; i++) { const z = i * PI / 2 + turn; k.ring(6.5, x, y, r, r2, z, z + .55) } }) };
  S.far = (k, t, a, u) => { world(k); water(k, 536, 66, t); const q = ss(.5, 2.3, u), up = ss(2.8, 3.8, u);
    if (a === 0 && u > 2.3) { const y = -44 * sin(up * PI), x = mix(536, 616, up); if (up < 1) { k.man(x, G + 14 + y - 10 * up, { s: .56, col: 'o', hair: 'tuft', face: 'happy', L: [-14, -88], R: [14, -88], clip: up ? undefined : -24, air: 1 }); buoy(k, x, G - 4 + y - 6 * up, 20, 8) } else saved(k, 612, t, .56) } else inWater(k, 536, t, a === 1 ? ss(2, 3.8, u) : 0, .56);
    if (a === 0 && u > .4 && u < 2.4) { const x = mix(120, 536, q), y = G - 60 - sin(q * PI) * 128 + 46 * q; buoy(k, x, y, 14, 14, t * 4); for (let i = 1; i < 4; i++) k.soft(.8 - i * .2, () => k.line(3.4, [x - 21 - i * 11, y + i * 4], [x - 26 - i * 11, y + i * 5])) }
    if (a === 1) k.man(84, G + 2, { look: -1, L: [-10, -46], R: [-14, -58], face: 'calm' }); else k.man(84, G + 2, { look: 1, face: a === 0 && u > 3.8 ? 'happy' : 'sad', L: [-13, -34], R: a === 0 && u < .8 ? [22, -70] : [12, -52] });
    // the money, or the new shoes
    if (a < 0) { k.solid(() => k.box(88, G - 62, 30, 17, 2), 'w'); k.solid(() => k.oval(103, G - 53.5, 3.6), 'g', 2) } if (a === 1 && u > .6) { k.solid(() => k.box(118, G - 20, 40, 21, 3), 'y'); k.solid(() => k.box(114, G - 27, 48, 8, 2), 'o'); glint(k, 180, G - 34, t, 7, 4) } };
  S.arm = (k, t, a, u) => { world(k); water(k, 536, 66, t); const out = a === 0 ? ss(.1, 1.7, u) : .12 + .03 * sin(t * 2), lift = a === 0 ? ss(2, 3, u) : 0, home = a === 0 ? ss(3.5, 5, u) : 0;
    const top = [310, 26], from = [92, G - 54], X = mix(536, 612, ss(2.3, 3, u)), Y = G - 26 - 50 * sin(lift * PI), to = [X, Y], n = out * (1 - home), pt = q => { const e = 1 - q; return [e * e * from[0] + 2 * e * q * top[0] + q * q * to[0], e * e * from[1] + 2 * e * q * (top[1] - 60) + q * q * to[1]] };
    if (a === 0 && u > 1.7) lift < 1 ? k.man(X, Y + 60, { s: .56, col: 'o', hair: 'tuft', face: 'happy', L: [-10, -92], R: [10, -92], clip: lift ? undefined : -60, air: 1 }) : saved(k, 612, t, .56); else inWater(k, 536, t, a === 1 ? ss(1.6, 3.4, u) : 0, .56);
    // the other arm, in coils beside you
    for (let i = 0; i < 4; i++) k.solid(() => k.ring(4.6, 38, G - 4 - i * 8, 22 - i * 2, 7), 'y', 2.6);
    k.man(84, G + 2, { look: 1, face: a === 0 && lift >= 1 ? 'happy' : a === 1 ? 'sad' : 'shock', L: [-22, -20], R: home >= 1 ? [16, -40] : [9, -56] });
    const p = []; for (let i = 0; i <= 40; i++) p.push(pt(n * i / 40)); const [hx, hy] = p[40], [gx, gy] = p[38], r = atan2(hy - gy, hx - gx);
    k.solid(() => { k.line(5, ...p); if (n > .03) { k.oval(hx, hy, 5.5); for (const e of [-.7, 0, .7]) k.line(3, [hx, hy], [hx + cos(r + e) * 14, hy + sin(r + e) * 14]) } }, 'y', 2.6) };
  // ---- a pond every day
  S.daily = (k, t, a, u) => { floor(k); const T = a < 0 ? 0 : u, sp = 1.7, stopAt = 4.95, roll = a === 1 ? min(T / sp, stopAt) : T / sp, day = Math.floor(roll + .5) + 1, x0 = 250, span = 330;
    for (let i = Math.floor(roll) - 1; i <= roll + 2; i++) { if (i < 0) continue; const X = x0 + 150 + (i - roll) * span, done = a >= 0 && i < roll - .35; water(k, X, 74, t + i); if (done) { if (X > -40) saved(k, X - 4 + 90, t + i, .56) } else inWater(k, X, t + i, a === 1 && T > stopAt * sp ? ss(1.5, 4, T - stopAt * sp) * (i < stopAt + 1 ? 1 : 0) : 0, .56) }
    const sat = a === 1 && roll >= stopAt, near = abs(((roll + .5) % 1) - .85) < .2;
    if (sat) { k.solid(() => { k.line(4, [x0 - 34, G - 28], [x0 - 34, G - 1]); k.line(4, [x0 + 20, G - 28], [x0 + 20, G - 1]) }, 'b'); k.solid(() => k.line(5, [x0 - 40, G - 28], [x0 + 26, G - 28]), 'b'); k.man(x0 - 8, G - 2, { face: 'calm', look: -1, L: [-13, -36], R: [17, -62] }); k.solid(() => k.oval(x0 + 10, G - 73, 7), 'p', 2.6); k.solid(() => k.poly([x0 + 4, G - 67], [x0 + 16, G - 67], [x0 + 10, G - 50]), 'o', 2.6) }
    else k.man(x0, G + (a >= 0 && near ? 8 : 0), { walk: a >= 0 ? t * 12 : undefined, lean: a >= 0 ? .6 : 0, look: 1, face: a >= 0 ? (day > 6 ? 'dead' : 'shock') : 'calm', L: a >= 0 ? [-16, -46] : undefined, R: a >= 0 ? (near ? [30, -24] : [20, -50]) : undefined });
    k.solid(() => k.box(24, 20, 128, 64, 8), 'w'); k.clip(c => c.roundRect(24, 20, 128, 64, 8), () => k.on('r', () => k.box(24, 20, 128, 15))); k.line(3, [24, 36], [152, 36]); for (const q of [54, 122]) k.line(5, [q, 13], [q, 27]); words(k, 'Day ' + (a === 0 ? Math.floor(1 + roll + roll ** 3 * .6).toLocaleString('en') : day), 88, 61, day > 99 || a === 0 && roll > 5 ? 24 : 28) };

  // ---- the violinist: you on the left, the violinist on the right, back to back, with a tube between you
  const pair = (k, t, a, u, label, o = {}) => { floor(k); const A = 236, B = 404, leave = a === 1, go = leave ? ss(.5, 2.8, u) : 0, up = a === 0 && o.up ? ss(2.4, 3.4, u) : 0;
    bed(k, A); if (up < 1) k.at(2 * B, 0, 0, -1, 1, () => bed(k, B, () => patient(k, B, leave && u > 3.4 ? 'dead' : 'calm', 'v'))); else k.at(2 * B, 0, 0, -1, 1, () => bed(k, B));
    if (go > 0 || up >= 1) { if (go < 1 || up) k.man(up ? A - 86 : mix(A - 50, -70, go), G, { walk: go > 0 && go < 1 ? t * 9 : undefined, dir: up ? 1 : -1, look: up ? 1 : -1, face: up ? 'happy' : 'calm', R: up ? WAVE(t) : undefined }); if (up) k.man(B + 86, G, { col: 'v', look: -1, face: 'happy', L: [-26, -60 + sin(t * 3) * 4], R: [6, -46] }) } else patient(k, A, 'calm');
    if (go < .08 && up < 1) k.solid(() => k.curve(2.6, [A - 24, G - 52], [(A + B) / 2, G - 128 + sin(t * 2) * 3], [B + 24, G - 52]), 'r', 2.4);
    if (go > 0) k.fade(1 - go, () => k.solid(() => k.curve(2.6, [B + 24, G - 52], [B - 10, G - 88], [B - 40, G - 74]), 'r', 2.4));
    if (a < 0) k.tag('Violinist', B + 60, G - 82, t);
    card(k, label, 320, 40, 25); if (a === 0 && !o.up) { const n = min(o.n, Math.floor(u * 2) + 1); words(k, o.unit + ' ' + n + ' of ' + o.n, 320, 84, 20) } };
  S.violin = (k, t, a, u) => pair(k, t, a, u, 'Nine months', { n: 9, unit: 'Month' });
  S.years = (k, t, a, u) => pair(k, t, a, u, 'Nine years', { n: 9, unit: 'Year' });
  S.hour = (k, t, a, u) => pair(k, t, a, u, 'One hour', { up: 1 });
  // a tiny house, with a child who keeps growing
  S.house = (k, t, a, u) => { floor(k); const out = a === 0 ? ss(.4, 2.4, u) : 0, g = a === 1 ? 1.25 + .45 * ss(0, 2.5, u) : 1.25 + .08 * sin(t * 1.5) + .06 * out, x0 = 160, x1 = 470, top = 76;
    k.soft(.75, () => k.on('w', () => k.box(x0, top, x1 - x0, G - top + 1))); k.line(6, [x0, G], [x0, top], [x1, top], [x1, out > 0 ? G - 76 : G]); k.solid(() => k.poly([x0 - 14, top + 2], [(x0 + x1) / 2, top - 54], [x1 + 14, top + 2]), 'r');
    k.man(300, G, { s: g, col: 'o', hair: 'tuft', face: 'calm', L: [-18, -60], R: [26, -66] });
    const x = a === 0 ? mix(430, 560, out) : 436; k.man(x, G, { walk: out > 0 && out < 1 ? t * 9 : undefined, look: a === 0 && out > 0 ? 1 : -1, face: a === 0 && out >= 1 ? 'happy' : 'shock', L: out > 0 ? [-13, -34] : [-24, -60], R: out > 0 ? [13, -34] : [-20, -40], s: a === 1 ? 1 - .2 * ss(0, 2.5, u) : 1, lean: a === 1 ? .5 : 0 }) };
  S.fonda = (k, t, a, u) => { floor(k); bed(k, 170, () => patient(k, 170, 'calm')); const w = a === 1 ? ss(.4, 3.2, u) : 0, X = mix(560, 236, w);
    k.man(X, G, { col: 'g', hair: 'hat', walk: w > 0 && w < 1 ? t * 8 : undefined, look: -1, dir: -1, face: a === 1 && w >= 1 ? 'happy' : 'calm', L: w >= 1 ? [-66, -48] : a === 0 ? [-22, -62] : [-13, -34], R: a === 0 ? [22, -62] : [13, -34] });
    if (a < 0 || a === 0 && u < 1.2) k.tag('Henry Fonda', X, G - 112, t); if (a < 0) { k.dash([9, 9], 0, () => k.line(3.6, [280, 150], [500, 150])); words(k, 'far away', 390, 130, 20) }
    if (a === 0 && u > .6) k.tag('Mine by right!', 140, G - 94, t); if (a === 1 && w >= 1) k.tag('How kind', 126, G - 94, t) };
  // the open window, in the wall of your house
  S.window = (k, t, a, u) => { floor(k); const wx = 470, run = a === 1 ? ss(.8, 2.6, u) : 0;
    k.solid(() => k.box(wx - 56, 24, 112, G - 22, 3), 'o'); k.shade(() => { for (let i = 0; i < 8; i++) k.box(wx - 52 + (i % 2) * 58, 34 + i * 24, 40, 9, 2) }); k.solid(() => k.box(wx - 38, 64, 76, 84, 2), 's'); k.solid(() => k.poly([wx + 38, 64], [wx + 68, 82], [wx + 68, 152], [wx + 38, 148]), 'b');
    if (a < 0) { k.clip(c => c.rect(0, 0, W, 150), () => k.man(wx + 6, 150, { col: 'a', cap: 'k', hair: 'cap', dir: -1, lean: -.6, look: -1, L: [-30, -30], R: [-36, -50], face: 'calm', air: 1 })) } k.solid(() => k.line(5, [wx - 46, 151], [wx + 46, 151]), 'w');
    if (a < 0) k.tag('Burglar', wx, 24, t);
    else if (a === 0) { k.solid(() => { k.line(4, [218, G - 40], [218, G - 2]); k.line(4, [272, G - 40], [272, G - 2]) }, 'b'); k.solid(() => k.line(10, [214, G - 50], [208, G - 102]), 'v'); k.man(246, G - 40, { col: 'a', cap: 'k', hair: 'cap', face: 'happy', L: [-18, -40], R: [24, -34], air: 1 }); k.solid(() => k.box(210, G - 54, 70, 15, 5), 'v'); k.man(110, G, { face: 'sad', look: 1, L: [-22, -58], R: [22, -58] }) }
    else { const x = mix(300, wx, run); if (run < 1) k.man(x, G - 76 * ss(.6, 1, run), { col: 'a', cap: 'k', hair: 'cap', walk: t * 12, look: 1, face: 'shock', air: 1 }); k.man(150, G, { look: 1, face: 'calm', R: [40, -62], L: [-13, -34] }) } };
  // people-seeds, drifting in through a hole in the mesh
  S.seeds = (k, t, a, u) => { floor(k); const wx = 470; k.soft(.7, () => k.on('s', () => k.box(wx - 50, 60, 100, 110))); for (let i = 1; i < 6; i++) { k.line(2, [wx - 50 + i * 16.6, 60], [wx - 50 + i * 16.6, 170]); k.line(2, [wx - 50, 60 + i * 18.3], [wx + 50, 60 + i * 18.3]) } k.solid(() => k.oval(wx - 8, 116, 11, 10), 'w', 2); k.solid(() => k.line(5, [wx - 50, 60], [wx + 50, 60], [wx + 50, 170], [wx - 50, 170], [wx - 50, 60]), 'b');
    for (let i = 0; i < 6; i++) { const q = (t * .12 + i / 6) % 1, x = 640 - q * 150, y = 60 + i * 20 + sin(t * 2 + i) * 8; if (x > wx + 60) { k.line(2.2, [x, y], [x + 8, y - 9]); k.line(2.2, [x, y], [x + 11, y - 3]); k.solid(() => k.oval(x, y, 3.6), 'o', 2.4) } }
    const g = a < 0 ? .2 + .1 * sin(t) : a === 0 ? .2 + .8 * ss(0, 3, u) : .2 * (1 - ss(.5, 1.6, u)), X = 300;
    k.solid(() => k.box(80, G - 5, 330, 7, 3), 'v');
    if (a !== 0) { k.line(4, [X, G - 6], [X, G - 40 * g - 10]); k.solid(() => { k.oval(X - 8, G - 40 * g - 12, 7, 3.5, .3); k.oval(X + 8, G - 40 * g - 8, 7, 3.5, -.3) }, 'g', 2.6) } else k.man(X, G - 5, { s: .3 + .4 * g, col: 'g', hair: 'tuft', face: 'happy', R: WAVE(t) });
    k.man(140, G - 5, { look: 1, face: a === 0 ? 'sad' : 'calm', L: [-13, -34], R: a === 1 && u < 1.6 ? [40, -30] : [13, -34] }) };

  // ---- the non-identity problem: this child, and the different child who would have been born instead (pale, like the picture on the map)
  const kid = (k, x, o = {}) => k.man(x, G, { s: .55, col: 's', face: o.face || 'calm', look: o.look || 0, R: o.wave ? WAVE(o.t) : undefined, ...(o.pale ? { col: 'w', skin: 'w' } : {}) });
  const pale = { col: 'w', skin: 'w' };
  const frame = (k, x, w, label) => { k.soft(.5, () => k.on('w', () => k.oval(x + w / 2, 150, w / 2, 76))); k.dash([6, 8], 0, () => k.ring(3, x + w / 2, 150, w / 2, 76)); words(k, label, x + w / 2, 56, 19) };
  S.ni1 = (k, t, a, u) => { floor(k); const later = a < 0 ? ss(2, 3, t) : 1; k.man(150, G, { s: .82, hair: 'bun', skirt: 1, look: 1, face: 'calm', R: [16, -40] }); kid(k, 200, { look: -1 }); card(k, 'Now', 175, 40, 21);
    if (later > 0) k.fade(later, () => { frame(k, 330, 260, 'If she had waited'); k.man(420, G - 10, { s: .78, hair: 'bun', skirt: 1, look: 1, face: 'happy' }); kid(k, 480, { pale: 1, face: 'happy', look: -1 }) });
    if (a >= 0) k.tag(a ? 'Not wrong' : 'Wrong', 175, 108, t) };
  S.ni2 = (k, t, a, u) => { floor(k); kid(k, 200, { face: a === 1 ? 'happy' : 'calm', wave: a === 1, t, look: 1 }); k.tag('This child', 200, G - 72, t);
    frame(k, 360, 200, 'Born instead, if she’d waited'); words(k, '≠', 320, G - 34, 46); kid(k, 460, { pale: 1, face: 'happy', look: -1 });
    if (a === 0) k.tag('Worse off than what?', 180, 66, t); if (a === 1) k.tag('Glad to be here', 200, 66, t + 1) };
  S.ni3 = (k, t, a, u) => { const x0 = 70, x1 = 610, yb = 200, q = a < 0 ? ss(.4, 4, t) : 1, xe = mix(x0, x1, q); k.soft(.5, () => k.on('w', () => k.box(x0, 40, x1 - x0, yb - 40)));
    k.line(4, [x0, 40], [x0, yb], [x1, yb]); words(k, 'How good life is', x0 + 62, 24, 19); words(k, 'Centuries', 340, 224, 19);
    const C = () => 120, D = x => x < 210 ? 100 : x < 250 ? mix(100, 165, (x - 210) / 40) : 165;
    const path = (f, x) => { const P = []; for (let z = x0 + 3; z <= x; z += 6) P.push([z, f(z)]); return P.length ? P : [[x0 + 3, f(x0)]] };
    k.solid(() => k.line(4, ...path(C, xe)), 'g'); k.solid(() => k.line(4, ...path(D, xe)), 'r'); if (q > .9) { words(k, 'Conservation', 556, 104, 18); words(k, 'Depletion', 560, 184, 18) }
    if (q > .6) for (let i = 0; i < 4; i++) { k.man(310 + i * 34, 112, { s: .3, col: 's', face: 'calm' }); k.man(310 + i * 34, 157, { s: .3, ...pale, face: 'sad' }) }
    if (a >= 0) k.tag(a ? 'Nobody worse off' : 'Wrong', 232, 66, t) };
  S.ni4 = (k, t, a, u) => { floor(k); for (let i = 0; i < 4; i++) k.man(70 + i * 50, G, { s: .7, ...pale, face: 'happy', R: i === 1 ? WAVE(t + i) : undefined }); under(k, 'Who would have lived', 145);
    for (let i = 0; i < 4; i++) k.man(410 + i * 50, G, { s: .7, col: ['s', 'g', 'v', 'o'][i], face: 'calm' }); under(k, 'Who will live', 485); words(k, 'same number, different people', 320, 84, 20);
    if (a >= 0) k.tag(['Harmed', 'Worse, but no one harmed', 'Not wrong'][a], a === 0 ? 485 : 320, a === 0 ? 126 : 40, t) };

  // ---- the Repugnant Conclusion: each world is a box or two, as wide as the number of people and as tall as how good their lives are. The ground is a life
  // barely worth living. The sizes have to come out right (Parfit, Reasons and Persons, chapter 19): in A+ the first group is exactly A, B has as many people
  // as A+ and stands just below A, and every step holds more happiness, in total and on average when a world is evened out
  const block = (k, x, w, h, col = 'v') => { if (w < 1 || h < .5) return; k.solid(() => k.box(x, G - h, w, h, min(4, h / 2)), col, w < 90 ? 2.2 : OL); if (h > 20) k.shade(() => k.box(x, G - min(12, h * .15), w, min(12, h * .15))) };
  const NEW = 'y', TALL = 150, LESS = .6, EVEN = .92; // A's height, the newcomers' share of it, and a new even world's
  // one world: a pale panel round all of it, with its name on top, so that two groups in it aren't taken for two worlds
  const panel = (k, x, w, name, o = 1) => { k.fade(o, () => { k.solid(() => k.box(x, 32, w, G + 1 - 32, 12), 'w'); card(k, name, x + w / 2, 32, 26, name === 'A+' ? NEW : name === 'A' ? 'v' : 'g') }) };
  // one world at a time: A alone, then the newcomers join it, and it's A+; then back to A. After an answer it stays at A+
  S.add1 = (k, t, a, u) => { floor(k); const p = t % 7.4, q = a < 0 ? ss(2.4, 3.2, p) * (1 - ss(6.6, 7.4, p)) : 1, w = mix(236, 500, q), x = 320 - w / 2;
    panel(k, x, w, q < .5 ? 'A' : 'A+'); block(k, x + 18, 200, TALL); if (q > .02) k.fade(ss(.45, 1, q), () => block(k, x + 282, 200, TALL * LESS, NEW));
    under(k, 'Ten billion, very good lives', x + 118, 18.5); k.soft(ss(.7, 1, q), () => under(k, 'Ten billion more, good lives', x + 382, 18.5)); if (a >= 0) k.tag(a ? 'Worse' : 'No worse', 508, 92, t) };
  // A+ moves over to the left, and B rises beside it: as many people, all equal, just below the dotted line at A's height
  S.add2 = (k, t, a, u) => { floor(k); const tt = a < 0 ? t : 99, m = ss(.9, 2.1, tt), b = ss(2.3, 3.5, tt), x = mix(174, 14, m);
    panel(k, x, 292, 'A+'); block(k, x + 14, 126, TALL); block(k, x + 152, 126, TALL * LESS, NEW); under(k, 'Very good', x + 77); under(k, 'Good', x + 215);
    if (b > 0) { panel(k, 334, 292, 'B', b); block(k, 354, 252, TALL * EVEN * b, 'g'); k.soft(b, () => { k.dash([4, 8], 0, () => k.line(3, [x + 142, G - TALL - 1], [616, G - TALL - 1])); under(k, 'Equal, just below A', 480) }) }
    if (a >= 0) k.tag(a ? 'Not better' : 'B is better', 480, 118, t) };
  // Parfit's chain: A, A+, B, B+, C ... Z. Each new world arrives on the right; the ones before shrink into a row on the left. A group is [people, height, new?]
  const CHAIN = (() => { const L = [], N = ['A', 'B', 'C', 'D']; let P = 1, h = TALL; N.forEach(n => { L.push({ n, g: [[P, h, 0]] }); L.push({ n: n + '+', g: [[P, h, 0], [1, h * LESS, 1]] }); P++; h *= EVEN }); L.push({ n: '…', g: [] }); L.push({ n: 'Z', g: [[9, 6, 1]] }); return L })();
  const CW = 58, cw = w => w.g.reduce((s, [P]) => s + P * CW, 0); // how wide a group is for each lot of people
  const worldAt = (k, w, x, s) => { if (w.n === '…') return words(k, '…', x + 20 * s, G - 20 * s, 40 * s); let z = x; for (const [P, h, c] of w.g) { block(k, z, P * CW * s, h * s, c ? NEW : undefined); z += P * CW * s } };
  S.add3 = (k, t, a, u) => { floor(k); const D = 1.7, N = CHAIN.length, tt = a < 0 ? t % (N * D + 4) : 99, s = min(N - 1, Math.floor(tt / D)), f = a < 0 ? cl((tt - s * D) / .7) : 1, ss1 = ss(0, 1, f), cur = CHAIN[s], SW = 76, X0 = 14, slots = 3, cx = 330, S0 = .22;
    // the end of the chain: Z beside the A it began with. Z goes on past the edge of the picture
    if (cur.n === 'Z') { k.fade(ss1, () => { worldAt(k, CHAIN[0], 26, 1); worldAt(k, cur, 126, 1); arrow(k, 556, 190, 624, 190, 1, 4.4) }); card(k, 'A', 55, 34, 26, 'v'); card(k, 'Z', 380, 34, 26, NEW); words(k, 'better, so Z is better than A?', 380, 78, 21); words(k, 'and on, and on', 482, 191, 19); under(k, 'Z: a vast number of lives, barely worth living', 385, 19); if (a >= 0) k.tag(a ? 'Worse' : 'Better', 380, 130, t); return }
    // the row of earlier worlds: the last few, all to one scale, with the newest of them sliding in from the big area
    const first = max(0, s - slots); for (let i = first; i < s; i++) { const j = i - first - (s > slots ? 1 - ss1 : 0), w = CHAIN[i], last = i === s - 1, x = last ? mix(cx, X0 + (s - 1 - first) * SW, ss1) : X0 + j * SW, sc = last ? mix(1, S0, ss1) : S0; if (x < -40) continue; worldAt(k, w, x, sc); if (sc < .5) words(k, w.n, x + max(8, cw(w) * sc / 2), 247, 20) }
    k.fade(ss(.3, 1, f), () => worldAt(k, cur, cx, 1)); card(k, cur.n === '…' ? 'and so on' : cur.n, cx + max(30, cw(cur) / 2), 34, 26, cur.n.endsWith('+') ? NEW : 'v');
    if (s > 0 && f > .6) { const lbl = cur.n.endsWith('+') ? 'no worse than ' + CHAIN[s - 1].n + '?' : cur.n === '…' ? 'better, better…' : 'better than ' + CHAIN[s - 1].n + '?'; arrow(k, 250, 140, 318, 140, ss(.6, 1, f), 4.4); words(k, lbl, 150, 102, 21) } };
  S.add4 = (k, t, a, u) => { const X = [50, 176, 302, 428, 580], N = ['A', 'A+', 'B', '…', 'Z'], Y = 130;
    for (let i = 0; i < 4; i++) { arrow(k, X[i] + 32, Y, X[i + 1] - 32, Y, 1, 4.4); words(k, i ? 'better' : 'no worse', (X[i] + X[i + 1]) / 2, Y - 34, 19) }
    k.curve(4, [X[0], Y + 26], [315, Y + 142], [X[4], Y + 26]); X.forEach((x, i) => card(k, N[i], x, Y, 26, i % 4 ? 'w' : 'v')); words(k, 'so Z is better than A?', 315, Y + 58, 21);
    const sp = (t * .5) % 1; if (a < 0) k.solid(() => k.oval(mix(X[0], X[4], sp), Y - 56, 6), NEW);
    const cross = (x, y) => k.solid(() => { k.line(6, [x - 14, y - 14], [x + 14, y + 14]); k.line(6, [x + 14, y - 14], [x - 14, y + 14]) }, 'r');
    if (a === 0) cross(113, Y); if (a === 1) cross(239, Y); if (a === 2) cross(315, Y + 86); if (a === 3) k.tag('Better', X[4], Y - 62, t) };
