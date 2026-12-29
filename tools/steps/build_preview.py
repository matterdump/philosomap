# python3 build_preview.py live.html preview.html : a page with only the sheet, for trying the steps out
import sys,json,re,os
D=os.path.dirname(os.path.abspath(__file__));rd=lambda n:open(os.path.join(D,n),encoding='utf8').read()
s=open(sys.argv[1],encoding='utf8').read()
i=s.index('const[SV,ASK]=[')+len('const[SV,ASK]=');SV=json.loads(s[i:s.index('];\n',i)+1])[0]
sv={k:SV[k] for k in(37,38,56,66)}
st={k:re.search(r'"%s": (\["(?:[^"\\]|\\.)*", ?"(?:[^"\\]|\\.)*"\])'%k,s) for k in('pond','teleport','violinist','newcomb')}
Q={k:json.loads(m.group(1)) for k,m in st.items()}
Q['newcomb'][1]=Q['newcomb'][1].split(' Click the')[0]
Q['beauty']=['Sleeping Beauty','A new picture, a bed and a coin. She’s woken once if the coin lands heads, and twice if it’s tails. When she wakes, what should she think?']
Q['future']=['The arrow in the wood','A new picture, to go with MacAskill. If you shoot into a wood without looking, it’s no excuse that you couldn’t see who was there. What if they’re not born yet?']
Q['euthyphro']=['Talking with God','Optional. To go with Plato. Is something good because God commands it, or does God command it because it’s good?']
a=s.index('#con .poll{');css=s[a:s.index('#con .play{',a)]
css='#info #con button{display:inline;border:0;border-radius:2px;padding:0;text-align:left;font-weight:500;background:none;color:inherit;font:inherit;cursor:pointer}'+css+rd('steps.css')
page='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Step-by-step thought experiments</title>
<meta name="claude:search" content="A preview of step-by-step thought experiments for a philosophy map. You pick a case, such as the drowning child or the teletransporter, answer each variation, and watch what happens in small white silhouette animations on a dark page.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;0,800;1,500&display=swap">
<style>:root{color-scheme:dark}*{box-sizing:border-box;min-width:0}body{margin:0;background:#242932;color:#f3f1eb;font:17px/1.5 "Alegreya Sans",Optima,Candara,sans-serif}p{margin:0}a{color:inherit}
main{max-width:430px;margin:0 auto;padding:16px 16px 60px}nav p{font-size:14px;opacity:.8;margin:2px 0 5px}nav div{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:9px}nav button{min-height:44px;padding:0 13px;border:1px solid color-mix(in srgb,currentColor 38%,transparent);border-radius:7px;background:none;color:inherit;font:inherit;font-size:15.5px;font-weight:700;cursor:pointer}nav button[aria-pressed=true]{background:#f3f1eb;color:#17191f}#say{line-height:1.42;margin-top:16px}#say b{font-weight:800}
'''+css+'''</style></head><body><main><nav><p>With pictures</p><div id="n1"></div><p>Words only so far</p><div id="n2"></div></nav><div id="info"><p id="say"></p><div id="con"></div></div></main><script>
const SV='''+json.dumps(sv,ensure_ascii=False)+''',Q='''+json.dumps(Q,ensure_ascii=False)+''';
'''+rd('words.js')+rd('scenes.js')+rd('steps.js')+'''
{const $=i=>document.getElementById(i),B={};const open=k=>{for(const j in B)B[j].setAttribute('aria-pressed',j===k);const b=document.createElement('b');b.textContent=Q[k][0];$('say').replaceChildren(b,(/[?!]$/.test(Q[k][0])?' ':'. ')+Q[k][1]);$('con').replaceChildren(stepsFor(k))};
for(const k in Q){const b=B[k]=document.createElement('button');b.type='button';b.textContent=Q[k][0].replace(/^The (.)/,(m,c)=>c.toUpperCase());b.onclick=()=>open(k);$(k==='pond'||k==='teleport'?'n1':'n2').append(b)}open('pond')}
</script></body></html>'''
open(sys.argv[2],'w',encoding='utf8').write(page)
