"""Open every stream and look for trouble.   python3 check.py [page]      (a minute or two)

Says what touches, what crosses a line, who is on the map but missing from their opened stream, and any error on the page.
Then it picks someone, opens a school, picks a guest from another stream, closes the stream again, and checks that the map is back as it was.
"touch" and "missing" need fixing. "crosses" is usually the corner of a label grazing a line: look before worrying.
"""
import asyncio,sys
from page import browser
from schools import STREAMS,LABELS,guests
INK="""away=>{const map=document.querySelector('#map'),O=map.getBoundingClientRect(),K=O.width/2840,c=document.createElement('canvas').getContext('2d'),R=[],out=[];
 for(const g of document.querySelectorAll('#sub .q,#sub .blab'))for(const t of g.querySelectorAll('text')){const f=parseFloat(getComputedStyle(t).fontSize),b=t.getBoundingClientRect(),m=t.getScreenCTM(),z=m.a/K*f;c.font=getComputedStyle(t).fontWeight+' 100px "Alegreya Sans"';const M=c.measureText(t.textContent),base=(m.b*t.getAttribute('x')+m.d*t.getAttribute('y')+m.f-O.top)/K,cx=(b.left+b.width/2-O.left)/K,w=(M.actualBoundingBoxRight+M.actualBoundingBoxLeft)*z/100,p=g.matches('.blab')?2.6:0;R.push([t.textContent,cx-w/2-p,base-M.actualBoundingBoxAscent*z/100-p,cx+w/2+p,base+M.actualBoundingBoxDescent*z/100+p,g.dataset.b])}
 for(const g of document.querySelectorAll('#sub .qi')){const b=g.getBoundingClientRect();R.push(['picture '+g.dataset.pic,(b.left-O.left)/K+2,(b.top-O.top)/K+2,(b.right-O.left)/K-2,(b.bottom-O.top)/K-2,g.dataset.b])}
 // a guest's patch counts as a whole, not only the name on it
 for(const g of document.querySelectorAll('#sub .q.from')){for(let i=R.length;i--;)if([...g.querySelectorAll('text')].some(t=>t.textContent===R[i][0])&&R[i][5]===g.dataset.b)R.splice(i,1);const b=g.querySelector('rect').getBoundingClientRect();R.push(['guest '+g.dataset.who,(b.left-O.left)/K,(b.top-O.top)/K,(b.right-O.left)/K,(b.bottom-O.top)/K,g.dataset.b])}
 R.forEach((a,i)=>R.slice(0,i).forEach(d=>{const x=Math.min(a[3],d[3])-Math.max(a[1],d[1]),y=Math.min(a[4],d[4])-Math.max(a[2],d[2]);if(x>.5&&y>.5)out.push('touch: '+a[0]+' and '+d[0])}));
 const pt=map.createSVGPoint();for(const a of R){const P=document.querySelector(`#sub .band[data-b="${a[5]}"]`);for(const[x,y]of[[a[1],a[2]],[a[3],a[2]],[a[1],a[4]],[a[3],a[4]]]){pt.x=x;pt.y=y;if(!P.isPointInFill(pt)&&y>1){out.push('crosses: '+a[0]);break}}}
 const id=document.querySelector('#sub').dataset.of,here=new Set([...document.querySelectorAll('#sub .q')].map(g=>g.dataset.who));for(const g of map.querySelectorAll(`.p[data-s="${id}"]:not(.l9)`))if(!here.has(g.dataset.n))out.push('missing: '+g.dataset.n);
 for(const n of away)if(!document.querySelector(`#sub .q.from[data-who="${n}"]`))out.push('missing guest: '+n);
 return [R.length,out]}"""
CLICK="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1,clientX:r.x+r.width/2,clientY:r.y+r.height/2}))}"
STATE="()=>[!!document.querySelector('#sub'),document.querySelectorAll('.tucked,.moved').length,document.querySelector('#lk').parentNode.id,(document.querySelector('#map').getBoundingClientRect().width/2840).toFixed(3),document.querySelector('#map').getAttribute('class')||'']"
async def main():
    f=sys.argv[1] if len(sys.argv)>1 else None;errors=[];bad=0
    async with browser() as page:
        for w,h in((1440,900),(390,844)):
            for k,S in STREAMS.items():
                g=await page(w,h,f=f,errors=errors);name=LABELS[k]
                before=await g.evaluate(STATE);await g.evaluate(CLICK,f'#map .name[data-l="{name}"] text');await g.wait_for_timeout(1700)
                if w>700:
                    n,out=await g.evaluate(INK,[n for G in guests(k) for n in G]);print(f'{name}: {n} names and pictures',*(out or ['all clear']),sep='\n   ');bad+=sum(not o.startswith('crosses') for o in out)
                who=next(b[2][0] for b in S[len(S)//2:] if b[2]);await g.evaluate(CLICK,f'#sub .q[data-who="{who}"] text');await g.wait_for_timeout(900)
                assert await g.evaluate("()=>document.querySelectorAll('#sub .q.on').length")==1,(k,who)
                await g.evaluate(CLICK,'#sub .blab text');await g.wait_for_timeout(900);assert await g.evaluate("()=>document.querySelectorAll('#sub .band.lit').length")==1,k
                away=[n for G in guests(k) for n in G]
                if away: await g.evaluate(CLICK,f'#sub .q.from[data-who="{away[0]}"] text');await g.wait_for_timeout(900);assert await g.evaluate("()=>/^At home in/.test(document.querySelector('#con').textContent)"),(k,away[0])
                await g.evaluate("()=>document.querySelector('#whole').click()");await g.wait_for_timeout(1200);after=await g.evaluate(STATE)
                if after!=before: bad+=1;print('   not back as it was:',before,after)
                await g.context.close()
    print('errors on the page:',errors or 'none');sys.exit(1 if bad or errors else 0)
asyncio.run(main())
