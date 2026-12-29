# python3 front.py in.html out.html (after loop.py): a rounded front on the trolley with the driver seen through it,
# and whoever faints now goes down flat on their face. Every edit must match once.
import sys
s=open(sys.argv[1],encoding='utf8').read()
def once(a,b):
    global s
    n=s.count(a);assert n==1,(n,a[:90]);s=s.replace(a,b)
# one box: the side, the roof and the front share their edges, and the front end is only gently rounded
once("const BODY = 'M34 84C36 64 58 52 92 52H498C532 52 552 64 556 84V92H548V232C548 242 542 248 532 248H58","const BODY = 'M34 84C36 64 58 52 92 52H498C532 52 550 64 555 90C561 120 562 140 562 160C562 196 557 226 548 240C544 246 540 248 532 248H58")
once("'M478 104H524V172H478ZM66 196H524V204H66Z'","'M478 104H524C532 120 536 146 536 172H478ZM66 196H524V204H66Z'")
once("oval(500, 140, 14); c.fillRect(484, 156, 32, 18); c.fillRect(484, 124, 36, 7);","if (o.cz <= .1) { oval(500, 140, 14); c.fillRect(484, 156, 32, 18); c.fillRect(484, 124, 36, 7) }")
# the top faces and the front are worked out together, in the trolley's own frame, so they tip with it when it breaks down
a=s.index("      // its top faces, going back from the near side");b=s.index("      c.save(); c.translate(o.ax + sin(S.t * 61)",a)
s=s[:a]+'''      // how far back the far side is, and which way is forwards
      const off = [46 * o.cz, -46 * o.cx * FLAT], fwd = 16, P2 = (lx, ly) => [o.ux * (lx - 146), o.uy * (lx - 146) + K * (ly - 297)];
      const add = (p, k = 0, n = 0) => [p[0] + off[0] * k + o.ux * n, p[1] + off[1] * k + o.uy * n];
      const frame = f => { c.save(); c.translate(o.ax + sin(S.t * 61) * sh * .5, o.ay + sin(S.t * 47) * sh); c.rotate(T.tilt || 0); f(); c.restore() };
      const nose = () => { const a = P2(548, 64), b = P2(548, 244); c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...add(a, .5, fwd * .7), ...add(a, 1)); c.bezierCurveTo(...add(a, 1, fwd * 1.3), ...add(b, 1, fwd * 1.3), ...add(b, 1)); c.quadraticCurveTo(...add(b, .5, fwd * .7), ...b); c.bezierCurveTo(...add(b, 0, fwd * 1.2), ...add(a, 0, fwd * 1.2), ...a); c.closePath() };
      // its top, going back from the near side
      frame(() => { const face = (a, b) => { c.beginPath(); for (const q of [a, b, add(b, 1), add(a, 1)]) c.lineTo(...q); c.closePath() };
        if (o.cz > .1) { c.globalCompositeOperation = 'destination-out'; c.lineWidth = HALO; c.fillStyle = c.strokeStyle = '#000'; nose(); c.stroke(); c.globalCompositeOperation = 'source-over' }
        solid(() => { for (const [x0, x1, y] of [[44, 548, 64], [106, 482, 34]]) { face(P2(x0, y), P2(x1, y)); c.fill(); if (halo) { c.lineWidth = HALO; c.stroke() } } });
        cut(() => { line(1.6, add(P2(106, 34), .5), add(P2(482, 34), .5)) }) });
'''+s[b:]
a=s.index("      // its front, which comes into view");b=s.index("      // passengers, who've noticed",a)
s=s[:a]+'''      // its front, which comes into view as it turns towards you
      if (o.cz <= .1) { c.fill(p.nose); oval(556, 212, 13) }
'''+s[b:]
once("      // it strains at the brakes, or it's off",'''      // the front face: one edge is the side's own end, one is the end of the roof
      if (o.cz > .1) frame(() => { const at3 = (u, h) => add(P2(548, h), u, fwd * .8 * (.45 + 2.2 * u * (1 - u)));
        c.fillStyle = c.strokeStyle = ink; nose(); c.fill();
        // only a fine seam where the front turns into the side
        cut(() => { c.lineWidth = 1.2; c.beginPath(); c.moveTo(...P2(548, 70)); c.bezierCurveTo(...add(P2(548, 90), 0, fwd), ...add(P2(548, 220), 0, fwd), ...P2(548, 240)); c.stroke() });
        // the windscreen, and the driver behind it
        const glass = () => { c.beginPath(); c.moveTo(...at3(.2, 94)); c.quadraticCurveTo(...at3(.56, 84), ...at3(.9, 94)); c.lineTo(...at3(.9, 184)); c.quadraticCurveTo(...at3(.56, 192), ...at3(.2, 184)); c.closePath() };
        cut(() => { glass(); c.fill(); const [x, y] = at3(.56, 220); c.beginPath(); c.arc(x, y, 3, 0, PI * 2); c.fill() });
        c.save(); glass(); c.clip(); c.fillStyle = c.strokeStyle = ink;
        const [hx, hy] = at3(.54, 128), r = max(3.5, 8 * o.cz + 1.6); oval(hx, hy, r); line(2.4, [hx - r, hy - r * .8], [hx + r * 1.4, hy - r * .8]);
        c.beginPath(); c.moveTo(...at3(.2, 196)); c.quadraticCurveTo(hx - r * 1.6, hy + r, hx, hy + r + 1); c.quadraticCurveTo(hx + r * 1.6, hy + r, ...at3(.95, 196)); c.closePath(); c.fill(); c.restore() });
      // it strains at the brakes, or it's off''')
# in the loop it breaks down for good, whichever way it went: on the large man, or once it has run into the five
once("if (q > .5 && T.x < W + 160) T.v","if (q > .5 && T.x < W + 160 && !T.wreck) T.v")
once("      T.x += T.v * dt; T.turn","      if (loop && !S.branch && S.hit && !T.wreck && nose() > 468) { T.v = 0; T.spin = 0; T.wreck = t; S.jolt = 12 }\n      T.x += T.v * dt; T.turn")
# fainting: forwards, arms trailing behind, so it reads as going down on their face
once("case 'faint': { const g = clamp((t - a.since - .5) / .45); rot = -d * g * g * PI / 2; L = [[-13, -66 + g * 6], [-9 - g * 13, -78 + g * 2]]; Rr = [[13, -66 + g * 6], [9 + g * 13, -78 + g * 2]]; m = 1.1; eye = g < .5 ? 1 : 2; break }",
     "case 'faint': { const g = clamp((t - a.since - .5) / .45); rot = d * g * g * PI / 2; hd = [d * 5 * g, -73 + 2 * g]; L = [[-d * (8 + 9 * g), -48], [-d * (9 + 17 * g), -31 + g * 3]]; Rr = [[-d * (3 + 9 * g), -46], [-d * (4 + 18 * g), -28 + g * 3]]; kl = [-6 + d * 3 * g, -16]; kr = [6 + d * 3 * g, -16]; m = 1.1; eye = g < .5 ? 1 : 2; break }")
open(sys.argv[2],'w',encoding='utf8').write(s);print('ok')
