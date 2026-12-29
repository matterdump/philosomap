# python3 patch.py in.html out.html : the trolley sheet becomes one step-by-step sequence,
# in place of the two survey questions and the "Other versions" chips. Every edit must match once.
import sys,os
D=os.path.dirname(os.path.abspath(__file__))
s=open(sys.argv[1],encoding='utf8').read()
def once(a,b):
    global s
    n=s.count(a);assert n==1,(n,a[:90]);s=s.replace(a,b)
# 1. drop the chips of other versions (the scenes they used stay)
a=s.index('// the other classic versions of the trolley problem, each with its own scene and buttons\n')
b=s.index('// the scene for a question on the map, by its number in the survey list')
s=s[:a]+'''// a trolley scene for the sequence: answer 2 (not sure) plays like holding back, so the trolley carries on
const trScene=k=>{const p=k==='transplant'?transplantScene():trolleyScene(k),ans=p.answer.bind(p);return{el:p.el,stop:()=>p.stop(),answer(i,now){ans(i===2?1:i,now);if(i===2)p.el.setAttribute('aria-label',k==='transplant'?'You don’t decide. The five die waiting for organs.':'You don’t decide. The trolley carries straight on and runs over the five.')}}};
'''+s[b:]
assert s.count("if(k==='trolley')c.append(variants());")==2
s=s.replace("if(k==='trolley')c.append(variants());","")
# 2. the words
once('const STEPS = {\n','const STEPS = {\n'+open(os.path.join(D,'words.js'),encoding='utf8').read())
# 3. the runner: trolley scenes, and no jumping past a question that isn't answered
once("scene = s.sc && stepScene(s.sc);","scene = s.sc && (s.sc.startsWith('tr:') ? trScene(s.sc.slice(3)) : stepScene(s.sc));")
once("d.setAttribute('aria-label', i < N ?","d.disabled = !!Q.lock && [...Array(i).keys()].some(j => T[j] === undefined); d.setAttribute('aria-label', i < N ?")
once('#con .steps button:focus-visible{','#con .steps .dot:disabled{opacity:.35;cursor:default}#con .steps button:focus-visible{')
# 4. the sheet's opening line spoke of a lever, which only arrives with the second question
once(' It’s on its way: pull the lever, or answer below.',' It’s on its way, and you’re driving.')
# 5. the pointer to Absurd Trolley Problems waits for the end of the sequence
assert s.count('if(PLAY[k])c.append(play(k))')==2
s=s.replace('if(PLAY[k])c.append(play(k))',"if(PLAY[k]&&k!=='trolley')c.append(play(k))")
open(sys.argv[2],'w',encoding='utf8').write(s);print('ok')
