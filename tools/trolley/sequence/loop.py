# python3 loop.py in.html out.html : Thomson's loop drawn as a full circle. The side track comes back to the main line
# behind the five; a very large man on it stops the trolley, which breaks there.
import sys
s=open(sys.argv[1],encoding='utf8').read()
def once(a,b):
    global s
    n=s.count(a);assert n==1,(n,a[:90]);s=s.replace(a,b)
# the five stand further back, to leave room for the track to come round behind them
once("const FIVE = push ? [398, 453, 508, 563, 618] : [378, 432, 486, 540, 594];","const FIVE = push ? [398, 453, 508, 563, 618] : loop ? [302, 347, 392, 437, 482] : [378, 432, 486, 540, 594];")
once("S.one = push ? { x: 281,","S.one = loop ? { x: 508, y: LOW, ph: 2, dir: -1, pose: 'wave', fat: 1, hair: 'bowler', s: .92, look: [0, UP] } : push ? { x: 281,")
# he is hit where he stands, and the trolley smokes down there
once("if (a.fat) { a.x += 6; a.y = UP }","if (a.fat && push) { a.x += 6; a.y = UP }")
once("y: UP - R(30, 70), t: 0, r: R(3, 6)","y: (loop ? LOW : UP) - R(30, 70), t: 0, r: R(3, 6)")
# the track
once("const rail = (g, y, a) => { const p = []; for (let x = a; x <= W + 12;","const rail = (g, y, a) => { const p = []; for (let x = a; x <= (loop && y === sideY ? 540 : W + 12);")
once("for (const p of ROAD[1]) if (p.x > 250 && p.x < W + 9 &&","for (const p of ROAD[1]) if (p.x > 250 && p.x < (loop ? 540 : W + 9) &&")
a=s.index("      // the loop: the side track bends back round towards the five\n");b=s.index("      // the points: a blade",a)
s=s[:a]+'''      // the loop: the side track runs on, turns right round and joins the main line again behind the five
      if (loop) { const mid = (UP + LOW) / 2, ry = (LOW - UP) / 2, rx = 82;
        const round = (q, g) => { const tx = rx * cos(q), ty = -ry / FLAT * sin(q), n = hypot(tx, ty); return [540 + rx * sin(q) - ty / n * g, mid + ry * cos(q) + tx / n * g * FLAT] };
        for (const g of [-GA, GA]) { const p = []; for (let i = 0; i <= 40; i++) p.push(round(i / 40 * PI, g)); line(3.2, ...p) }
        for (let i = 1; i < 14; i++) line(3.4, round(i / 14 * PI, -GA * 1.5), round(i / 14 * PI, GA * 1.55)) }
'''+s[b:]
a=s.index("      loop: ['A trolley idles in front of a fork.");b=s.index('\n',a)
s=s[:a]+"      loop: ['A trolley idles in front of a fork. Five people panic on the track ahead. The side track loops all the way round and joins the track again behind them, and a very large man stands on the loop. You stand at the lever.', 'You pull the lever. The trolley hits the large man, who bursts. The trolley breaks and stops there on the loop, short of the five.', 'You leave the lever. The trolley runs over all five. The large man on the loop looks on in horror.'],"+s[b:]
open(sys.argv[2],'w',encoding='utf8').write(s);print('ok')
