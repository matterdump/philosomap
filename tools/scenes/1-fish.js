  // ---- four from outside analytic philosophy (30 Dec 2026). First the happy fish: a bridge, two friends, the river below
  { const fishy = (k, x, y, s, d, t) => k.at(x, y, 0, s * d, s, () => { const w = sin(t * 9) * 3; k.solid(() => { k.oval(0, 0, 16, 8); k.poly([-11, 0], [-26, -9 + w], [-22, 0], [-26, 9 + w]) }, 'o'); k.curve(2.2, [2, -5], [-2, 0], [2, 5]); k.oval(9, -2, 2) });
    const stream = (k, t, happy) => { const top = x => 192 + sin(x / 40 + t * 1.2) * 2.5;
      for (const [x, r] of [[-6, 74], [646, 74]]) k.solid(() => k.oval(x, 206, r, 34), 'g');
      k.solid(() => k.shape(c => { c.moveTo(-9, 275); for (let x = -9; x <= 650; x += 10) c.lineTo(x, top(x)); c.lineTo(650, 275) }), 's');
      k.on('w', () => { for (let y = 208; y <= 250; y += 20) for (let x = 0; x < W; x += 92) { const z = x + (y % 40) * 1.3; k.curve(3, [z, y + sin(t + x) * 2], [z + 14, y - 5], [z + 30, y + sin(t + x) * 2]) } });
      for (let i = 0; i < 5; i++) { const q = t * (.5 + rnd(i) * .3) + i * 1.3, x = 320 + sin(q) * (190 + rnd(i + 3) * 60), y = 216 + rnd(i + 7) * 26 + sin(q * 3) * 5 - (happy ? abs(sin(q * 2.4)) * 34 : 0); fishy(k, x, y, 1.1, cos(q) > 0 ? 1 : -1, t + i) } };
    const bridge = k => { for (const x of [112, 528]) k.solid(() => k.line(8, [x, 150], [x, 204]), 'b');
      k.curve(4, [40, 158], [320, 40], [600, 158]); for (const [x, y] of [[80, 166], [152, 140], [488, 140], [560, 166]]) k.line(4, [x, y], [x, y - 28]); k.solid(() => k.curve(11, [30, 190], [320, 74], [610, 190]), 'r') };
    const pals = (k, o = {}) => { k.man(270, 128, { col: 'g', hair: 'bun', face: o.zf || 'happy', look: 1, L: o.zl || [-13, -34], R: o.zr || [13, -34] }); k.man(372, 129, { col: 'v', cap: 'a', hair: 'cap', dir: -1, face: o.hf || 'calm', look: -1, L: o.hl || [-13, -34], R: o.hr || [13, -34] }) };
    const mind = (k, x, t, f) => { k.solid(() => { k.oval(x + 58, 32, 44, 26); k.oval(x + 98, 58, 5.5); k.oval(x + 107, 69, 3.5) }, 'w'); f(x + 58, 32) };
    S.f5bridge = (k, t, a) => { bridge(k); stream(k, t, a === 0); pals(k, { zr: [34, -10] }); if (a < 0) k.tag('Zhuangzi', 210, 24, t); if (a === 0) k.tag('Happy fish!', 210, 24, t); if (a === 1) k.tag('Just fish?', 430, 24, t) };
    S.f5huizi = (k, t, a) => { bridge(k); stream(k, t); pals(k, { hl: [-34, -52], zf: a === 0 ? 'shock' : 'happy' }); if (a < 0) k.tag('You’re no fish!', 446, 24, t); if (a === 0) mind(k, 150, t, (x, y) => words(k, '?', x, y, 32)); if (a === 1) mind(k, 150, t, (x, y) => fishy(k, x, y, 1.3, 1, t)) };
    S.f5you = (k, t, a) => { bridge(k); stream(k, t); pals(k, { zr: [36, -50], hf: a === 0 ? 'shock' : 'calm' }); if (a < 0) k.tag('You’re not me!', 196, 24, t); if (a === 0) { words(k, '?', 372, 24 + sin(t * 3) * 4, 36); words(k, '?', 270, 24 - sin(t * 3) * 4, 36) } if (a === 1) k.tag('Nice try', 432, 24, t) };
    S.f5back = (k, t, a) => { bridge(k); stream(k, t, a === 0); pals(k, { zr: [22, -4], zl: [-22, -4], hf: a === 0 ? 'sad' : a === 1 ? 'happy' : 'calm' }); if (a < 0) k.tag('From right here', 196, 24, t); if (a === 0) k.tag('I know!', 214, 24, t); if (a === 1) k.tag('You don’t!', 432, 24, t) };
  }
