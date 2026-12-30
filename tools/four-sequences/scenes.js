  // ---- skepticism: the fire, the demon, the vat, and Putnam's word
  const FLAME = (k, x, y, t, s = 1) => tint(k, () => { for (const [dx, h, p] of [[-10, 24, 0], [0, 38, 2], [10, 28, 4]]) { const q = sin(t * 7 + p) * 4; k.poly([x + (dx - 8) * s, y], [x + (dx + q) * s, y - (h + q) * s], [x + (dx + 8) * s, y]) } });
  const chair = (k, x) => k.solid(() => { k.line(6, [x - 26, G - 24], [x + 14, G - 24]); k.line(6, [x - 24, G - 24], [x - 30, G - 72]); k.line(5, [x - 20, G - 24], [x - 22, G]); k.line(5, [x + 10, G - 24], [x + 12, G]) });
  const reader = (k, x, face) => { chair(k, x); k.man(x, G - 4, { face, look: 1, L: [8, -40], R: [24, -46] }); k.solid(() => k.box(x + 14, G - 56, 24, 16, 2)) };
  const fireplace = (k, x, t) => { k.solid(() => { k.line(8, [x - 42, G], [x - 42, G - 70], [x + 42, G - 70], [x + 42, G]) }); FLAME(k, x, G - 4, t) };
  S.dream = (k, t, a, u) => { floor(k); reader(k, 210, a === 1 ? 'shock' : 'calm'); fireplace(k, 380, t);
    const o = a < 0 ? .55 + .45 * sin(t * 1.2) : 1; k.fade(o, () => { think(k, 130, 62, t, () => words(k, 'z z z', 130, 62, 22, 800)) });
    if (a >= 0) k.tag(['Awake?', 'Maybe dreaming', 'Who knows?'][a], 520, 80, t) };
  const fiend = (k, x, y, t) => { k.solid(() => { k.oval(x, y, 30); k.poly([x - 26, y - 14], [x - 34, y - 50], [x - 8, y - 28]); k.poly([x + 26, y - 14], [x + 34, y - 50], [x + 8, y - 28]) }); k.cut(() => { for (const e of [-11, 11]) k.oval(x + e, y - 4, 5, 3 + sin(t * 2) * .6); k.ring(3, x, y + 6, 14, 10, .3, PI - .3) }) };
  S.demon = (k, t, a, u) => { floor(k); const X = 250, Y = 66 + sin(t * 1.8) * 5;
    reader(k, X, a === 1 || a === 3 ? 'shock' : 'calm'); fireplace(k, 430, t); fiend(k, 112, Y, t);
    const seen = a === 0 ? 1 - ss(0, 1.5, u) : 1; k.fade(seen, () => tint(k, () => { k.c.setLineDash([3, 8]); k.c.lineDashOffset = -t * 30; for (const p of [[X + 4, G - 80], [430, G - 46]]) k.line(2.4, [140, Y + 10], p); k.c.setLineDash([]) }));
    if (a >= 0) k.tag(['A real fire', 'Can’t tell', 'All in the mind', 'Who knows?'][a], 500, 80, t) };
  const tank = k0 => k0;
  const jar = (k, x, t) => { k.solid(() => k.box(x - 54, G - 30, 108, 30, 4)); k.solid(() => { k.line(5, [x - 38, G - 30], [x - 38, G - 112], [x + 38, G - 112], [x + 38, G - 30]); k.line(7, [x - 42, G - 112], [x + 42, G - 112]) }); halfBrain(k, x, G - 70, 1, 1.15); halfBrain(k, x, G - 70, -1, 1.15);
    for (let i = 0; i < 3; i++) { const q = (t * .5 + i / 3) % 1; k.ring(1.4, x - 22 + i * 22, G - 34 - q * 68, 2.4) } };
  const rack = (k, x, t) => { k.solid(() => k.box(x - 34, G - 120, 68, 120, 6)); k.cut(() => { for (let i = 0; i < 4; i++) { k.box(x - 24, G - 108 + i * 24, 48, 12, 3) } }); for (let i = 0; i < 4; i++) if (rnd(Math.floor(t * 4) + i * 9) > .4) tint(k, () => k.oval(x - 16, G - 102 + i * 24, 4)) };
  const wire = (k, x1, x2, t) => { k.curve(3, [x1, G - 16], [(x1 + x2) / 2, G + 14], [x2, G - 16]); for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; tint(k, () => k.oval(mix(x2, x1, q), G - 16 + 2 * q * (1 - q) * 30, 4.5)) } };
  const hands = (k, x, y) => { for (const d of [-1, 1]) k.solid(() => { const cx = x + d * 17; k.oval(cx, y + 6, 9, 11); for (let i = 0; i < 4; i++) k.line(4.5, [cx - 7 + i * 4.6, y], [cx - 9 + i * 6, y - 14 + abs(i - 1.5) * 3]); k.line(5, [cx - d * 7, y + 8], [cx - d * 16, y - 1]) }) };
  S.vat = (k, t, a, u) => { floor(k); jar(k, 200, t); rack(k, 440, t); wire(k, 214, 410, t);
    think(k, 300, 54, t, () => hands(k, 300, 52));
    if (a >= 0) k.tag(['I know', 'I don’t know', 'Who knows?'][a], 540, 70, t) };
  S.putnam = (k, t, a, u) => { floor(k); jar(k, 170, t); rack(k, 340, t); wire(k, 184, 310, t);
    think(k, 265, 50, t, () => words(k, '“vat”', 265, 50, 24, 800));
    // a real vat, outside the world the brain has ever met
    k.c.setLineDash([5, 7]); k.line(2.4, [440, 40], [440, G]); k.c.setLineDash([]);
    k.solid(() => { k.line(5, [500, G - 80], [508, G - 3], [572, G - 3], [580, G - 80]); k.line(4, [504, G - 44], [576, G - 44]) }); words(k, 'a real vat', 540, 248, 15);
    if (a >= 0) { const p = ss(.2, 1.4, u); tint(k, () => { k.c.setLineDash([4, 7]); k.line(3.4, [310, 46], [mix(310, 520, p), mix(46, 126, p)]); k.c.setLineDash([]) }); if (p >= 1 && a === 1) k.solid(() => { k.line(7, [408, 70], [432, 100]); k.line(7, [432, 70], [408, 100]) });
      k.tag(['It reaches it?', 'Can’t reach it', 'Does it reach?'][a], 530, 46, t) } };
  // ---- Twin Earth: two planets, two rivers, one word
  const globe = (k, x, y, label, t) => { k.ring(4, x, y, 46); k.curve(3, [x - 40, y - 16], [x - 10, y - 30 + sin(t) * 2], [x + 6, y - 6]); k.curve(3, [x - 14, y + 30], [x + 10, y + 6], [x + 40, y + 18]); words(k, label, x, y + 62, 15) };
  const river = (k, x, t, col, label) => { const f = () => { for (let i = 0; i < 2; i++) { const y = G - 8 + i * 9; for (let j = -3; j < 3; j++) { const X = x + j * 30 + (t * 18 + i * 14) % 30; k.curve(3, [X - 12, y], [X - 3, y - 7], [X + 6, y]) } } }; col ? tint(k, f) : f(); card(k, label, x, G + 24, 16) };
  const drinker = (k, x, d, t, say) => { k.man(x, G - 20, { look: d, face: 'happy', R: d > 0 ? [22, -54] : [13, -34], L: d < 0 ? [-22, -54] : [-13, -34] }); k.solid(() => k.poly([x + d * 16, G - 82], [x + d * 30, G - 82], [x + d * 27, G - 64], [x + d * 19, G - 64])); if (say) think(k, x - d * 16, 52, t, () => words(k, say, x - d * 16, 52, 19, 800)) };
  S.twinwater = (k, t, a, u) => { river(k, 150, t, false, 'H₂O'); river(k, 490, t, true, 'XYZ'); drinker(k, 120, 1, t, '“water”'); drinker(k, 520, -1, t, '“water”'); globe(k, 265, 86, 'Earth', t); globe(k, 385, 86, 'Twin Earth', -t);
    if (a >= 0) k.tag(['Same meaning', 'Two meanings', 'Who knows?'][a], 320, 186, t) };
  const headOf = (k, x, t, col) => { k.ring(5, x, 110, 62, 68); k.line(5, [x - 24, 172], [x - 28, 206]); k.line(5, [x + 24, 172], [x + 28, 206]); halfBrain(k, x, 82, 1, .9); halfBrain(k, x, 82, -1, .9); const drop = () => k.poly([x, 112], [x - 14, 140], [x - 8, 154], [x + 8, 154], [x + 14, 140]); col ? tint(k, drop) : drop() };
  S.twinhead = (k, t, a, u) => { headOf(k, 180, t, a === 1); headOf(k, 460, t, a === 1); words(k, 'You', 180, 230, 17); words(k, 'Your twin', 460, 230, 17); words(k, '=', 320, 110, 44, 800);
    if (a === 1) { const p = ss(.2, 1.2, u); k.fade(p, () => { card(k, 'H₂O', 180, 254, 16); card(k, 'XYZ', 460, 254, 16) }) }
    if (a >= 0) k.tag(['Same thought', 'Different thoughts', 'Who knows?'][a], 320, 40, t) };
  S.arthritis = (k, t, a, u) => { floor(k); const man = (x, label) => { k.man(x, G - 2, { face: 'sad', look: 1, R: [12, -26], L: [-13, -34] }); tint(k, () => { k.ring(3, x + 9, G - 24, 10 + sin(t * 6) * 2) }); think(k, x - 30, 52, t, () => words(k, 'arthritis?', x - 30, 52, 17, 800)); words(k, label, x, 248, 15) };
    const doc = (x, yes) => { k.man(x, G - 2, { hair: 'bun', face: yes ? 'happy' : 'calm', look: -1, L: [-22, -54] }); card(k, yes ? 'Yes, could be' : 'Only in joints', x + 6, G - 112, 15) };
    man(120, 'Here'); doc(230, false); k.line(3, [320, 20], [320, G]); man(440, 'Over there'); doc(550, true);
    if (a >= 0) k.tag(['Same thought', 'Different', 'Who knows?'][a], 320, 168, t) };
  // ---- Otto's notebook
  const museum = (k, x) => { k.solid(() => { k.poly([x - 52, G - 82], [x, G - 116], [x + 52, G - 82]); k.box(x - 52, G - 8, 104, 8); for (const d of [-36, -12, 12, 36]) k.box(x + d - 5, G - 78, 10, 68) }) };
  const otbook = (k, x, y) => { k.solid(() => k.box(x - 30, y - 20, 60, 40, 4)); k.cut(() => { k.line(2, [x, y - 18], [x, y + 18]); for (const d of [-8, 0, 8]) { k.line(1.6, [x - 24, y + d], [x - 6, y + d]); k.line(1.6, [x + 6, y + d], [x + 24, y + d]) } }) };
  S.otto = (k, t, a, u) => { floor(k); museum(k, 550);
    k.man(130, G, { hair: 'pony', face: 'happy', look: 1 }); think(k, 112, 56, t, () => words(k, '53rd St', 112, 56, 19, 800)); words(k, 'Inga', 130, 248, 16);
    k.man(318, G, { hair: 'cap', face: 'calm', look: 1, L: [8, -52], R: [32, -44] }); otbook(k, 378, G - 46); words(k, 'Otto', 318, 248, 16); card(k, '53rd St', 416, G - 90, 16);
    if (a === 0) { const p = ss(.2, 1.2, u); tint(k, () => { k.c.setLineDash([6, 7]); k.ring(3, 352, G - 54, 58 * p + 1, 66 * p + 1); k.c.setLineDash([]) }); k.tag('One mind', 340, 44, t) }
    if (a === 1) k.tag('A tool', 366, 44, t); if (a === 2) k.tag('Who knows?', 340, 44, t) };
  const phone = (k, x, y) => { k.solid(() => k.box(x - 15, y - 26, 30, 52, 6)); k.cut(() => k.box(x - 10, y - 19, 20, 34, 2)) };
  S.phone = (k, t, a, u) => { floor(k); k.man(220, G, { face: a === 0 ? 'happy' : 'calm', look: 1, R: [28, -48] }); phone(k, 252, G - 56); think(k, 190, 54, t, () => words(k, a === 0 ? '555-0134' : '?', 190, 54, a === 0 ? 17 : 30, 800));
    card(k, 'Sam: 555-0134', 420, 110, 20); tint(k, () => { k.c.setLineDash([3, 8]); k.c.lineDashOffset = -t * 24; k.line(2.6, [270, G - 62], [354, 122]); k.c.setLineDash([]) });
    if (a >= 0) k.tag(['I know it', 'I can find it', 'Who knows?'][a], 500, 56, t) };
  S.forger = (k, t, a, u) => { floor(k); bed(k, 190); patient(k, 190, 'sleep'); words(k, 'z z', 150 + sin(t) * 3, G - 92, 18, 800);
    k.man(350, G, { hair: 'hat', look: 1, face: 'calm', lean: .35, R: [38, -56], L: [10, -44] }); k.solid(() => k.box(372, G - 34, 60, 34, 4)); otbook(k, 402, G - 56);
    const q = sin(t * 6) * 4; tint(k, () => k.line(5, [388, G - 62], [398 + q, G - 82]));
    const s = (t % 4) / 4; card(k, s < .5 ? '53rd St' : '35th St', 510, G - 100, 18); if (s < .5) { } else tint(k, () => k.line(3, [474, G - 82], [546, G - 82]));
    if (a >= 0) k.tag(['Memory changed', 'Fooled', 'Who knows?'][a], 490, 54, t) };
  // ---- zombies: two of you, and only one with the light on
  const glow = (k, x, y, t) => tint(k, () => { k.oval(x, y, 6); for (let i = 0; i < 8; i++) { const z = i * PI / 4 + t * .5; k.line(2.4, [x + cos(z) * 10, y + sin(z) * 10], [x + cos(z) * (16 + sin(t * 3 + i) * 2), y + sin(z) * (16 + sin(t * 3 + i) * 2)]) } });
  const two = (k, t, say = true) => { floor(k); const w = [18, -80 + sin(t * 8) * 5]; for (const x of [200, 440]) k.man(x, G, { s: 1.15, face: 'happy', R: w }); words(k, 'You', 200, 248, 17); words(k, 'Zombie you', 440, 248, 17); if (say) for (const x of [118, 358]) { card(k, 'Ouch!', x, 96, 16) } };
  S.zom1 = (k, t, a, u) => { two(k, t); glow(k, 200, 62, t); k.c.setLineDash([3, 6]); k.ring(2, 440, 62, 17); k.c.setLineDash([]);
    if (a >= 0) k.tag(['I can picture it', 'Makes no sense', 'Who knows?'][a], 320, 34, t) };
  S.zom2 = (k, t, a, u) => { two(k, t, false); glow(k, 200, 62, t); const o = a < 0 ? .6 + .4 * sin(t * 2) : 1;
    if (a === 0 || a === 1) { const p = a === 0 ? ss(.2, 1.4, u) : ss(.2, 1.4, u) * .75; k.fade(1 - p, () => k.man(440, G, { s: 1.15 })); }
    k.fade(o, () => words(k, a < 0 ? '?' : '', 440, 62, 40, 800));
    if (a >= 0) k.tag(['No such thing', 'Only in thought', 'Could be', 'Who knows?'][a], 440, 62, t) };
  S.zom3 = (k, t, a, u) => { floor(k); for (const [x, on, name] of [[170, 1, 'You'], [450, 0, 'Zombie you']]) { k.man(x, G, { face: 'calm', look: 1, L: [12, -40], R: [34, -44] }); k.solid(() => { k.box(x + 6, G - 40, 66, 8, 2); k.line(5, [x + 66, G - 34], [x + 66, G]) }); k.solid(() => k.box(x + 24, G - 50, 34, 8, 1)); words(k, name, x, 248, 16); card(k, 'Why do I feel?', x + 14, 84, 17); if (on) glow(k, x - 44, G - 100, t); }
    if (a >= 0) k.tag(['Empty words', 'Means it', 'Who knows?'][a], 450, 40, t) };
  S.zom4 = (k, t, a, u) => { floor(k); const glass = (x, label, col) => { const f = () => k.poly([x - 26, G - 62], [x + 26, G - 62], [x + 20, G - 4], [x - 20, G - 4]); col ? tint(k, f) : f(); k.line(4, [x - 32, G - 90], [x - 22, G], [x + 22, G], [x + 32, G - 90]); card(k, label, x, G - 116, 17) };
    glass(90, 'H₂O', true); glass(200, 'XYZ?', false); k.line(3, [290, 30], [290, G]); k.man(390, G, { face: 'happy' }); glow(k, 390, G - 108, t); k.man(530, G, { face: 'happy' }); card(k, 'Zombie?', 530, G - 116, 17); words(k, 'Water', 145, 248, 16); words(k, 'Mind', 460, 248, 16);
    if (a >= 0) k.tag(['Possible', 'Not shown', 'Who knows?'][a], 290, 40, t) };
