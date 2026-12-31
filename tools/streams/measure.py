"""Measure every name, picture and stream outline that layout.py needs.   python3 measure.py

Run it after anyone in one of the opened streams has moved, been swapped or been renamed, or a new guest comes from any other stream. Writes measured.json.
"""
import asyncio,json,os
from page import browser,HERE
from schools import STREAMS,PICS,guests
JS="""([ids,labels,away,pics])=>{const m=document.getElementById('map');m.classList.add('all');for(const g of m.querySelectorAll('.sch'))g.style.display='inline';const out={p:[],ic:[],out:{},lab:{}},n=v=>+v.toFixed(2);
 for(const g of m.querySelectorAll('.p'))if((ids.includes(g.dataset.s)||away.includes(g.dataset.n))&&!g.classList.contains('l9')){const t=[...g.querySelectorAll('text')],c=getComputedStyle(t[0]);out.p.push({n:g.dataset.n,s:g.dataset.s,k:g.getAttribute('class').replace(/[^k0-9 pl]/g,'').trim(),f:parseFloat(c.fontSize),t:t.map(e=>({x:+e.getAttribute('x'),y:+e.getAttribute('y'),w:e.getBBox().width}))})}
 for(const g of[...m.querySelectorAll('.ic'),...m.querySelectorAll('.dv.way')])if((ids.includes(g.dataset.s)||pics.includes(g.dataset.t))&&!g.classList.contains('l9')){const r=g.firstElementChild,[x,y,w,h]=['x','y','width','height'].map(a=>+r.getAttribute(a)),q=g.transform.baseVal.consolidate()?.matrix,b=g.getBBox(),f=q?([x,y,w,h])=>[x*q.a+q.e,y*q.d+q.f,w*q.a,h*q.d].map(v=>+v.toFixed(1)):v=>v;out.ic.push({t:g.dataset.t,s:g.dataset.s,k:g.matches('.sch')?'sch':g.classList.contains('k0')?'ic k0':'ic',b:f([x,y,w,h]),bb:q?f([x,y,w,h]):[b.x,b.y,b.width,b.height]})}
 for(const s of m.querySelectorAll('.s:not(.lt)'))if(ids.includes(s.dataset.i)){const e=[],p=m.createSVGPoint();for(let y=4;y<=4396;y+=16){let a=null,b=null;p.y=y;for(let x=0;x<=2840;x+=4){p.x=x;if(s.isPointInFill(p)){a??=x;b=x}}e.push([y,a,b])}out.out[s.dataset.i]=e}
 const c=document.createElement('canvas').getContext('2d');c.font='800 100px "Alegreya Sans"';for(const l of labels)out.lab[l]=c.measureText(l).width/100;return out}"""
async def main():
    async with browser() as page:
        g=await page();r=await g.evaluate(JS,[list(STREAMS),sorted({b[0] for S in STREAMS.values() for b in S}),[n for k in STREAMS for g in guests(k) for n in g],[q[0] for S in PICS.values() for q in S]])
    json.dump(r,open(HERE+'/measured.json','w'),ensure_ascii=False,separators=(',',':'));print(len(r['p']),'names,',len(r['ic']),'pictures,',len(r['out']),'streams')
asyncio.run(main())
