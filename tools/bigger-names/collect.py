import asyncio,sys,json
import sys,os,asyncio;sys.path.insert(0,'../streams');from page import _fonts as fonts,async_playwright
h=open('before.html',encoding='utf8').read(); a='const go=p=>{if(!on.has(p))'; assert h.count(a)==1
open('_hook.html','w').write(h.replace(a,'globalThis.__get=get;'+a))
JS=r"""async()=>{await document.fonts.ready;document.head.append(Object.assign(document.createElement('style'),{textContent:'*{transition:none!important;animation:none!important}'}));const m=document.getElementById('map');m.classList.add('all');await new Promise(r=>setTimeout(r,500));
const inv=()=>m.getScreenCTM().inverse();const out={p:[],name:[],ic:[],st:{},fields:{}};
const cv=document.createElement('canvas').getContext('2d');
const tb=t=>{const I=inv().multiply(t.getScreenCTM()),n=t.querySelectorAll('tspan'),L=n.length?[...n]:[t];return L.map(s=>{const c=getComputedStyle(s);cv.font=`${c.fontWeight} 200px "Alegreya Sans"`;const M=cv.measureText(s.textContent),f=parseFloat(c.fontSize)/200;const a=s.getExtentOfChar(0),z=s.getExtentOfChar(s.getNumberOfChars()-1),base=a.y+M.fontBoundingBoxAscent*f;const p=new DOMPoint(a.x-0*M.actualBoundingBoxLeft*f,base-M.actualBoundingBoxAscent*f).matrixTransform(I),q=new DOMPoint(z.x+z.width,base+M.actualBoundingBoxDescent*f).matrixTransform(I);return[p.x,p.y,q.x,q.y]})};
for(const g of m.querySelectorAll('.p')){if(g.matches('.l9,.lt'))continue;const T=[...g.querySelectorAll('text')];out.p.push({n:g.dataset.n,s:g.dataset.s,k:+g.getAttribute('class').match(/k(\d)/)[1],fs:parseFloat(getComputedStyle(T[0]).fontSize),pts:T.map(t=>[+t.getAttribute('x'),+t.getAttribute('y')]),tx:T.map(t=>t.textContent),r:T.flatMap(tb)})}
for(const g of m.querySelectorAll('.name')){const T=[...g.querySelectorAll('text')];out.name.push({n:g.dataset.l,s:g.dataset.s,fs:parseFloat(getComputedStyle(T[0]).fontSize),k0:g.matches('.k0'),pts:T.map(t=>[+t.getAttribute('x'),+t.getAttribute('y')]),r:T.flatMap(tb)})}
const leafs=(g,N)=>{const I=inv(),o=[];const op=e=>{let v=1;for(;e&&e!==m;e=e.parentNode){const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return 0;v*=+s.opacity}return v};
 g.querySelectorAll('path,circle,ellipse,rect,line,polygon,polyline,text').forEach(e=>{if(e.closest('defs,clipPath,mask,symbol'))return;if(e.matches('rect,path')&&e.getAttribute('fill')==='transparent')return;if(op(e)<.12)return;const s=getComputedStyle(e),M=I.multiply(e.getScreenCTM()),sc=Math.hypot(M.a,M.b);
  const f=s.fill!=='none'&&s.fill!=='rgba(0, 0, 0, 0)',k=s.stroke!=='none'&&s.stroke!=='rgba(0, 0, 0, 0)';if(!f&&!k)return;const w=k?parseFloat(s.strokeWidth)*sc/2:0;const clip=e.closest('[clip-path]');let cb=null;if(clip){const c=document.querySelector(clip.getAttribute('clip-path').slice(4,-1));if(c){const q=c.firstElementChild,z=I.multiply(clip.getScreenCTM()),bb=q.getBBox();const P=(x,y)=>new DOMPoint(x,y).matrixTransform(z);const u=[P(bb.x,bb.y),P(bb.x+bb.width,bb.y+bb.height)];cb=[Math.min(u[0].x,u[1].x),Math.min(u[0].y,u[1].y),Math.max(u[0].x,u[1].x),Math.max(u[0].y,u[1].y)]}}
  const add=(x,y)=>{const q=new DOMPoint(x,y).matrixTransform(M);if(cb&&(q.x<cb[0]||q.x>cb[2]||q.y<cb[1]||q.y>cb[3]))return;o.push([q.x,q.y,w])};
  if(e.matches('text')){const b=e.getBBox();for(let i=0;i<=8;i++)for(let j=0;j<=4;j++)add(b.x+b.width*i/8,b.y+b.height*(.16+.7*j/4));return}
  let L=0;try{L=e.getTotalLength()}catch{}if(!L)return;const n=Math.min(N,Math.ceil(L*sc/1.6)+2);for(let i=0;i<=n;i++){const q=e.getPointAtLength(L*i/n);add(q.x,q.y)}});return o};
const bands=P=>{const B={};for(const[x,y,w]of P){for(const yy of[y-w,y,y+w]){const k=Math.floor(yy/4);const b=B[k]??=[x-w,x+w];b[0]=Math.min(b[0],x-w);b[1]=Math.max(b[1],x+w)}}const K=Object.keys(B).map(Number).sort((a,b)=>a-b);const o=[];for(let k=K[0];k<=K.at(-1);k++){const b=B[k]??o.at(-1)?.slice(0,2);if(b)o.push([b[0],b[1],k*4])}return o};
for(const g of m.querySelectorAll('.ic,.dv.way')){if(g.matches('.l9,.lt'))continue;const r0=leafs(g,200),k=__get(g);let mv=[];if(k){k.t=0;k.end=null;try{k.fresh?.();k.show();const N=k.T?Math.min(40,Math.ceil(k.T*9)):36;for(let i=0;i<=N;i++){const t=k.T?k.T*i/N*.999:i*.27;k.t=t;k.E=1;k.draw(k.T?t/k.T:0,t,1,k);mv.push(...leafs(g,50))}}catch(e){console.log(g.dataset.t,e.message)}k.rest()}
 out.ic.push({n:g.dataset.t,s:g.dataset.s,k0:g.matches('.k0'),way:g.matches('.way'),kids:[...g.children].map(e=>e.tagName+(e.hasAttribute('transform')?'*':'')).join(),rest:bands(r0),all:bands(r0.concat(mv))})}
const grid=(f,W=2840,H=4400,q=10)=>{const o=[];for(let y=0;y<H;y+=q){let s='';for(let x=0;x<W;x+=q)s+=f(x+q/2,y+q/2)?1:0;o.push(s)}return o};
out.fields.lum=grid((x,y)=>document.getElementById('sh-lumieres').isPointInFill(new DOMPoint(x,y)));out.fields.dark=grid((x,y)=>document.getElementById('sh-dark').isPointInFill(new DOMPoint(x,y)));out.fields.mtn=grid((x,y)=>m.querySelector('.dv[data-t=divide] .mhit').isPointInFill(new DOMPoint(x,y)));
const seen=new Set;for(const s of m.querySelectorAll('.s[data-i]:not(.lt)')){if(seen.has(s.dataset.i))continue;seen.add(s.dataset.i);const b=s.getBBox(),rows=[];for(let y=Math.max(2,Math.ceil(b.y));y<=Math.min(4396,b.y+b.height);y+=6){let lo=null,hi=null;for(let x=0;x<=2840;x+=2)if(s.isPointInFill(new DOMPoint(x,y))){lo??=x;hi=x}if(lo!==null)rows.push([y,lo,hi])}out.st[s.dataset.i]=rows}
const L=m.querySelector('.p[data-n="Later Wittgenstein"]').outerHTML;out.lw=L;return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME'),args=['--no-sandbox'])
        c=await b.new_context(viewport={'width':1440,'height':900},color_scheme='light');await c.route('**/*',fonts)
        pg=await c.new_page();pg.on('console',lambda m:print('LOG',m.text) if 'Failed' not in m.text else 0);await pg.goto('file://'+os.path.abspath('_hook.html'));await pg.wait_for_timeout(1500)
        o=await pg.evaluate(JS);json.dump(o,open('geo.json','w'))
        print({k:len(v) for k,v in o.items()});from collections import Counter
        print(Counter(i['kids'] for i in o['ic']));print([i['n'] for i in o['ic'] if i['kids'] not in('rect,g*',)]);print(Counter((x['k'],x['fs']) for x in o['p']));print(o['lw'],[n['n'] for n in o['name'] if n['k0']])
        for y in (2900,2940,2962,3000,3040,3100,3200,3300,3340,3390,3420): print(y,[r for r in o['st']['analytic'] if abs(r[0]-y)<4])
        print([x for x in o['p'] if x['n'] in('Early Wittgenstein','Later Wittgenstein','Gödel','Neurath','Carnap','Schlick')])
        await b.close()
asyncio.run(main())
