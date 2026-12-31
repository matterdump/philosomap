// The moving scenes of the step-by-step thought experiments, in the style of the map's pictures (tools/icons/README.md):
// a thick plum outline, filled with a few soft flat colours. The colours and the outline are in SKIT.
//   const s = stepScene('pond'); parent.append(s.el); s.answer(i, instant); s.reset(); s.stop();
// Every scene is a function of time alone, (k, t, a, u): t seconds since it began, a the answer or -1, u seconds since the answer.
// So reduced motion just draws the ending, u = 99. It draws only while on screen and stops when its element leaves the page.
const stepScene = (() => {
  const W = 640, H = 264, G = 226, PI = Math.PI, { sin, cos, abs, min, max, hypot, atan2 } = Math, OL = SKIT.OL, FONT = SKIT.FONT;
  const cl = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v) };
  const rnd = i => { const x = sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) };
  // the drawing kit. solid(f, colour) draws f twice: once wider in ink, for the outline, and once in its colour. Without a colour it's plain ink.
  // on(colour, f) draws f in a colour with no outline. Everything else is ink. A colour is one of the letters above, or any CSS colour
  const kit = c0 => {
    let halo = 0, z = 1, deep = 0, moved = 0; const k = { c: c0 }, pen = q => { k.c.fillStyle = k.c.strokeStyle = k.pal[q] || q };
    k.pal = SKIT.P; k.pen = pen;
    k.line = (w, ...p) => { const c = k.c; c.lineWidth = w + halo; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke() };
    k.curve = (w, a, m, b) => { const c = k.c; c.lineWidth = w + halo; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...m, ...b); c.stroke() };
    k.oval = (x, y, rx, ry = rx, r = 0) => { const c = k.c; c.beginPath(); c.ellipse(x, y, max(.1, rx + halo / 2), max(.1, ry + halo / 2), r, 0, PI * 2); c.fill() };
    k.ring = (w, x, y, rx, ry = rx, a = 0, b = PI * 2) => { const c = k.c; c.lineWidth = w + halo; c.beginPath(); c.ellipse(x, y, max(.1, rx), max(.1, ry), 0, a, b); c.stroke() };
    // any shape: f draws the path
    k.shape = f => { const c = k.c; c.beginPath(); f(c); c.closePath(); c.fill(); if (halo) { c.lineWidth = halo; c.stroke() } };
    k.poly = (...p) => k.shape(c => p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)));
    k.half = (x, y, rx, ry = rx) => k.shape(c => c.ellipse(x, y, rx, ry, 0, PI, 0)); // the top half of an oval
    k.box = (x, y, w, h, r = 0) => { const c = k.c, e = halo / 2; c.beginPath(); c.roundRect(x - e, y - e, w + halo, h + halo, r + (r ? e : 1)); c.fill() };
    k.solid = (f, col, ol = OL) => { if (!col) { pen('k'); return f() } const was = halo; halo = 2 * ol / z ** .5; pen('k'); f(); halo = was; pen(col); f(); pen('k') };
    k.on = (col, f) => { pen(col); f(); pen('k') };
    k.at = (x, y, r, sx, sy, f) => { const c = k.c, was = z; c.save(); c.translate(x, y); if (r) c.rotate(r); c.scale(sx, sy); z *= abs(sx) || 1; moved++; f(); moved--; z = was; c.restore() };
    k.inside = (x, w, e) => moved ? x : cl(x, w / 2 + e, W - w / 2 - e); // where to put something w wide, so that it isn't cut off
    // see-through as a whole, so that outlines don't show through what they go round. soft: the same for a single line or dot, and lighter
    k.fade = (o, f) => { o = cl(o); if (o <= .01) return; if (o >= .99) return f(); const c = k.c, q = c.canvas; let L = SKIT.spare[deep]; if (!L) L = SKIT.spare[deep] = document.createElement('canvas').getContext('2d');
      if (L.canvas.width !== q.width || L.canvas.height !== q.height) { L.canvas.width = q.width; L.canvas.height = q.height } L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, q.width, q.height); L.setTransform(c.getTransform()); L.lineCap = L.lineJoin = 'round'; L.fillStyle = c.fillStyle; L.strokeStyle = c.strokeStyle;
      deep++; k.c = L; f(); k.c = c; deep--; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha *= o; c.drawImage(L.canvas, 0, 0); c.restore(); pen('k') };
    k.soft = (o, f) => { if (o <= .01) return; const c = k.c, was = c.globalAlpha; c.globalAlpha = was * cl(o); f(); c.globalAlpha = was };
    k.shade = f => k.soft(.13, f); // the one soft shade there is
    k.dash = (d, off, f) => { const c = k.c; c.setLineDash(d); c.lineDashOffset = off; f(); c.setLineDash([]) };
    k.clip = (f, g) => { const c = k.c; c.save(); c.beginPath(); f(c); c.clip(); g(); c.restore() };
    k.font = (n, w = 800) => { k.c.font = `${w} ${n}px ${FONT}` };
    k.wide = (s, n, w = 800) => { k.font(n, w); return k.c.measureText(s).width };
    k.text = (s, x, y, n = 20, w = 800) => { const c = k.c; k.font(n, w); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y) };
    // a label with a pointer, over somebody's head. It keeps inside the picture, and the pointer stays where it was
    k.tag = (s, x, y, t = 0, col = 'w') => { const n = 21, w = k.wide(s, n) + 22, X = k.inside(x, w, 7), px = cl(x, X - w / 2 + 16, X + w / 2 - 16); y += sin(t * 4) * 2 - 3; k.solid(() => { k.box(X - w / 2, y - 15, w, 29, 9); k.poly([px - 7, y + 12], [px + 7, y + 12], [px, y + 20]) }, col); k.text(s, X, y, n) };
    // a person, feet at x, y and 84 high: a round gold head, a coloured body, dark arms and legs. col: the body. walk: stride phase. L, R: hands. hair, face, lying (0 to 1), s: size
    k.man = (x, y, o = {}) => {
      const { s = 1, walk, L = [-13, -34], R = [13, -34], hair, face = 'calm', look = 0, bob = 0, lying = 0, lean = 0, skirt, clip, col = 'r', cap = 's', skin = 'y' } = o, d = o.dir || 1;
      if (clip === undefined && !lying && !o.air) k.shade(() => k.oval(x, y + 1.5, 19 * s, 3.6 * s));
      k.at(x, y, 0, s, s, () => { const c = k.c; if (lying) { c.translate(0, -8 * lying); c.rotate(-lying * PI / 2) }
        if (clip !== undefined) { c.beginPath(); c.rect(-90, -170, 180, 170 + clip); c.clip() }
        const st = walk === undefined ? 0 : sin(walk) * 11, up = walk === undefined ? 0 : abs(cos(walk)) * 2.5, hy = -30 - up + bob, sy = -55 - up + bob, nx = lean * 9, hx = lean * 13 + look * 1.5, hd = sy - 18;
        const leg = v => k.curve(7.4, [v < 0 ? -3 : 3, hy], [v * .5 + d * (walk === undefined ? 0 : 4), hy / 2], [v, max(-9, -max(0, v * d * (walk === undefined ? 0 : cos(walk))) * .5) - 2]);
        pen('k'); leg(-7 + st); leg(7 - st);
        k.solid(() => { k.line(11.5, [0, hy], [nx, sy + 1]); if (skirt) k.poly([nx, sy + 6], [-13, hy + 11], [13, hy + 11]) }, col);
        for (const [h, q] of [[L, -1], [R, 1]]) { const a = [nx + q * 5, sy + 1], n = [h[0], h[1] - up + bob], far = hypot(n[0] - a[0], n[1] - a[1]); k.curve(6.4, a, [(a[0] + n[0]) / 2 + q * max(0, 34 - far) * .45, (a[1] + n[1]) / 2 + max(0, 34 - far) * .35], n) }
        const top = (q, h = -1) => k.on(q, () => k.shape(c => { c.arc(hx, hd, 11.4, PI + .12, -.12); c.quadraticCurveTo(hx, hd - 7 + h, hx - 11, hd - 1.4) }));
        if (hair === 'bun') k.solid(() => k.oval(hx, hd - 14, 5), 'b'); if (hair === 'pony') k.solid(() => k.line(5, [hx - d * 9, hd - 6], [hx - d * 17, hd - 2], [hx - d * 18, hd + 9]), 'o');
        if (hair === 'tuft') for (const e of [-5, 0, 5]) k.line(3.2, [hx + e * .7, hd - 8], [hx + e * 1.4, hd - 17]);
        k.solid(() => k.oval(hx, hd, 11), skin);
        if (hair === 'bun') { top('b'); k.curve(2, [hx - 11, hd - 2], [hx, hd - 9], [hx + 11, hd - 2]) } if (hair === 'pony') { top('o'); k.curve(2, [hx - 11, hd - 2], [hx, hd - 9], [hx + 11, hd - 2]) }
        if (hair === 'cap') { k.solid(() => k.shape(c => c.arc(hx, hd - 3, 11.6, PI, 0)), cap); k.line(4.2, [hx - 12, hd - 3.5], [hx + d * 19, hd - 3.5]) }
        if (hair === 'hat') { k.solid(() => k.shape(c => c.ellipse(hx, hd - 8, 9.5, 11, 0, PI, 0)), 'v'); k.line(4.2, [hx - 17, hd - 7.5], [hx + 17, hd - 7.5]) }
        if (face !== 'none') { const l = look * 3; if (face === 'dead') for (const e of [-4, 4]) { k.line(1.9, [hx + e - 2, hd - 4], [hx + e + 2, hd]); k.line(1.9, [hx + e + 2, hd - 4], [hx + e - 2, hd]) }
          else if (face === 'sleep') for (const e of [-4.4, 4.4]) k.line(1.9, [hx + e - 2, hd - 1], [hx + e + 2, hd - 1]); else for (const e of [-4, 4]) k.oval(hx + e + l, hd - 1.6, face === 'shock' ? 2.4 : 1.9);
          if (face === 'happy') k.ring(1.9, hx + l, hd + 2, 4.6, 4, .2, PI - .2); else if (face === 'sad') k.ring(1.9, hx + l, hd + 8, 4, 3, PI + .3, -.3); else if (face === 'shock') k.oval(hx + l, hd + 5.4, 2.4, 3.2); else k.line(1.9, [hx + l - 2.6, hd + 5], [hx + l + 2.6, hd + 5]) }
      })
    };
    return k;
  };
  const WAVE = t => [18, -84 + sin(t * 11) * 6];
  // the ground: a pale band with a line along the top
  const land = (k, y = G + 2, a = 0, b = W) => { k.soft(.5, () => k.on('w', () => k.box(a, y, b - a, H - y + 9))); k.line(3.6, [a, y], [b, y]) };
  const floor = (k, a = 0, b = W) => land(k, G + 2, a, b);
  const HEART = 'M0 9C-15 -2 -10 -13 -4 -11C-1 -10 0 -8 0 -6C1 -9 5 -12 8 -10C13 -5 7 3 0 9Z';
  const heart = (k, x, y, s, col = 'r', r = 0) => k.at(x, y, r, s, s, () => { const p = new Path2D(HEART), c = k.c, z = s ** .5; k.pen('k'); c.lineWidth = 2 * OL / z; c.stroke(p); k.pen(col); c.fill(p); k.pen('k') });
  const words = (k, s, x, y, n = 19, w = 800) => { k.pen('k'); k.text(s, x, y, n, w) };
  const under = (k, s, x, n = 19) => words(k, s, x, 247, n);
  const glint = (k, x, y, t, r = 7, q = 3) => k.soft(.5 + .5 * sin(t * q), () => { for (const z of [0, PI / 2]) k.line(2.6, [x - cos(z) * r, y - sin(z) * r], [x + cos(z) * r, y + sin(z) * r]) });
  // a label in a box, with no pointer; an arrow drawn as far as p (0 to 1); a thought
  const card = (k, s, x, y, n = 19, col = 'w') => { const w = k.wide(s, n) + 18, X = k.inside(x, w, 6); k.solid(() => k.box(X - w / 2, y - n * .72, w, n * 1.4, 6), col); k.text(s, X, y, n) };
  const arrow = (k, x1, y1, x2, y2, p = 1, w = 5, col = 'y') => { if (p <= .01) return; const x = mix(x1, x2, p), y = mix(y1, y2, p), r = atan2(y - y1, x - x1); k.solid(() => { k.line(w, [x1, y1], [x - cos(r) * 12, y - sin(r) * 12]); k.poly([x, y], [x - cos(r - .55) * 17, y - sin(r - .55) * 17], [x - cos(r + .55) * 17, y - sin(r + .55) * 17]) }, col) };
  const think = (k, x, y, t, f, d = 1) => { k.solid(() => { k.oval(x, y, 47, 28); k.oval(x - 38 * d, y + 35, 6.5); k.oval(x - 52 * d, y + 50, 4) }, 'w'); f?.() };
  const PANIC = t => ({ L: [-17, -66 + sin(t * 9) * 3], R: [19, -88 + cos(t * 9) * 4], face: 'shock' });
  const S = {};
