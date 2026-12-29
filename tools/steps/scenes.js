// Scenes for the step-by-step thought experiments: black, white and see-through, in the same style as the trolley scenes.
//   const s = stepScene('pond'); parent.append(s.el); s.answer(i, instant); s.reset(); s.stop();
// Every scene is a function of time alone, (k, t, a, u): t seconds since it began, a the answer or -1, u seconds since the answer.
// So reduced motion just draws the ending, u = 99. It draws only while on screen and stops when its element leaves the page.
const stepScene = (() => {
  const W = 640, H = 264, G = 226, PI = Math.PI, { sin, cos, abs, min, max, hypot, atan2 } = Math;
  const cl = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v) };
  const rnd = i => { const x = sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) };
  // the drawing kit. solid() clears a gap round what it draws, so that ink on ink stays readable
  const kit = c => {
    let ink = '#000', halo = 0; const k = { c, get ink() { return ink }, set ink(v) { ink = v } };
    k.line = (w, ...p) => { c.lineWidth = w + halo; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke() };
    k.curve = (w, a, m, b) => { c.lineWidth = w + halo; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...m, ...b); c.stroke() };
    k.oval = (x, y, rx, ry = rx) => { c.beginPath(); c.ellipse(x, y, max(.1, rx + halo / 2), max(.1, ry + halo / 2), 0, 0, PI * 2); c.fill() };
    k.ring = (w, x, y, rx, ry = rx, a = 0, b = PI * 2) => { c.lineWidth = w + halo; c.beginPath(); c.ellipse(x, y, max(.1, rx), max(.1, ry), 0, a, b); c.stroke() };
    k.poly = (...p) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.fill(); if (halo) { c.lineWidth = halo; c.stroke() } };
    k.box = (x, y, w, h, r = 0) => { const e = halo / 2; c.beginPath(); c.roundRect(x - e, y - e, w + halo, h + halo, r); c.fill() };
    k.cut = f => { if (halo) return; c.save(); c.globalCompositeOperation = 'destination-out'; f(); c.restore() };
    k.solid = f => { c.save(); c.globalCompositeOperation = 'destination-out'; halo = 5; f(); halo = 0; c.restore(); f() };
    k.at = (x, y, r, sx, sy, f) => { c.save(); c.translate(x, y); if (r) c.rotate(r); c.scale(sx, sy); f(); c.restore() };
    k.fade = (o, f) => { if (o <= .01) return; c.save(); c.globalAlpha *= cl(o); f(); c.restore() };
    k.text = (s, x, y, z = 20, w = 800) => { c.font = `${w} ${z}px "Alegreya Sans",Optima,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y) };
    // a label with a pointer, over somebody's head
    k.tag = (s, x, y, t = 0) => { y += sin(t * 4) * 2; c.font = '800 18px "Alegreya Sans",Optima,sans-serif'; const w = c.measureText(s).width + 18; k.solid(() => { k.box(x - w / 2, y - 13, w, 25, 6); k.poly([x - 7, y + 11], [x + 7, y + 11], [x, y + 19]) }); k.cut(() => k.text(s, x, y, 18)) };
    // a person, feet at x, y and 84 high. walk: stride phase. L, R: hands. hair, face, lying (0 to 1), s: size
    k.man = (x, y, o = {}) => {
      const { s = 1, walk, L = [-13, -34], R = [13, -34], hair, face = 'calm', look = 0, bob = 0, lying = 0, lean = 0, skirt, clip } = o, d = o.dir || 1;
      k.at(x, y, 0, s, s, () => { if (lying) { c.translate(0, -8 * lying); c.rotate(-lying * PI / 2) }
        if (clip !== undefined) { c.beginPath(); c.rect(-90, -170, 180, 170 + clip); c.clip() }
        const st = walk === undefined ? 0 : sin(walk) * 11, up = walk === undefined ? 0 : abs(cos(walk)) * 2.5, hy = -30 - up + bob, sy = -56 - up + bob, nx = lean * 9, hx = lean * 13 + look * 1.5, hd = sy - 17;
        const leg = v => k.curve(7.6, [v < 0 ? -2 : 2, hy], [v * .5 + d * (walk === undefined ? 0 : 4), hy / 2], [v, max(-9, -max(0, v * d * (walk === undefined ? 0 : cos(walk))) * .5)]);
        k.solid(() => { leg(-7 + st); leg(7 - st); k.line(14, [0, hy], [nx, sy]); if (skirt) k.poly([nx, sy + 4], [-14, hy + 10], [14, hy + 10]);
          for (const [h, q] of [[L, -1], [R, 1]]) { const a = [nx + q * 4, sy + 2], n = [h[0], h[1] - up + bob], far = hypot(n[0] - a[0], n[1] - a[1]); k.curve(6.4, a, [(a[0] + n[0]) / 2 + q * max(0, 34 - far) * .45, (a[1] + n[1]) / 2 + max(0, 34 - far) * .35], n) } });
        k.solid(() => { k.oval(hx, hd, 11.5);
          if (hair === 'bun') k.oval(hx, hd - 13, 5.5); if (hair === 'cap') { c.beginPath(); c.arc(hx, hd - 3, 12.5, PI, 0); c.fill(); k.line(3, [hx - 12, hd - 4], [hx + d * 18, hd - 4]) }
          if (hair === 'pony') k.line(5, [hx - d * 8, hd - 6], [hx - d * 17, hd - 2], [hx - d * 18, hd + 9]); if (hair === 'tuft') for (const e of [-5, 0, 5]) k.line(3, [hx + e * .7, hd - 8], [hx + e * 1.4, hd - 16]);
          if (hair === 'hat') { k.oval(hx, hd - 12, 9.5, 8); k.line(3.4, [hx - 16, hd - 9], [hx + 16, hd - 9]) } });
        k.cut(() => { const l = look * 3; if (face === 'dead') for (const e of [-4, 4]) { k.line(1.6, [hx + e - 2, hd - 4], [hx + e + 2, hd]); k.line(1.6, [hx + e + 2, hd - 4], [hx + e - 2, hd]) }
          else if (face === 'sleep') for (const e of [-4, 4]) k.line(1.6, [hx + e - 2, hd - 1], [hx + e + 2, hd - 1]); else for (const e of [-4, 4]) k.oval(hx + e + l, hd - 2, face === 'shock' ? 2.5 : 1.8);
          if (face === 'happy') k.ring(1.7, hx + l, hd + 2, 4.6, 4, .2, PI - .2); else if (face === 'sad') k.ring(1.7, hx + l, hd + 8, 4, 3, PI + .3, -.3); else if (face === 'shock') k.oval(hx + l, hd + 5.4, 2.4, 3.4); else k.line(1.7, [hx + l - 2.6, hd + 5], [hx + l + 2.6, hd + 5]) });
      })
    };
    return k;
  };
  const WAVE = t => [18, -84 + sin(t * 11) * 6];
  const floor = (k, a = 0, b = W) => k.line(3, [a, G + 2], [b, G + 2]);
  const heart = (k, x, y, s, r = 0) => k.at(x, y, r, s, s, () => { const c = k.c; const p = new Path2D('M0 9C-15 -2 -10 -13 -4 -11C-1 -10 0 -8 0 -6C1 -9 5 -12 8 -10C13 -5 7 3 0 9Z'); c.fill(p) });

  // ---- the pond
  const water = (k, x, w, t, sinkers = 0) => { const y = G, c = k.c; k.cut(() => k.box(x - w, G - 2, w * 2, 14)); k.ring(4, x, y + 4, w, 17);
    for (const [i, [dx, dy, l]] of [[-.62, 8, 26], [.5, 11, 34], [-.12, 15, 30], [.7, 1, 18], [-.8, -1, 14]].entries()) { const q = sin(t * 1.6 + i) * 4; k.curve(2.6, [x + dx * w - l / 2 + q, y + dy - 4], [x + dx * w + q, y + dy - 9], [x + dx * w + l / 2 + q, y + dy - 4]) } };
  // a child in the water: d from 0, struggling, to 1, gone under
  const inWater = (k, x, t, d = 0, s = .62) => { const y = G + 8, b = sin(t * 5) * 3, f = 26 + b + d * 62; if (d < 1) k.man(x, y + f * s, { s, clip: -f, face: 'shock', hair: 'tuft', L: [-19 + sin(t * 9) * 5, -92 + cos(t * 9) * 5], R: [19 + cos(t * 8) * 5, -92 + sin(t * 8) * 5] });
    if (d < .98) for (const r of [0, .5]) { const q = (t * .7 + r) % 1; k.fade((1 - q) * (1 - d * .5), () => k.ring(2.2, x, y - 1, 12 + q * 24, 3 + q * 5)) }
    if (d > .4) for (let i = 0; i < 4; i++) { const q = (t * .9 + i / 4) % 1; k.fade(sin(q * PI) * ss(.4, .8, d) * .9, () => k.ring(1.8, x + sin(i * 7) * 9, y - 2 - q * 22, 2 + i % 3)) } };
  const saved = (k, x, t, s = .62) => k.man(x, G, { s, hair: 'tuft', face: 'happy', L: [-12, -34], R: WAVE(t) });
  // you wade in, pick the child up and carry them back. Returns nothing; x0: where you stand, X: where the child is
  const rescue = (k, t, u, x0, X, o = {}) => { const go = ss(.1, 1.7, u), back = ss(2.3, 3.9, u), x = mix(x0, X - 26, go - back), deep = 24 * ss(.55, 1, (x - x0) / (X - 26 - x0)), carry = u > 2.1 && u < 4, moving = u > .1 && u < 1.7 || u > 2.3 && u < 3.9;
    if (u < 2.1) inWater(k, X, t);
    if (carry) k.man(x + 21, G + deep - 26, { s: .62, hair: 'tuft', face: 'calm', L: [-14, -52], R: [12, -40] });
    if (u >= 4) saved(k, x0 + 44, t);
    k.man(x, G + deep, { ...o, clip: deep > 3 ? -deep : undefined, walk: moving ? t * 10 : undefined, dir: back > 0 && back < 1 ? -1 : 1, look: 1, lean: moving ? .4 : 0, face: u > 2.1 ? 'happy' : 'shock', L: carry ? [24, -46] : u > 1.5 && u < 2.3 ? [24, -26] : [-13, -34], R: carry ? [28, -40] : u > 1.5 && u < 2.3 ? [30, -30] : [13, -34] });
    if (u > 4) for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i / 4) % 1; k.fade(1 - q, () => k.oval(x + (i % 2 ? 10 : -10) + sin(i * 5) * 3, G - 6 + q * 8, 1.8, 2.6)) } };
  const PANIC = t => ({ L: [-17, -66 + sin(t * 9) * 3], R: [19, -88 + cos(t * 9) * 4], face: 'shock' });
  const S = {};
  S.pond = (k, t, a, u) => { floor(k); water(k, 430, 120, t);
    if (a === 0) return rescue(k, t, u, 150, 430);
    if (a === 1) { inWater(k, 430, t, ss(1.6, 3.4, u)); const x = 150 - 260 * ss(0, 3.6, u); if (x > -40) k.man(x, G, { walk: t * 9, dir: -1, look: -1 }); return }
    inWater(k, 430, t); k.man(150, G, { ...PANIC(t), look: 1 });
    // the new shoes, still shiny
    k.solid(() => { k.line(7, [141, G - 2], [136, G - 2]); k.line(7, [157, G - 2], [165, G - 2]) }); k.fade(.5 + .5 * sin(t * 4), () => { for (const q of [0, PI / 2]) k.line(2, [176 - cos(q) * 6, G - 14 - sin(q) * 6], [176 + cos(q) * 6, G - 14 + sin(q) * 6]) }) };
  S.crowd = (k, t, a, u) => { floor(k); const P = [[262, 'hat'], [318, 'bun'], [544, 'cap'], [586, 'pony'], [626, '']];
    P.forEach(([x, hair], i) => { const turn = sin(t * .9 + i * 2) > .5 ? -1 : 1, d = x > 400 ? -1 : 1; k.man(x, G - 8, { s: .86, hair, look: a === 1 && u > 3 ? 0 : turn * d, skirt: i % 2, L: i === 2 ? [8, -48] : [-10, -44], R: i === 2 ? [-8, -46] : i === 3 ? [-14, -58] : [10, -44] }) }); water(k, 430, 86, t);
    if (a === 0) return rescue(k, t, u, 120, 430); inWater(k, 430, t, a === 1 ? ss(1.6, 3.4, u) : 0);
    if (a === 1) { const x = mix(120, 206, ss(0, 1.2, u)); return k.man(x, G, { walk: u < 1.2 ? t * 9 : undefined, look: 1, L: [-10, -44], R: [10, -44], face: u > 3 ? 'sad' : 'calm' }) }
    k.man(120, G, { ...PANIC(t), look: sin(t * 2) > 0 ? 1 : -1 }) };
  // ---- the car
  const train = (k, x, y, r = 0) => k.at(x, y, r, 1, 1, () => { k.solid(() => { k.box(-150, -62, 150, 54, 7); k.poly([0, -40], [18, -8], [0, -8]); k.box(-34, -84, 14, 24, 2); k.box(-146, -76, 56, 18, 4) }); k.cut(() => { for (const q of [-136, -112]) k.box(q, -62, 16, 18, 2); k.line(3, [-76, -34], [-8, -34]); k.oval(-6, -48, 4) }); for (const q of [-126, -92, -56, -22]) k.solid(() => k.oval(q, -8, 11)); k.cut(() => { for (const q of [-126, -92, -56, -22]) k.oval(q, -8, 3.6) }) });
  const bugatti = (k, x, y, crush, t) => k.at(x, y, 0, 1 - crush * .42, 1 + crush * .1, () => { k.solid(() => { k.c.beginPath(); k.c.moveTo(-62, -12); k.c.bezierCurveTo(-62, -34, -40, -36, -24, -38); k.c.bezierCurveTo(-12, -56, 16, -56, 22, -38); k.c.lineTo(58, -32); k.c.lineTo(62, -12); k.c.closePath(); k.c.fill(); if (crush) k.poly([-20, -30], [-6, -62], [8, -30], [20, -58], [34, -24]) }); k.cut(() => { if (!crush) { k.poly([-16, -39], [-6, -49], [10, -49], [15, -39]); k.curve(2.4, [-50, -22], [-8, -34], [34, -22]) } else { k.line(3, [-40, -30], [-12, -14], [2, -30], [26, -12]) } }); for (const q of [-40, 40]) { k.solid(() => k.oval(q, -8, 13)); k.cut(() => k.ring(2.4, q, -8, 7)) } });
  S.car = (k, t, a, u) => { const Y = 118, side = x => mix(Y, G, ss(230, 400, x)), sw = a === 0 ? 1 : 0;
    const rail = f => { const p = []; for (let x = 200; x <= 660; x += 10) p.push([x, f(x)]); k.line(4, ...p); for (let x = 205; x < 650; x += 18) k.line(3, [x, f(x) + 3], [x, f(x) + 9]) };
    k.line(4, [-10, Y], [660, Y]); for (let x = 5; x < W; x += 18) k.line(3, [x, Y + 3], [x, Y + 9]); rail(side);
    const x = a < 0 ? 58 + sin(t * 30) * .8 : a === 0 ? min(58 + 330 * u * (1 + u * .2), 462) : 58 + 300 * u * (1 + u * .2), y = sw ? side(x - 40) : Y, hit = a === 0 ? ss(0, .12, (x - 420) / 42) : 0, X = 530, T = a === 1 ? cl((x - X + 20) / 30) : 0;
    if (T < 1) k.man(X, Y - 2, { s: .62, hair: 'tuft', ...(a === 0 && u > 1.6 ? { face: 'happy', R: WAVE(t) } : PANIC(t)), look: -1 }); else { const q = u - 1.12; k.at(X + 40 + q * 20, min(Y - 6, Y - 60 - 70 * q + 90 * q * q), min(q * 4, 5), .8, .8, () => { k.solid(() => { k.c.beginPath(); k.c.arc(0, 0, 13, PI, 0); k.c.fill(); k.line(4, [-13, 0], [20, 0]) }) }) }
    if (hit) for (let i = 0; i < 9; i++) { const q = u - 1.05, px = 500 + (rnd(i) * 200 - 70) * q, py = min(G, G - 30 - (90 + rnd(i + 9) * 130) * q + 190 * q * q); if (q > 0) k.at(px, py, q > 1.6 ? i : i + q * 8, 1, 1, () => i % 3 ? k.line(4, [-6, 0], [6, 2]) : k.ring(3.4, 0, 0, 7)) }
    bugatti(k, 548, G - 2, hit, t); if (a !== 1 && !hit) k.fade(.5 + .5 * sin(t * 3), () => { for (const q of [0, PI / 2]) k.line(2.4, [596 - cos(q) * 8, G - 56 - sin(q) * 8], [596 + cos(q) * 8, G - 56 + sin(q) * 8]) });
    if (x < 850) train(k, x + 18, y, sw && x > 270 && x < 450 ? .32 * sin((x - 270) / 180 * PI) : 0);
    if (a < 0) for (let i = 0; i < 3; i++) k.fade(.5 + .5 * sin(t * 9 + i), () => k.line(3, [2 + i * 4, 60 + i * 20], [-24, 60 + i * 20]));
    const l = mix(-.5, .5, a === 0 ? ss(0, .25, u) : 0), lx = 192 + sin(l) * 40, ly = G - 6 - cos(l) * 40; k.solid(() => { k.line(5.4, [192, G - 4], [lx, ly]); k.oval(lx, ly, 6); k.line(6, [176, G], [208, G]) });
    if (a === 1 && u > 2.4) k.man(mix(150, 462, ss(2.4, 4, u)), G, { hair: 'hat', walk: u < 4 ? t * 9 : undefined, look: 1, face: 'sad', R: u > 4 ? [22 + sin(t * 6) * 5, -40] : undefined }); else k.man(150, G, { hair: 'hat', face: hit ? 'sad' : 'shock', look: 1, L: hit ? [-9, -72] : [-13, -34], R: a === 0 ? (hit ? [9, -72] : [lx - 150, ly - G]) : [22, -50 + sin(t * 8) * 4] }) };
  // ---- far away, over the curve of the world
  const world = (k, t) => { const c = k.c, f = x => G - 4 + (x - 320) ** 2 * .00016 - 14; c.lineWidth = 3.4; c.beginPath(); for (let x = -5; x <= 645; x += 10) c.lineTo(x, f(x)); c.stroke(); for (const [x, h] of [[262, 26], [288, 40], [318, 30], [346, 36]]) k.solid(() => k.poly([x - h * .7, f(x) + 1], [x, f(x) - h], [x + h * .7, f(x) + 1])); k.cut(() => { for (const [x, h] of [[288, 40], [346, 36]]) k.poly([x - 7, f(x) - h + 10], [x, f(x) - h + 1], [x + 7, f(x) - h + 10], [x, f(x) - h + 14]) }) };
  const farPond = (k, t) => { k.cut(() => k.box(469, G - 16, 134, 40)); water(k, 536, 66, t) };
  S.far = (k, t, a, u) => { world(k, t); farPond(k, t); const q = ss(.5, 2.3, u), up = ss(2.8, 3.8, u);
    if (a === 0 && u > 2.3) { const y = -44 * sin(up * PI) , x = mix(536, 616, up); if (up < 1) { k.man(x, G + 14 + y - 10 * up, { s: .56, hair: 'tuft', face: 'happy', L: [-14, -88], R: [14, -88], clip: up ? undefined : -24 }); k.solid(() => k.ring(7, x, G - 4 + y - 6 * up, 20, 8)) } else saved(k, 616, t, .56) } else inWater(k, 536, t, a === 1 ? ss(2, 3.8, u) : 0, .56);
    if (a === 0 && u > .4 && u < 2.4) { const x = mix(120, 536, q), y = G - 60 - sin(q * PI) * 128 + 46 * q; k.solid(() => k.ring(7, x, y, 15, 15)); for (let i = 0; i < 4; i++) { const z = i * PI / 2 + t * 4; k.cut(() => k.line(5, [x + cos(z) * 10, y + sin(z) * 10], [x + cos(z) * 20, y + sin(z) * 20])) } for (let i = 1; i < 4; i++) k.fade(.7 - i * .2, () => k.line(3, [x - 18 - i * 11, y + i * 4], [x - 23 - i * 11, y + i * 5])) }
    if (a === 1) k.man(84, G + 2, { look: -1, L: [-10, -46], R: [-14, -58], face: 'calm' }); else k.man(84, G + 2, { look: 1, face: a === 0 && u > 3.8 ? 'happy' : 'sad', L: [-13, -34], R: a === 0 && u < .8 ? [22, -70] : [12, -52] });
    // the money, or the new shoes
    if (a < 0) { k.solid(() => k.box(88, G - 60, 26, 15, 2)); k.cut(() => k.oval(101, G - 52.5, 4)) } if (a === 1 && u > .6) { k.solid(() => { k.box(118, G - 20, 40, 22, 3); k.box(114, G - 26, 48, 8, 2) }); k.fade(.5 + .5 * sin(t * 4), () => { for (const z of [0, PI / 2]) k.line(2, [174 - cos(z) * 7, G - 32 - sin(z) * 7], [174 + cos(z) * 7, G - 32 + sin(z) * 7]) }) } };
  S.arm = (k, t, a, u) => { world(k, t); farPond(k, t); const out = a === 0 ? ss(.1, 1.7, u) : .12 + .03 * sin(t * 2), lift = a === 0 ? ss(2, 3, u) : 0, home = a === 0 ? ss(3.5, 5, u) : 0;
    const top = [310, 26], from = [92, G - 54], X = mix(536, 612, ss(2.3, 3, u)), Y = G - 26 - 50 * sin(lift * PI), to = [X, Y], n = out * (1 - home), pt = q => { const e = 1 - q; return [e * e * from[0] + 2 * e * q * top[0] + q * q * to[0], e * e * from[1] + 2 * e * q * (top[1] - 60) + q * q * to[1]] };
    if (a === 0 && u > 1.7) lift < 1 ? k.man(X, Y + 60, { s: .56, hair: 'tuft', face: 'happy', L: [-10, -92], R: [10, -92], clip: lift ? undefined : -60 }) : saved(k, 612, t, .56); else inWater(k, 536, t, a === 1 ? ss(1.6, 3.4, u) : 0, .56);
    const p = []; for (let i = 0; i <= 40; i++) p.push(pt(n * i / 40)); k.solid(() => k.line(8, ...p));
    const [hx, hy] = p[40], [gx, gy] = p[38], r = atan2(hy - gy, hx - gx); if (n > .03) k.solid(() => { k.oval(hx, hy, 7); for (const e of [-.7, 0, .7]) k.line(4, [hx, hy], [hx + cos(r + e) * 15, hy + sin(r + e) * 15]) });
    // rolled-up sleeve, and the other arm in coils beside you
    k.man(84, G + 2, { look: 1, face: a === 0 && lift >= 1 ? 'happy' : a === 1 ? 'sad' : 'shock', L: [-22, -20], R: home >= 1 ? [16, -40] : [9, -56] }); for (let i = 0; i < 4; i++) k.solid(() => k.ring(5.5, 40, G - 6 - i * 8, 22 - i * 2, 7)) };
  // ---- a pond every day
  S.daily = (k, t, a, u) => { floor(k); const T = a < 0 ? 0 : u, sp = 1.7, stopAt = 4.95, roll = a === 1 ? min(T / sp, stopAt) : T / sp, day = Math.floor(roll + .5) + 1, x0 = 250, span = 330;
    for (let i = Math.floor(roll) - 1; i <= roll + 2; i++) { if (i < 0) continue; const X = x0 + 150 + (i - roll) * span, done = a >= 0 && i < roll - .35; water(k, X, 74, t + i); if (done) { if (X > -40) saved(k, X - 4 + 90, t + i, .56) } else inWater(k, X, t + i, a === 1 && T > stopAt * sp ? ss(1.5, 4, T - stopAt * sp) * (i < stopAt + 1 ? 1 : 0) : 0, .56) }
    const sat = a === 1 && roll >= stopAt, near = abs(((roll + .5) % 1) - .85) < .2;
    if (sat) { k.solid(() => { k.line(6, [x0 - 40, G - 28], [x0 + 26, G - 28]); k.line(5, [x0 - 34, G - 28], [x0 - 34, G]); k.line(5, [x0 + 20, G - 28], [x0 + 20, G]) }); k.man(x0 - 8, G - 2, { face: 'calm', look: -1, L: [-13, -36], R: [17, -62] }); k.solid(() => { k.poly([x0 + 4, G - 66], [x0 + 16, G - 66], [x0 + 10, G - 48]); k.oval(x0 + 10, G - 72, 8) }) }
    else k.man(x0, G + (a >= 0 && near ? 8 : 0), { walk: a >= 0 ? t * 12 : undefined, lean: a >= 0 ? .6 : 0, look: 1, face: a >= 0 ? (day > 6 ? 'dead' : 'shock') : 'calm', L: a >= 0 ? [-16, -46] : undefined, R: a >= 0 ? (near ? [30, -24] : [20, -50]) : undefined });
    k.solid(() => k.box(24, 20, 118, 62, 8)); k.cut(() => { k.box(30, 40, 106, 36, 4) }); for (const q of [52, 114]) k.solid(() => k.line(5, [q, 12], [q, 28])); k.c.fillStyle = k.ink; k.text('Day ' + (a === 0 ? Math.floor(1 + roll + roll ** 3 * .6).toLocaleString('en') : day), 83, 59, day > 99 || a === 0 && roll > 5 ? 22 : 26) };

  // ---- the teletransporter
  const booth = (k, x, f, lamp) => { k.solid(() => { const c = k.c; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 42, G); c.lineTo(x - 42, G - 92); c.arc(x, G - 92, 42, PI, 0); c.lineTo(x + 42, G); c.stroke() }); f?.(); k.solid(() => { k.box(x - 52, G - 2, 104, 10, 3); k.oval(x, G - 140, lamp ? 7 : 5) }); if (lamp) for (const z of [-2.5, -1.57, -.64]) k.line(3, [x + cos(z) * 13, G - 140 + sin(z) * 13], [x + cos(z) * 21, G - 140 + sin(z) * 21]) };
  const mars = (k, t, a = 400) => { k.line(3, [a, G + 8], [W, G + 8]); for (const [x, w] of [[a + 30, 14], [W - 26, 18], [a + 168, 8]]) k.ring(2.6, x, G + 17, w, 4); k.ring(2.6, W - 34, 34, 13); k.cut(() => 0); k.curve(2.2, [W - 45, 30], [W - 34, 36], [W - 24, 28]); k.oval(a + 26, 26, 4); for (let i = 0; i < 6; i++) k.oval(a - 90 + rnd(i) * 230, 12 + rnd(i + 5) * 40, 1.6) };
  const NAMES = (k) => { k.text('Earth', 150, 252, 17, 700); k.text('Mars', 494, 252, 17, 700) };
  const ground = (k, t) => { k.line(3, [0, G + 8], [262, G + 8]); mars(k, t) };
  // a person as a cloud of dots. q: 0 whole in the first booth, 1 whole in the second
  const DOT = Array.from({ length: 90 }, (_, i) => { const p = i / 90; return p < .22 ? [(rnd(i) - .5) * 20, -73 + (rnd(i + 200) - .5) * 20] : p < .6 ? [(rnd(i) - .5) * 14, -58 + rnd(i + 200) * 30] : [((i % 2) ? 1 : -1) * (3 + rnd(i) * 5), -28 + rnd(i + 200) * 28] });
  const beam = (k, q, x0, x1) => DOT.forEach(([x, y], i) => { const d = rnd(i + 50) * .4, m = ss(d, d + .6, q); k.oval(mix(x0, x1, m) + x, G + y - sin(m * PI) * (60 + rnd(i) * 70), 2.7) });
  const scan = (k, x, u) => { const y = G - 110 + 104 * (.5 - .5 * cos(u * 7)); k.line(4, [x - 36, y], [x + 36, y]) };
  const ash = (k, x, t) => { k.solid(() => { k.c.beginPath(); k.c.ellipse(x, G - 2, 27, 15, 0, PI, 0); k.c.fill() }); for (let i = 0; i < 2; i++) { const q = (t * .35 + i / 2) % 1; k.fade(sin(q * PI) * .7, () => k.curve(2.4, [x - 5 + i * 11, G - 20 - q * 34], [x + 5 + i * 11, G - 27 - q * 34], [x - 4 + i * 11, G - 36 - q * 34])) } };
  const ghost = (k, x, y, t, s = 1, sad) => k.at(x + sin(t * 1.7) * 5, y, 0, s, s, () => { k.solid(() => { const c = k.c; c.beginPath(); c.moveTo(-17, 26); c.lineTo(-17, -8); c.arc(0, -8, 17, PI, 0); c.lineTo(17, 26); for (let i = 1; i <= 6; i++) c.lineTo(17 - i * 5.67, 26 - (i % 2 ? 7 : 0) + sin(t * 5 + i) * 1.5); c.closePath(); c.fill(); if (0) c.stroke() }); k.cut(() => { k.oval(-6, -9, 2.6, 3.4); k.oval(6, -9, 2.6, 3.4); k.oval(0, 1, 3, 4) }) });
  const E = 150, M = 494;
  S.tele = (k, t, a, u) => { ground(k, t); NAMES(k); const sc = u < 1, q = ss(1, 2.7, u), out = ss(3, 3.8, u);
    booth(k, E, () => { if (a < 0) k.man(E, G, { R: [30, -60 + sin(t * 3) * 2], look: 1, face: 'calm' }); else if (sc) { k.man(E, G, { R: [30, -60], face: 'shock' }); scan(k, E, u) } }, a >= 0 && u < 2.7); booth(k, M, () => { if (a >= 0 && q >= 1 && out <= 0) k.man(M, G, {}) }, a >= 0 && u > 1.6);
    if (a < 0) { k.solid(() => k.oval(E + 42, G - 60, 8)); k.fade(.5 + .5 * sin(t * 5), () => k.ring(2.4, E + 42, G - 60, 14)) }
    if (a >= 0 && u >= 1 && q < 1) beam(k, q, E, M);
    if (a >= 0 && out > 0) k.man(M + 72 * out, G + 4, { walk: out < 1 ? t * 9 : undefined, look: -1, face: 'happy', R: out >= 1 ? WAVE(t) : undefined });
    if (a === 0 && out >= 1) k.tag('You', M + 72, G - 118, t);
    if (a === 1 && u > 2) { ash(k, E, t); k.fade(ss(2.4, 3.2, u), () => ghost(k, E, max(84, 170 - (u - 2.4) * 30), t)) } if (a === 1 && out >= 1) k.tag('Copy', M + 66, G - 118, t) };
  S.newscan = (k, t, a, u) => { ground(k, t); NAMES(k); const loop = t % 5, on = a < 0 && loop < 1.2; booth(k, E, () => { k.man(E, G, { face: 'calm', look: a < 0 ? sin(t * 2) : 1, L: [-12, -40], R: a >= 0 ? WAVE(t) : [9, -72] }); if (on) scan(k, E, loop) }, on); booth(k, M, () => k.man(M, G, { look: -1, face: 'happy', R: a >= 0 ? WAVE(t + .2) : [13, -34], L: [-13, -34] }), false);
    k.man(250, G + 4, { hair: 'cap', dir: -1, look: -1, L: [-18, -50], R: [4, -46], s: .95 }); k.solid(() => k.box(226, G - 58, 16, 20, 2)); if (a < 0) k.tag('It’s working', 262, G - 124, t);
    if (a === 0 || a === 2) k.tag('You', E - 74, G - 74, t); if (a === 1 || a === 2) k.tag('You', M + 76, G - 74, t + 1); if (a === 0) k.tag('Copy', M + 76, G - 74, t + 1); if (a === 1) k.tag('Copy?', E - 84, G - 74, t) };
  S.heart = (k, t, a, u) => { floor(k); const die = a >= 0 ? ss(3, 4.6, u) : 0, beat = 1 + .16 * max(0, sin(t * (a >= 0 ? mix(5, 1.4, die) : 5) + sin(t * 1.7) * 2));
    // the screen, with Mars on it
    k.solid(() => { k.box(330, 22, 270, 166, 12); k.line(9, [465, 188], [465, G]); k.line(8, [420, G], [510, G]) }); k.cut(() => k.box(341, 33, 248, 144, 6)); k.c.save(); k.c.beginPath(); k.c.rect(341, 33, 248, 144); k.c.clip();
    k.line(3, [341, 164], [589, 164]); k.ring(2.4, 566, 54, 9); k.ring(2.4, 372, 170, 14, 4); const w = a === 0 ? ss(2.6, 3.8, u) : 0; k.man(420 + 20 * w, 162, { s: 1.12, face: 'happy', look: a === 0 && w ? 1 : -1, L: a === 0 && w ? [-13, -34] : [-16, -52 + sin(t * 4) * 5], R: w ? [22, -46] : [15, -50 + cos(t * 4) * 5] }); if (w) { k.man(492 + 100 * (1 - w), 162, { s: 1.05, hair: 'pony', skirt: 1, look: -1, dir: -1, face: 'happy', L: [-20, -46], walk: w < 1 ? t * 9 : undefined }); if (w >= 1) k.fade(.9, () => heart(k, 459, 62 + sin(t * 3) * 3, 1)) } k.c.restore();
    if (a === 1) { if (die < 1) k.man(286, G, { look: 1, face: u > 1.6 ? 'sad' : 'shock', L: [20, -62 + sin(t * 16) * 7], R: [34, -58 - sin(t * 16) * 7] }); else k.man(300, G, { lying: 1, face: 'dead', L: [-13, -40], R: [15, -40] }) } else if (a === 0 && die > 0) k.man(200, G, { lying: ss(0, .6, die), face: die > .6 ? 'sleep' : 'happy', L: [-8, -44], R: [8, -44] }); else k.man(170, G, { look: 1, face: a === 0 ? 'happy' : 'shock', L: [-12, -40], R: [7, -48] });
    if (die < 1) { const x = a === 1 ? 236 : 104, y = 128; k.at(x, y, 0, beat, beat, () => heart(k, 0, 0, 2.6)); k.cut(() => k.line(3.4, [x - 3, y - 22], [x + 4, y - 8], [x - 5, y + 2], [x + 2, y + 16])) } else if (a === 1) k.fade(ss(4.6, 5.4, u), () => ghost(k, 262, 120, t)) };
  S.tidy = (k, t, a, u) => { floor(k); const x = 150, run = a === 1 ? ss(.2, 2.8, u) : 0, q = ss(1.6, 2.8, u); booth(k, x, () => { if (a === 0) { if (u < 1.6) { k.man(mix(250, x, ss(0, .9, u)), G, { walk: u < .9 ? t * 9 : undefined, dir: -1, face: 'sad' }); if (u > .9) scan(k, x, u - .9) } else { DOT.forEach(([dx, dy], i) => k.fade(1 - q, () => k.oval(x + dx + (rnd(i) - .5) * 40 * q, G + dy * (1 - q) - 3, 2.7))); if (q > .5) ash(k, x, t) } } }, a === 0 && u > .9 && u < 2.8);
    // the attendant, with a finger on the button, and somebody waiting on the screen
    const ax = 440; k.solid(() => { k.box(ax + 38, G - 52, 64, 52, 5); k.oval(ax + 62, G - 55, 12, 7) }); k.man(ax, G, { hair: 'cap', look: -1, dir: -1, face: a === 0 && u > 2.8 ? 'happy' : a === 1 ? 'shock' : 'sad', L: a < 0 ? [-26, -48 + sin(t * 3) * 4] : [-14, -44], R: a === 0 && u > 1.2 ? [52, -60] : [40, -72 + sin(t * 5) * 3] });
    k.solid(() => k.box(544, 60, 84, 78, 7)); k.cut(() => k.box(551, 67, 70, 64, 3)); k.c.save(); k.c.beginPath(); k.c.rect(551, 67, 70, 64); k.c.clip(); k.man(586, 160, { s: .95, face: a === 1 ? 'shock' : 'happy', R: WAVE(t) }); k.c.restore();
    if (a < 0) { k.man(272, G, { ...PANIC(t), look: 1 }); k.tag('So sorry', ax, G - 116, t) } if (a === 1) { const X = mix(272, -60, run); if (X > -50) k.man(X, G, { walk: t * 15, dir: -1, look: -1, lean: -.8, face: 'shock', L: [-22, -56], R: [18, -50] }) } };
  S.spectrum = (k, t, a, u) => { floor(k); const v = a < 0 ? .5 - .5 * cos(t * .8) : a === 1 ? 1 : a === 0 ? .55 : .5 - .5 * cos(t * .8), n = 7, pc = [0, 1, 20, 50, 80, 99, 100];
    for (let i = 0; i < n; i++) { const x = 50 + i * 90, p = pc[i] / 100, on = a < 0 ? abs(i / (n - 1) - v) < .09 : false; k.man(x, G, { s: .98, bob: on ? -4 : 0, face: a === 0 && i > 3 ? 'dead' : a === 1 ? 'happy' : 'calm', R: a === 1 ? WAVE(t + i * .2) : undefined });
      // the new cells: dotted
      k.cut(() => { k.c.beginPath(); k.c.rect(x - 30, G - 100 * p, 60, 100 * p); k.c.clip(); for (let y = -96; y < 0; y += 6) for (let q = -24; q < 26; q += 6) k.oval(x + q + (y / 6 % 2 ? 3 : 0), G + y, 1.55) }); k.c.fillStyle = k.ink; k.text(pc[i] + '%', x, 248, 17, 700) }
    if (a === 0) { const x = 365 + sin(t * 1.3) * 24 * (1 - ss(1, 4, u) * .6); k.solid(() => k.line(5, [x, 60], [x, G])); k.tag('Here?', x, 40, t) } if (a === 1) k.tag('Me', 320, 50, t); if (a === 2) k.tag('Does it matter?', 320, 50, t) };
  const halfBrain = (k, x, y, side, s = 1) => k.at(x, y, 0, side * s, s, () => { k.solid(() => { const c = k.c; c.beginPath(); c.moveTo(1, -15); c.bezierCurveTo(12, -20, 24, -12, 22, -2); c.bezierCurveTo(26, 8, 14, 15, 1, 12); c.closePath(); c.fill() }); k.cut(() => { k.curve(2, [5, -9], [13, -12], [16, -5]); k.curve(2, [5, 0], [12, -4], [19, 2]); k.curve(2, [5, 7], [10, 4], [14, 8]) }) });
  const bed = (k, x, f) => { k.solid(() => { k.line(7, [x - 62, G - 26], [x + 62, G - 26]); k.line(6, [x - 56, G - 26], [x - 56, G]); k.line(6, [x + 56, G - 26], [x + 56, G]); k.line(6, [x - 62, G - 54], [x - 62, G - 20]) }); f?.() };
  const patient = (k, x, face, hair) => k.at(x - 46, G - 34, 0, 1, 1, () => k.at(0, 0, 0, 1, 1, () => { k.solid(() => { k.oval(0, -6, 11.5); k.line(15, [18, -1], [52, 0]); k.line(8, [52, 0], [92, 1]) }); k.cut(() => { for (const e of [-3, 4]) face === 'dead' ? (k.line(1.6, [e - 2, -11], [e + 2, -7]), k.line(1.6, [e + 2, -11], [e - 2, -7])) : k.line(1.6, [e - 2, -9], [e + 2, -9]) }) }));
  S.half = (k, t, a, u) => { floor(k); const A = 150, B = 474, m = a < 0 ? 0 : ss(.2, 1.9, u), wake = a >= 0 ? ss(2.2, 2.8, u) : 0; bed(k, A, () => patient(k, A, 'dead')); bed(k, B, () => { if (wake < 1) patient(k, B, 'sleep') });
    const bx = A - 46, X = mix(bx, B - 46, m), Y = 142 - sin(m * PI) * 70 + (m < 1 ? sin(t * 2) * 3 : 0); if (m < 1) halfBrain(k, X, Y, 1, 1.35); if (a < 0 || u < .6) k.fade(a < 0 ? 1 : 1 - u / .6, () => { k.c.setLineDash([4, 5]); halfOutline(k, bx - 3, 142 + sin(t * 2) * 3); k.c.setLineDash([]) });
    if (a < 0) { k.fade(.4 + .4 * sin(t * 3), () => { k.line(4, [236, 120], [386, 120]); k.line(4, [372, 108], [388, 120], [372, 132]) }) }
    if (wake >= 1) k.man(B + 6, G - 26, { face: a === 0 ? 'happy' : 'calm', R: WAVE(t) }); if (a === 0 && wake >= 1) k.tag('You', B + 6, G - 140, t); if (a === 1 && u > 2) { k.fade(ss(2, 3, u), () => ghost(k, A - 40, max(76, 160 - (u - 2) * 30), t)); if (wake >= 1) k.tag('Someone else', B + 6, G - 140, t) } };
  const halfOutline = (k, x, y) => k.at(x, y, 0, -1.35, 1.35, () => { const c = k.c; c.lineWidth = 2; c.beginPath(); c.moveTo(1, -15); c.bezierCurveTo(12, -20, 24, -12, 22, -2); c.bezierCurveTo(26, 8, 14, 15, 1, 12); c.closePath(); c.stroke() });
  S.divide = (k, t, a, u) => { floor(k); const A = 106, C = 320, B = 534, m = a < 0 ? 0 : ss(.2, 1.9, u), wake = a >= 0 && u > 2.6; bed(k, C, () => patient(k, C, 'dead')); for (const X of [A, B]) bed(k, X, () => { if (!wake) patient(k, X, 'sleep') });
    if (m < 1) for (const [s, X] of [[-1, A - 46], [1, B - 46]]) halfBrain(k, mix(C - 40, X, m) + s * (2 + (a < 0 ? 3 + 3 * sin(t * 2.4) : 4)), 132 - sin(m * PI) * 62, s, 1.35);
    if (a < 0) k.fade(.4 + .4 * sin(t * 3), () => { for (const s of [-1, 1]) { k.line(4, [C - 40 + s * 52, 120], [C - 40 + s * 100, 120]); k.line(4, [C - 40 + s * 88, 110], [C - 40 + s * 102, 120], [C - 40 + s * 88, 130]) } });
    if (wake) { const flip = sin(t * 2.2) > 0; for (const [X, d] of [[A, 1], [B, -1]]) k.man(X, G - 26, { look: d, face: a === 0 ? 'happy' : 'shock', L: d < 0 ? [-24, -56] : [-13, -34], R: d > 0 ? [24, -56] : [13, -34] }); if (a === 0) { k.tag('You', A, G - 140, t); k.tag('You', B, G - 140, t + 1) } if (a === 1) k.tag('You?', flip ? A : B, G - 140, t); if (a === 2) k.fade(ss(2.6, 3.6, u), () => ghost(k, C, max(88, 150 - (u - 2.6) * 24), t)) } };

  // how much empty sky to leave out
  const TOP = { pond: 84, crowd: 84, car: 22, far: 26, arm: 14, spectrum: 18 };
  return name => { const f = S[name], top = TOP[name] || 0, H1 = H - top; if (!f) return null;
    const el = document.createElement('canvas'), c = el.getContext('2d'), k = kit(c), still = matchMedia('(prefers-reduced-motion:reduce)'); el.className = 'tscene'; el.style.cssText = `display:block;width:100%;aspect-ratio:${W}/${H1}`; el.setAttribute('role', 'img'); el.setAttribute('aria-hidden', 'true');
    let a = -1, t = 0, u = 0, raf = 0, last = 0, seen = false;
    const draw = () => { const w = el.clientWidth; if (!w) return; const d = min(3, devicePixelRatio || 1), pw = Math.round(w * d), ph = Math.round(pw * H1 / W); if (el.width !== pw || el.height !== ph) { el.width = pw; el.height = ph } k.ink = getComputedStyle(el).color; c.setTransform(pw / W, 0, 0, pw / W, 0, -top * pw / W); c.clearRect(0, 0, W, H); c.fillStyle = c.strokeStyle = k.ink; c.lineCap = c.lineJoin = 'round'; f(k, t, a, a < 0 ? 0 : u) };
    const tick = n => { raf = 0; if (!el.isConnected) return io.disconnect(); if (!seen) return; const dt = min(.05, (n - last) / 1000); last = n; t += dt; u += dt; draw(); raf = requestAnimationFrame(tick) };
    const go = () => { if (still.matches) { t = 1; draw(); return } if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(tick) } };
    const io = new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (seen) { draw(); go() } }); io.observe(el);
    return { el, answer(i, now) { a = i; u = now || still.matches ? 99 : 0; draw(); go() }, reset() { a = -1; u = 0; draw(); go() }, stop() { cancelAnimationFrame(raf); io.disconnect() }, at(T, A, U) { t = T; a = A; u = U; seen = false; draw() } } };
})();
