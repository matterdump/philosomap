# python3 room.py in.html out.html : adds the Chinese room as a step-by-step thought experiment in the "room" picture's sheet
# (asked for on 29 Dec 2026): the room, five of the replies Searle answers in his 1980 paper, three of Dennett's
# "knob" turns, and an explainer of intuition pumps. Files: room-words.js (the words), room-scenes.js (the drawings).
# Its people have no faces (face: 'none'). The survey question for the picture is asked in the second step. Every edit must match once.
import sys,os
D=os.path.dirname(os.path.abspath(__file__));rd=lambda n:open(os.path.join(D,n),encoding='utf8').read()
s=open(sys.argv[1],encoding='utf8').read()
def once(a,b):
    global s
    n=s.count(a);assert n==1,(n,a[:80]);s=s.replace(a,b)
assert '\nroom: { steps:' not in s, 'already added'
once("k.cut(() => { const l = look * 3; if (face === 'dead')","k.cut(() => { if (face === 'none') return; const l = look * 3; if (face === 'dead')")
once("  // how much empty sky to leave out\n",rd('room-scenes.js')+"  // how much empty sky to leave out\n")
once("\nbeauty: { icon:","\n"+rd('room-words.js')+"beauty: { icon:")
open(sys.argv[2],'w',encoding='utf8').write(s);print('ok')
