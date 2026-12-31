  // ---- the ship of Theseus: 24 planks in 3 rows of 8. Old planks are brown, new ones gold
  { const PL = Array.from({ length: 24 }, (_, i) => i).sort((p, q) => rnd(p + 300) - rnd(q + 300));
    const plankQ = i => { const r = Math.floor(i / 8), c = i % 8, y0 = -48 + r * 16, y1 = y0 + 16, hw = y => 132 - (y + 48) * .7, q = (y, f) => -hw(y) + 2 * hw(y) * f;
      return [[q(y0, c / 8) + 1.2, y0 + 1.2], [q(y0, (c + 1) / 8) - 1.2, y0 + 1.2], [q(y1, (c + 1) / 8) - 1.2, y1 - 1.2], [q(y1, c / 8) + 1.2, y1 - 1.2]] };
    const plank = (k, i, dx = 0, dy = 0, r = 0) => { const p = plankQ(i), cx = (p[0][0] + p[2][0]) / 2, cy = (p[0][1] + p[2][1]) / 2; k.at(cx + dx, cy + dy, r, 1, 1, () => k.poly(...p.map(([x, y]) => [x - cx, y - cy]))) };
    // st(i): the state of plank i, from 0 (old) to 1 (new). fly(i): [dx, dy, there yet, turn] for a plank arriving from somewhere else
    const ship = (k, x, y, s, t, st, o = {}) => k.at(x, y + (o.still ? 0 : sin(t * 1.3) * 2), o.still ? 0 : sin(t * .9) * .02, s, s, () => {
      k.solid(() => { k.line(7, [0, -44], [0, -176]); k.line(6, [-64, -160], [64, -160]) }, 'b');
      const sail = () => k.shape(c => { c.moveTo(-58, -156); c.lineTo(58, -156); c.quadraticCurveTo(52, -118, 68, -80); c.quadraticCurveTo(0, -92, -68, -80); c.quadraticCurveTo(-52, -118, -58, -156) });
      k.solid(sail, 'w'); k.clip(c => c.rect(-54, -153, 108, 66), () => k.on('r', () => { for (const q of [-34, 0, 34]) k.poly([q - 7, -156], [q + 7, -156], [q * 1.12 + 7.6, -78], [q * 1.12 - 7.6, -78]) }));
      k.solid(() => k.poly([2, -178], [30, -170 + sin(t * 4) * 3], [2, -163]), 'r', 2.6);
      k.solid(() => { k.curve(8, [-131, -48], [-148, -68], [-142, -92]); k.curve(8, [131, -48], [148, -68], [158, -82]) }, 'b');
      const old = [], fresh = [], moving = [];
      for (let i = 0; i < 24; i++) { const p = st(i), f = o.fly?.(i); if (f) { if (f[2] > 0) (f[0] || f[1] ? moving : old).push([i, ...f]) } else if (p <= 0) old.push([i]); else if (p >= 1) fresh.push([i]); else moving.push([i, p]) }
      k.solid(() => { for (const [i] of [...old, ...fresh]) plank(k, i) }, 'b'); k.on('y', () => { for (const [i] of fresh) plank(k, i) });
      if (o.rot !== undefined) { const p = plankQ(o.rot); k.line(2.2, [p[0][0] + 6, p[0][1] + 3], [p[0][0] + 14, p[0][1] + 9], [p[0][0] + 22, p[0][1] + 5]) }
      for (const [i, p, dy, , r] of moving) if (dy !== undefined) k.solid(() => plank(k, i, p, dy, r), 'b');
        else if (p < .5) { const q = ss(0, .5, p); k.fade(1 - q, () => k.solid(() => plank(k, i, q * 20, q * 80, q * .8), 'b')) } else { const q = 1 - ss(.5, 1, p); k.solid(() => plank(k, i, 0, -q * 90, q * .3), 'y') } });
    const sea = (k, t, a = -9, b = 650) => { const top = x => 204 + sin(x / 38 + t * 1.3) * 3; k.solid(() => k.shape(c => { c.moveTo(a, 275); for (let x = a; x < b; x += 10) c.lineTo(x, top(x)); c.lineTo(b, top(b)); c.lineTo(b, 275) }), 's');
      k.on('w', () => { for (const [y, d] of [[222, 0], [242, 26]]) for (let x = a + 16 + d; x < b - 34; x += 74) k.curve(3, [x, y + sin(t * 1.5 + x) * 1.5], [x + 13, y - 6], [x + 28, y + sin(t * 1.5 + x) * 1.5]) }) };
    const newCount = st => { let n = 0; for (let i = 0; i < 24; i++) if (st(i) >= .5) n++; return n };
    const shipScene = (k, t, a, st, labels, rot) => { ship(k, 320, 212, 1, t, st, { rot }); sea(k, t); const n = newCount(st);
      card(k, n + (n === 1 ? ' new plank' : ' new planks') + ' of 24', 110, 32, 21); if (a >= 0) k.tag(labels[a], 490, 66, t) };
    S.plank1 = (k, t, a) => { const tt = a < 0 ? t : 9; shipScene(k, t, a, i => i === PL[0] ? ss(1.2, 3, tt) : 0, ['Same ship', 'New ship?'], tt < 1.2 ? PL[0] : undefined) };
    S.plankhalf = (k, t, a) => { const tt = a < 0 ? t : 99; shipScene(k, t, a, i => { const j = PL.indexOf(i); return j === 0 ? 1 : j < 12 ? ss(.4 + (j - 1) * .45, .8 + (j - 1) * .45, tt) : 0 }, ['Same ship', 'Half the same?', 'New ship']) };
    S.plankall = (k, t, a) => { const tt = a < 0 ? t : 99; shipScene(k, t, a, i => { const j = PL.indexOf(i); return j < 12 ? 1 : ss(.4 + (j - 12) * .4, .8 + (j - 12) * .4, tt) }, ['Same ship', 'Not the same']); if (a < 0 && t > 5.4) k.fade(ss(5.4, 6, t), () => k.tag('Same ship?', 490, 66, t)) };
    S.hobbes = (k, t, a) => { const L = 162, R = 480, s = .62, tt = a < 0 ? t : 99, px = 604, py = G - 8;
      ship(k, L, 212, s, t, () => 1); sea(k, t, -9, 332);
      // the shore, and the old planks flying one by one from the pile to the ship rebuilt there
      k.solid(() => k.shape(c => { c.moveTo(322, 275); c.quadraticCurveTo(326, G + 2, 360, G + 2); c.lineTo(650, G + 2); c.lineTo(650, 275) }), 'g');
      k.solid(() => { for (let j = 0; j < 4; j++) k.box(px - 24 + (j % 2) * 5, py - j * 9 - 1, 42, 7, 1) }, 'b', 2.6);
      k.solid(() => { k.line(6, [R - 74, G - 1], [R - 58, G - 13]); k.line(6, [R + 74, G - 1], [R + 58, G - 13]) }, 'a', 2.6);
      ship(k, R, G - 5, s, t, () => 0, { still: 1, fly: i => { const j = PL.indexOf(i), q = ss(.3 + j * .2, .7 + j * .2, tt); if (q <= 0) return [0, 0, 0]; if (q >= 1) return [0, 0, 1, 0]; const p = plankQ(i), cx = (p[0][0] + p[2][0]) / 2, cy = (p[0][1] + p[2][1]) / 2, fx = (px - R) / s - cx, fy = (py - (G - 6)) / s - cy; return [fx * (1 - q), fy * (1 - q) - sin(q * PI) * 90, 1, (1 - q) * 1.5] } });
      if (a < 0) { k.tag('Repaired', L, 64, t); k.tag('Rebuilt', R, 64, t + 1) }
      if (a === 0 || a === 2) k.tag('Theseus’s', L, 64, t); if (a === 1 || a === 2) k.tag('Theseus’s', R, 64, t + 1); if (a === 3) { k.tag('Not his', L, 64, t); k.tag('Not his', R, 64, t + 1) } };
  }

  // ---- skepticism: the fire, the demon, the vat, and Putnam's word
  { const flame = (k, x, y, t) => { const f = (s, col) => k.solid(() => k.shape(c => { const q = sin(t * 7) * 4, r = sin(t * 7 + 2) * 4, w = 20 * s, h = 44 * s; c.moveTo(x - w, y - 2); c.quadraticCurveTo(x - w - 4, y - h * .5, x - w * .55 + q * s, y - h * .8 - q * s); c.quadraticCurveTo(x - w * .3, y - h * .6, x - w * .1, y - h * .62); c.quadraticCurveTo(x, y - h, x + r * s, y - h * 1.15 - r * s); c.quadraticCurveTo(x + w * .5, y - h * .7, x + w * .5, y - h * .55); c.lineTo(x + w * .85 - q * s, y - h * .8 + q * s); c.quadraticCurveTo(x + w + 4, y - h * .4, x + w, y - 2) }), col, s < 1 ? .1 : undefined); f(1, 'o'); f(.6, 'y') };
    const reader = (k, x, face) => { k.solid(() => { k.line(6, [x - 24, G - 26], [x - 31, G - 78]); k.line(6, [x - 26, G - 26], [x + 14, G - 26]); k.line(5, [x - 20, G - 26], [x - 22, G - 2]); k.line(5, [x + 10, G - 26], [x + 12, G - 2]) }, 'b'); k.man(x, G, { face, look: 1, L: [8, -40], R: [24, -46] }); k.solid(() => k.box(x + 12, G - 60, 26, 18, 2), 's', 2.6); k.line(2.2, [x + 25, G - 58], [x + 25, G - 44]) };
    const fireplace = (k, x, t) => { k.on('k', () => k.box(x - 36, G - 68, 72, 68)); flame(k, x, G - 2, t); k.solid(() => { k.line(14, [x - 42, G - 6], [x - 42, G - 74]); k.line(14, [x + 42, G - 6], [x + 42, G - 74]); k.line(12, [x - 52, G - 80], [x + 52, G - 80]) }, 'a') };
    S.dream = (k, t, a) => { floor(k); fireplace(k, 380, t); reader(k, 210, a === 1 ? 'shock' : 'calm');
      k.fade(a < 0 ? .55 + .45 * sin(t * 1.2) : 1, () => think(k, 130, 62, t, () => words(k, 'z z z', 130, 62, 28), -1));
      if (a >= 0) k.tag(['Awake?', 'Maybe dreaming', 'Who knows?'][a], 520, 80, t) };
    const fiend = (k, x, y, t) => { for (const d of [-1, 1]) k.solid(() => k.shape(c => { c.moveTo(x + d * 28, y - 8); c.quadraticCurveTo(x + d * 42, y - 26, x + d * 32, y - 50); c.quadraticCurveTo(x + d * 24, y - 32, x + d * 8, y - 26) }), 'w'); k.solid(() => k.oval(x, y, 31), 'v');
      for (const e of [-11, 11]) { k.solid(() => k.oval(x + e, y - 4, 7, 5 + sin(t * 2) * .6), 'y', 2.2); k.oval(x + e + 1.5, y - 4, 2.4) } k.line(3, [x - 20, y - 16], [x - 6, y - 11]); k.line(3, [x + 20, y - 16], [x + 6, y - 11]); k.ring(3, x, y + 6, 14, 11, .3, PI - .3) };
    S.demon = (k, t, a, u) => { floor(k); const X = 250, Y = 66 + sin(t * 1.8) * 5; fireplace(k, 430, t); reader(k, X, a === 1 || a === 3 ? 'shock' : 'calm');
      // the strings it pulls
      const seen = a === 0 ? 1 - ss(0, 1.5, u) : 1; k.soft(seen, () => k.dash([3, 9], -t * 30, () => { for (const p of [[X + 2, G - 92], [420, G - 92]]) k.line(3.4, [146, Y + 8], p) })); fiend(k, 112, Y, t);
      if (a >= 0) k.tag(['A real fire', 'Can’t tell', 'All in the mind', 'Who knows?'][a], 530, 80, t) };
    const rack = (k, x, t) => { k.solid(() => k.box(x - 36, G - 122, 72, 123, 6), 'g'); for (let i = 0; i < 4; i++) { k.solid(() => k.box(x - 26, G - 110 + i * 26, 52, 16, 3), 'w', 2.4); k.solid(() => k.oval(x - 15, G - 102 + i * 26, 4), rnd(Math.floor(t * 4) + i * 9) > .4 ? 'r' : 'a', 1.8); k.line(2.6, [x - 4, G - 102 + i * 26], [x + 18, G - 102 + i * 26]) } };
    const wire = (k, x1, x2, t) => { k.solid(() => k.curve(4, [x1, G - 14], [(x1 + x2) / 2, G + 16], [x2, G - 14]), 'r'); for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; k.solid(() => k.oval(mix(x2, x1, q), G - 14 + 2 * q * (1 - q) * 30, 5.5), 'y', 2.4) } };
    // here is one hand, and here is another
    const hands = (k, x, y) => { for (const d of [-1, 1]) k.solid(() => { const cx = x + d * 18; k.oval(cx, y + 6, 9.5, 10); for (let i = 0; i < 4; i++) k.line(4.6, [cx - 7 + i * 4.7, y], [cx - 9.5 + i * 6.3, y - 13 + abs(i - 1.5) * 3]); k.line(5, [cx - d * 7, y + 8], [cx - d * 14, y]) }, 'y', 2.2) };
    S.vat = (k, t, a) => { floor(k); rack(k, 440, t); wire(k, 240, 406, t); vat(k, 200, t, 1.15); think(k, 300, 54, t, () => hands(k, 300, 52));
      if (a >= 0) k.tag(['I know', 'I don’t know', 'Who knows?'][a], 540, 70, t) };
    S.putnam = (k, t, a, u) => { floor(k); rack(k, 340, t); wire(k, 210, 306, t); vat(k, 170, t, 1.15); think(k, 270, 48, t, () => words(k, '“vat”', 270, 49, 27));
      // a real vat, outside the world the brain has ever met
      k.dash([5, 9], 0, () => k.line(3.4, [440, 34], [440, G - 4]));
      k.solid(() => k.poly([500, G - 78], [508, G - 1], [572, G - 1], [580, G - 78]), 'a'); k.solid(() => k.oval(540, G - 78, 40, 8), 's'); k.line(3, [505, G - 38], [575, G - 38]); under(k, 'a real vat', 540, 21);
      if (a >= 0) { const p = ss(.2, 1.4, u); k.dash([4, 9], 0, () => k.line(4, [322, 48], [mix(322, 520, p), mix(48, 130, p)])); if (p >= 1 && a === 1) k.solid(() => { k.line(7, [408, 72], [432, 102]); k.line(7, [432, 72], [408, 102]) }, 'r');
        k.tag(['It reaches it?', 'Can’t reach it', 'Does it reach?'][a], 540, 44, t) } };
  }

  // ---- Twin Earth: two planets, two rivers, one word
  { const globe = (k, x, y, label, t) => { k.solid(() => k.oval(x, y, 44), 's'); k.clip(c => c.arc(x, y, 43, 0, 7), () => { const w = sin(t * .5) * 5; k.solid(() => { k.oval(x - 20 + w, y - 20, 20, 13, -.4); k.oval(x - 8 + w, y - 8, 9, 13, .4) }, 'g', 2.4); k.solid(() => { k.oval(x + 20 + w, y + 20, 18, 13, -.5); k.oval(x + 34 + w, y - 8, 10, 14) }, 'g', 2.4) }); words(k, label, x, y + 62, 21) };
    const river = (k, x0, x1, t, col, label, x) => { k.solid(() => k.shape(c => { c.moveTo(x0, 275); for (let q = x0; q <= x1; q += 10) c.lineTo(q, G - 12 + sin(q / 30 + t * 1.4) * 2.5); c.lineTo(x1, 275) }), col);
      k.on('w', () => { for (let i = 0; i < 2; i++) for (let j = 0; j < 9; j++) { const q = x0 + ((j * 36 + t * 18 + i * 18) % 324), y = G + 4 + i * 28; if (q > x0 + 18 && q < x1 - 18) k.curve(3, [q - 12, y], [q - 2, y - 7], [q + 8, y]) } }); card(k, label, x, 240, 22) };
    const drinker = (k, x, d, t) => { k.man(x, G - 20, { col: d > 0 ? 'r' : 'p', look: d, dir: d, face: 'happy', R: d > 0 ? [22, -54] : [13, -34], L: d < 0 ? [-22, -54] : [-13, -34] }); k.solid(() => k.poly([x + d * 16, G - 86], [x + d * 32, G - 86], [x + d * 29, G - 66], [x + d * 19, G - 66]), d > 0 ? 's' : 'o', 2.6); think(k, x - d * 26, 48, t, () => words(k, '“water”', x - d * 26, 49, 21), -d) };
    const bank = (k, x) => k.solid(() => k.box(x - 62, G - 20, 124, 70, 8), 'g');
    S.twinwater = (k, t, a) => { river(k, -9, 306, t, 's', 'H₂O', 230); river(k, 334, 650, t, 'o', 'XYZ', 410); bank(k, 100); bank(k, 540); drinker(k, 120, 1, t); drinker(k, 520, -1, t); globe(k, 255, 62, 'Earth', t); globe(k, 385, 62, 'Twin Earth', -t);
      if (a >= 0) k.tag(['Same meaning', 'Two meanings', 'Who knows?'][a], 320, 170, t) };
    const headOf = (k, x, col, liquid) => k.at(0, -9, 0, 1, 1, () => { k.solid(() => { k.box(x - 22, 160, 44, 40); k.shape(c => { c.moveTo(x - 70, 208); c.quadraticCurveTo(x - 66, 182, x - 22, 182); c.lineTo(x + 22, 182); c.quadraticCurveTo(x + 66, 182, x + 70, 208) }) }, col); k.solid(() => k.oval(x, 104, 58, 64), 'y'); halfBrain(k, x, 80, 1, 1.25); halfBrain(k, x, 80, -1, 1.25);
      k.solid(() => k.shape(c => { c.moveTo(x, 106); c.quadraticCurveTo(x + 15, 126, x + 15, 138); c.arc(x, 138, 15, 0, PI); c.quadraticCurveTo(x - 15, 126, x, 106) }), liquid) });
    S.twinhead = (k, t, a, u) => { headOf(k, 180, 'r', 's'); headOf(k, 460, 'p', a === 1 ? 'o' : 's'); words(k, 'You', 180, 217, 21); words(k, 'Your twin', 460, 217, 21); words(k, '=', 320, 100, 52);
      if (a === 1) k.fade(ss(.2, 1.2, u), () => { card(k, 'H₂O', 180, 246, 21); card(k, 'XYZ', 460, 246, 21) });
      if (a >= 0) k.tag(['Same thought', 'Different thoughts', 'Who knows?'][a], 320, 40, t) };
    S.arthritis = (k, t, a) => { floor(k); const man = (x, label) => { k.man(x, G, { col: 'o', hair: 'tuft', face: 'sad', look: 1, R: [12, -26], L: [-13, -34] }); k.solid(() => k.ring(3.4, x + 8, G - 22, 11 + sin(t * 6) * 2), 'r', 2.2); think(k, x - 24, 48, t, () => words(k, 'arthritis?', x - 24, 48, 19), -1); under(k, label, x, 21) };
      const doc = (x, yes) => { k.man(x, G, { col: 'w', hair: 'bun', face: yes ? 'happy' : 'calm', look: -1, dir: -1, L: [-22, -54] }); card(k, yes ? 'Yes, could be' : 'Only in joints', x + 4, G - 121, 20) };
      man(110, 'Here'); doc(230, false); k.line(3.4, [320, 14], [320, G]); man(450, 'Over there'); doc(566, true);
      if (a >= 0) k.tag(['Same thought', 'Different', 'Who knows?'][a], 298, 46, t) };
  }

  // ---- Otto's notebook. Otto wears green, Inga pink, and you red
  { const museum = (k, x) => { k.solid(() => k.box(x - 50, G - 78, 100, 72), 'v'); k.solid(() => { for (const d of [-38, -13, 13, 38]) k.box(x + d - 6, G - 78, 12, 70) }, 'w', 2.6); k.solid(() => k.box(x - 60, G - 9, 120, 10, 2), 'w'); k.solid(() => k.poly([x - 60, G - 80], [x, G - 118], [x + 60, G - 80]), 'o'); k.solid(() => k.oval(x, G - 92, 6), 'w', 2.4) };
    const notes = (k, x, y) => { k.solid(() => k.box(x - 33, y - 21, 66, 43, 5), 'o'); k.solid(() => k.box(x - 28, y - 18, 56, 36, 2), 'w', 2.2); k.line(2.4, [x, y - 18], [x, y + 18]); for (const d of [-9, 0, 9]) { k.line(2, [x - 22, y + d], [x - 6, y + d]); k.line(2, [x + 6, y + d], [x + 22, y + d]) } };
    S.otto = (k, t, a, u) => { floor(k); museum(k, 560); const p = a === 0 ? ss(.2, 1.2, u) : 0; if (p > 0) k.dash([9, 9], -t * 10, () => k.ring(3.6, 356, G - 58, 84 * p, 76 * p));
      k.man(130, G, { col: 'p', hair: 'pony', face: 'happy', look: 1 }); think(k, 108, 54, t, () => words(k, '53rd St', 108, 55, 21), -1); under(k, 'Inga', 130, 21);
      k.man(318, G, { col: 'g', hair: 'cap', face: 'calm', look: 1, L: [8, -52], R: [36, -44] }); notes(k, 378, G - 48); under(k, 'Otto', 318, 21); card(k, '53rd St', 420, G - 92, 21);
      if (a === 0) k.tag('One mind', 330, 44, t);
      if (a === 1) k.tag('A tool', 366, 44, t); if (a === 2) k.tag('Who knows?', 340, 44, t) };
    const phone = (k, x, y) => { k.solid(() => k.box(x - 16, y - 28, 32, 56, 7), 'v'); k.solid(() => k.box(x - 10, y - 20, 20, 36, 2), 's', 2.2) };
    S.phone = (k, t, a) => { floor(k); k.man(220, G, { face: a === 0 ? 'happy' : 'calm', look: 1, R: [28, -48] }); phone(k, 256, G - 58); think(k, 190, 52, t, () => words(k, a === 0 ? '555-0134' : '?', 190, 53, a === 0 ? 20 : 34), -1);
      k.dash([3, 9], -t * 24, () => k.line(3.4, [278, G - 66], [360, 126])); card(k, 'Sam: 555-0134', 440, 112, 25, 's');
      if (a >= 0) k.tag(['I know it', 'I can find it', 'Who knows?'][a], 500, 56, t) };
    S.forger = (k, t, a) => { floor(k); bed(k, 150); patient(k, 150, 'sleep', 'g'); words(k, 'z z', 112 + sin(t) * 3, G - 84, 26);
      k.solid(() => k.box(372, G - 34, 64, 35, 4), 'b'); k.man(338, G, { col: 'a', hair: 'hat', look: 1, face: 'calm', lean: .35, R: [44, -66], L: [10, -44] }); notes(k, 406, G - 57);
      const q = sin(t * 6) * 4; k.solid(() => k.line(5, [392, G - 60], [402 + q, G - 84]), 'r', 2.4);
      const s = t % 4 < 2; card(k, s ? '53rd St' : '35th St', 524, G - 98, 25, s ? 'w' : 'r'); if (!s) k.line(3.4, [492, G - 76], [556, G - 76]);
      if (a >= 0) k.tag(['Memory changed', 'Fooled', 'Who knows?'][a], 500, 52, t) };
  }

  // ---- the king, the ox and the sheep
  { const ox = (k, x, y, t, fear) => k.at(x + (fear ? sin(t * 22) * 1.6 : 0), y, 0, 1, 1, () => { k.solid(() => k.curve(4, [-50, -58], [-70, -46], [-64, -22]), 'b'); k.oval(-64, -20, 4.5, 6.5); for (const q of [-42, -20, 16, 34]) k.line(10, [q, -30], [q, -4]); k.solid(() => k.box(-52, -70, 100, 44, 18), 'b'); k.shade(() => k.oval(-14, -52, 17, 10));
      k.solid(() => { k.curve(6, [48, -82], [32, -98], [43, -108]); k.curve(6, [70, -82], [88, -96], [77, -108]) }, 'w', 2.6); k.solid(() => { k.oval(36, -76, 10, 5, .3); k.oval(82, -76, 10, 5, -.3); k.oval(59, -68, 19, 18) }, 'b'); k.solid(() => k.oval(59, -56, 13, 8.5), 'p', 2.6); k.oval(54, -56, 1.9); k.oval(64, -56, 1.9);
      for (const e of [51, 67]) if (fear) { k.solid(() => k.oval(e, -72, 5), 'w', 2); k.oval(e, -72, 2.2) } else k.oval(e, -72, 2.4) });
    const ewe = (k, x, y) => { sheepAt(k, x, y - 32) };
    const king = (k, x, t, o = {}) => { k.man(x, G, { col: 'v', skirt: 1, face: o.face || 'calm', look: o.look ?? 1, R: o.R || [13, -34], L: o.L || [-13, -34] }); k.solid(() => k.poly([x - 11, G - 81], [x - 14, G - 99], [x - 6, G - 91], [x, G - 102], [x + 6, G - 91], [x + 14, G - 99], [x + 13, G - 81]), 'y', 2.8) };
    const bell = (k, x, t) => { k.solid(() => { k.line(7, [x - 44, 96], [x - 44, G - 1]); k.line(7, [x + 44, 96], [x + 44, G - 1]); k.line(8, [x - 54, 96], [x + 54, 96]) }, 'r'); k.at(x, 101, sin(t * 1.4) * .08, 1, 1, () => { k.line(5, [0, 0], [0, 16]); k.solid(() => k.shape(c => { c.moveTo(-14, 14); c.lineTo(14, 14); c.quadraticCurveTo(18, 48, 28, 68); c.lineTo(-28, 68); c.quadraticCurveTo(-18, 48, -14, 14) }), 'y'); k.line(3, [-17, 36], [17, 36]); k.line(3, [-21, 54], [21, 54]) }) };
    const led = (k, x, t, walking) => { k.curve(3, [x + 70, G - 54], [x + 82, G - 36], [x + 92, G - 40]); k.man(x + 118, G, { s: .9, col: 's', hair: 'cap', cap: 'a', walk: walking ? t * 7 : undefined, look: 1, L: [-30, -42] }) };
    S.f5ox = (k, t, a, u) => { floor(k); bell(k, 576, t); const d = a === 0 ? ss(.2, 2.6, u) : 0, f = a === 1 ? ss(.2, 2.6, u) : 0; king(k, 70, t, { R: a === 0 ? [28, -60] : [13, -34], face: a === 1 ? 'sad' : a === 0 ? 'happy' : 'shock' });
      const x = mix(mix(250, 178, d), 330, f); ox(k, x, G, t, a !== 0); if (a !== 0) led(k, x, t, a === 1 && u < 2.6); else ewe(k, mix(700, 390, ss(.8, 2.8, u)), G); if (a < 0) k.tag('It’s trembling', 270, 84, t); if (a === 0) k.tag('Use a sheep', 90, 86, t) };
    S.f5sheep = (k, t, a) => { floor(k); bell(k, 576, t); king(k, 70, t, { face: a === 0 ? 'shock' : 'calm', R: [24, -52] }); ox(k, 210, G, t); ewe(k, 410, G); if (a < 0) k.tag('Just as innocent', 420, 124, t); if (a === 0) { words(k, '1', 220, 80, 42); words(k, '=', 320, 80, 42); words(k, '1', 420, 80, 42) } if (a === 1) k.tag('Why, though?', 90, 86, t) };
    S.f5seen = (k, t, a) => { floor(k); king(k, 130, t, { face: 'calm' }); ox(k, 310, G, t); k.solid(() => k.box(449, 84, 15, G - 83, 2), 'o'); k.fade(a === 1 ? .9 : .28, () => ewe(k, 550, G)); k.dash([5, 9], 0, () => k.line(3, [150, G - 74], [338, G - 74]));
      if (a === 0) heart(k, 170 + (t * 40 % 120), G - 98, 1.4); if (a === 1) k.dash([5, 9], 0, () => k.curve(3, [146, G - 88], [350, 6], [548, G - 66])); under(k, 'seen', 310, 21); under(k, 'not seen', 560, 21) };
    S.f5people = (k, t, a, u) => { floor(k); king(k, 70, t, { face: a === 1 ? 'sad' : 'calm', R: a === 0 ? [30, -56] : [13, -34] }); ox(k, 205, G, t); heart(k, 142, 98 + sin(t * 2) * 4, 1.6);
      const warm = a === 0 ? ss(.3, 2.4, u) : 0; for (const [i, x] of [380, 440, 505, 570].entries()) { k.man(x + (warm < 1 ? sin(t * 17 + i) * 1.2 : 0), G, { s: .86, col: ['g', 's', 'o', 'p'][i], hair: ['bun', 'cap', 'pony', 'tuft'][i], skirt: i % 2, cap: 'a', face: warm > .7 ? 'happy' : 'sad', look: -1, L: warm > .7 ? [-18, -62] : [8, -48], R: warm > .7 ? [18, -62] : [-8, -46] }); if (warm) k.fade(ss(i * .2, i * .2 + .4, warm), () => heart(k, x, 124 + sin(t * 2 + i) * 4, 1.2)) }
      if (a < 0) k.tag('Cold and hungry', 475, 112, t); if (a === 1) k.tag('Too hard?', 58, 86, t) };
  }

  // ---- lord and bondsman, one in purple and one in green
  { const A = (k, x, t, o) => k.man(x, G, { col: 'v', hair: 'tuft', ...o }), B = (k, x, t, o) => k.man(x, G, { col: 'g', hair: 'pony', ...o });
    const crown = (k, x, y) => k.solid(() => k.poly([x - 11, y + 1], [x - 14, y - 17], [x - 6, y - 9], [x, y - 20], [x + 6, y - 9], [x + 14, y - 17], [x + 13, y + 1]), 'y', 2.8);
    const throne = k => { k.solid(() => k.box(88, G - 112, 14, 113, 4), 'r'); k.solid(() => { k.box(94, G - 34, 62, 9, 3); k.line(6, [148, G - 26], [148, G - 2]) }, 'r') };
    const pow = (k, x, y, t) => { const P = []; for (let i = 0; i < 16; i++) { const z = i * PI / 8 + t, r = i % 2 ? 14 : 29; P.push([x + cos(z) * r, y + sin(z) * r]) } k.solid(() => k.poly(...P), 'y') };
    S.f5meet = (k, t, a) => { floor(k); const bob = sin(t * 2) * 2; if (a === 0) { k.fade(.9, () => k.solid(() => k.oval(220, 178, 62, 76), 'w')) } A(k, 220, t, { look: 1, bob, R: a === 1 ? [40, -44] : [13, -34], face: a === 1 ? 'happy' : 'calm' }); B(k, 420, t, { look: -1, dir: -1, bob: -bob, L: a === 1 ? [-40, -44] : [-13, -34], face: a === 1 ? 'happy' : 'calm' });
      if (a < 0) { card(k, 'See me', 220, 104, 22); card(k, 'No, see me', 420, 104, 22) } if (a === 0) k.tag('I know me', 220, 74, t); if (a === 1) k.tag('I see you', 320, 84, t) };
    S.f5fight = (k, t, a) => { floor(k); if (a < 0) { const c = sin(t * 6) * 8; A(k, 270 + c, t, { look: 1, face: 'shock', lean: .5, R: [44, -66], L: [-18, -44] }); B(k, 370 + c, t, { look: -1, dir: -1, face: 'shock', lean: -.5, L: [-44, -66], R: [18, -44] }); pow(k, 320 + c, 130, Math.floor(t * 6)); k.solid(() => { k.line(6, [304 + c, 162], [344 + c, 114]); k.line(6, [336 + c, 162], [296 + c, 114]) }, 'b', 2.8); k.tag('To the death', 320, 66, t) }
      else { A(k, 220, t, { face: a === 0 ? 'happy' : 'sad', R: a === 0 ? [20, -92] : [13, -34], L: a === 0 ? [-20, -92] : [-13, -34] }); B(k, a === 2 ? 420 : 470, t, { lying: 1, face: 'dead' }); if (a === 0) k.tag('I won!', 220, 88, t); if (a === 1) words(k, '…', 320, 116, 44); if (a === 2) words(k, '?', 320, 116, 44) } };
    S.f5yield = (k, t, a) => { floor(k); throne(k); A(k, 124, t, { face: a === 1 ? 'sad' : 'happy', look: 1, R: [30, -54] }); crown(k, 124, G - 83); B(k, 360, t, { s: .78, lean: -.7, look: -1, dir: -1, face: 'sad', L: [-40, -30], R: [-30, -22] }); if (a < 0) { k.tag('Master', 124, 86, t); k.tag('Servant', 372, 132, t + 1) }
      // everything done for him: a row of fruit rolls his way
      if (a === 0) for (const [x, d, col] of [[214, 0, 'o'], [256, 1, 'r'], [298, 2, 'y']]) { const y = G - 14 - abs(sin(t * 3 + d)) * 8; k.solid(() => k.oval(x, y, 13), col); k.line(3, [x, y - 13], [x + 3, y - 19]) }
      if (a === 1) { card(k, 'Yes, master', 420, 132, 22); k.tag('Is that all?', 124, 86, t) } };
    S.f5work = (k, t, a, u) => { floor(k); throne(k); A(k, 124, t, { face: a === 1 ? 'shock' : a === 0 ? 'happy' : 'sleep', R: [26, -46] }); crown(k, 124, G - 83);
      const h = max(0, sin(t * 6)), grow = a < 0 ? .45 : ss(.1, 2.4, u); for (let i = 0; i < 3; i++) k.fade(ss(i / 3, (i + 1) / 3, grow), () => { const x = 492 + i * 48, y = 34 + i * 20; k.solid(() => k.box(x, G - y, 36, y + 1, 2), ['s', 'w', 'p'][i]); k.solid(() => k.poly([x - 6, G - y], [x + 18, G - y - 20], [x + 42, G - y]), 'r'); k.box(x + 13, G - 17, 10, 17) });
      k.solid(() => k.box(408, G - 26, 58, 27, 3), 'b'); B(k, 370, t, { look: 1, face: a === 1 && u > 2.4 ? 'happy' : 'calm', R: [30, -54 - h * 30], L: [20, -34] }); k.solid(() => k.line(5, [396, G - 50 - h * 30], [418, G - 66 - h * 44]), 'b', 2.6); k.solid(() => k.box(406, G - 80 - h * 44, 27, 15, 3), 'a', 2.8);
      if (a === 1) k.tag('I made that', 370, 78, t); if (a === 0) k.tag('Mine!', 124, 86, t) };
  }

  // ---- the café waiter
  { const waiter = (k, x, t, o = {}) => { const up = o.still ? 0 : sin(t * 3) * 3; k.man(x, G, { col: 'v', hair: 'tuft', face: o.face || 'happy', walk: o.walk, look: 1, lean: o.lean ?? .25, L: [-20, -40], R: o.R || [34, -92 + up] }); k.solid(() => k.poly([x - 8, G - 41], [x + 8, G - 41], [x + 12, G - 14], [x - 12, G - 14]), 'w', 2.8);
      if (!o.R) { const y = G - 98 + up; k.solid(() => k.box(x + 20, y - 20, 12, 18, 2), 'o', 2.6); k.solid(() => { k.box(x + 42, y - 22, 10, 20, 2); k.box(x + 45, y - 34, 4, 14) }, 'g', 2.6); k.solid(() => k.line(5, [x + 12, y], [x + 64, y]), 'a') } };
    const table = (k, x, y = 0) => { k.solid(() => { k.line(5, [x, G - 44], [x, G - 4]); k.line(5, [x - 16, G - 2], [x + 16, G - 2]) }, 'b'); k.solid(() => k.line(8, [x - 32, G - 45], [x + 32, G - 45]), 'w') };
    const inkwell = (k, x, s = 1) => k.at(x, G, 0, s, s, () => { k.solid(() => k.box(-42, -54, 84, 55, 11), 's'); k.on('v', () => k.box(-36, -30, 72, 25, 7)); k.solid(() => k.box(-20, -68, 40, 16, 3), 's'); k.solid(() => k.box(-25, -78, 50, 11, 3), 'y'); k.on('w', () => k.line(4, [-32, -44], [-32, -36])) });
    S.f5cafe = (k, t, a) => { floor(k); if (a === 1) for (const d of [-1, 1]) { const x = 320 + d * 330; k.solid(() => k.shape(c => { c.moveTo(x, -9); c.lineTo(x - d * 92, -9); c.quadraticCurveTo(x - d * 84, 90, x - d * 26, 128); c.quadraticCurveTo(x - d * 40, 170, x - d * 34, G + 1); c.lineTo(x, G + 1) }), 'r'); k.curve(2.6, [x - d * 62, 0], [x - d * 56, 70], [x - d * 22, 118]); k.solid(() => k.line(6, [x - d * 12, 128], [x - d * 30, 128]), 'y') }
      table(k, 470); k.man(530, G, { col: 'g', hair: 'bun', look: -1, dir: -1, L: [-28, -46], R: [10, -34] }); const q = (t * .45) % 2, x = 150 + 220 * (q < 1 ? ss(0, 1, q) : 1 - ss(1, 2, q)); waiter(k, x, t, { walk: t * 11 }); if (a === 0) k.tag('Very good', 530, 108, t); if (a === 1) k.tag('On stage', x, 66, t) };
    S.f5ink = (k, t, a) => { floor(k); inkwell(k, 170, 1.15); under(k, 'An inkwell', 170, 21); waiter(k, 450, t, { still: a === 0 }); under(k, 'A waiter?', 450, 21); if (a === 0) k.tag('Both just are', 310, 60, t); if (a === 1) k.tag('Keeps choosing', 450, 60, t) };
    S.f5dawn = (k, t, a, u) => { floor(k); k.solid(() => k.oval(320, 52, 32), 'w'); k.line(4.4, [320, 52], [320, 32]); k.line(4.4, [320, 52], [327, 70]); k.oval(320, 52, 3); words(k, '5 a.m.', 320, 104, 22);
      const g = a === 0 ? ss(.2, 1.8, u) : a === 1 ? ss(.8, 3, u) : 0; bed(k, 130, () => { if (!g) patient(k, 130, 'sleep', 's'); else k.solid(() => k.box(72, G - 50, 26, 13, 5), 's', 2.4) });
      if (g) { const x = mix(230, 450, g), sw = sin(t * 4) * 14; waiter(k, x, t, { R: [30 + sw, -34], face: a === 1 ? 'sad' : 'happy', walk: g < 1 ? t * 9 : undefined }); k.solid(() => k.line(4.4, [x + 24 + sw, G - 62], [x + 44 + sw * 1.4, G - 12]), 'b', 2.6); k.solid(() => k.poly([x + 38 + sw * 1.4, G - 16], [x + 50 + sw * 1.4, G - 16], [x + 58 + sw * 1.4, G - 1], [x + 32 + sw * 1.4, G - 1]), 'y', 2.8) }
      table(k, 580) };
    S.f5me = (k, t, a) => { floor(k); for (const [x, hair, d, col] of [[232, 'bun', 1, 's'], [408, 'pony', -1, 'g']]) k.man(x, G, { hair, col, look: d, dir: d, face: 'happy', R: d > 0 ? [30, -56 + sin(t * 5) * 8] : [13, -34], L: d < 0 ? [-30, -56 - sin(t * 5) * 8] : [-13, -34] }); table(k, 320);
      k.man(100, G, { col: 'o', hair: 'tuft', face: a === 0 ? 'shock' : 'sad', look: 1, L: [-8, -40], R: a === 1 ? [30, -70] : [8, -40] }); if (a < 0) k.tag('I’m just not the sort', 130, 92, t); if (a === 0) { inkwell(k, 160, .62); k.tag('Like an inkwell?', 130, 92, t) } if (a === 1) k.tag('So far…', 100, 92, t) };
  }
