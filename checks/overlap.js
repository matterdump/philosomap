// Does any picture touch a name, a label or another picture? Still, and through its whole movement, with Detail off and on.
// node checks/overlap.js [page, ../index.html] [gap in map units, 0]   Needs Playwright (npm install playwright, then npx playwright install chromium).   Distances are in map units (the map is 2840 wide).
const {chromium}=(()=>{try{return require('playwright')}catch{return require('/opt/node-tools/node_modules/playwright')}})();const fs=require('fs');const F=process.argv[2]||require('path').join(__dirname,'../index.html'),GAP=+(process.argv[3]||0),[PART,OF]=(process.argv[4]||'0/1').split('/').map(Number);
(async()=>{let h=fs.readFileSync(F,'utf8');const a='const go=p=>{if(!on.has(p))';if(h.split(a).length!==2)throw 'hook';h=h.replace(a,'globalThis.__get=get;'+a);fs.writeFileSync('/tmp/_ov'+PART+'.html',h);
const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1300,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///tmp/_ov'+PART+'.html');await p.waitForTimeout(700);if(process.argv[5])await p.evaluate(o=>{globalThis.__only=o},process.argv[5].split(','));
const out=await p.evaluate(async([GAP,PART,OF])=>{await document.fonts.ready;document.head.append(Object.assign(document.createElement('style'),{textContent:'*{transition:none!important}'}));const m=document.getElementById('map'),R=[];
const inv=()=>m.getScreenCTM().inverse();
// points along everything that's painted, with half the width of its line, in map units
const leafs=(g,N)=>{const I=inv(),o=[];const op=e=>{let v=1;for(;e&&e!==m;e=e.parentNode){const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return 0;v*=+s.opacity}return v};
 g.querySelectorAll('path,circle,ellipse,rect,line,polygon,polyline,text').forEach(e=>{if(e.closest('defs,clipPath,mask,symbol'))return;if(e.matches('rect')&&e.getAttribute('fill')==='transparent')return;if(op(e)<.12)return;const s=getComputedStyle(e),M=I.multiply(e.getScreenCTM()),sc=Math.hypot(M.a,M.b);
  const f=s.fill!=='none'&&s.fill!=='rgba(0, 0, 0, 0)',k=s.stroke!=='none'&&s.stroke!=='rgba(0, 0, 0, 0)';if(!f&&!k)return;const w=k?parseFloat(s.strokeWidth)*sc/2:0;const clip=e.closest('[clip-path]');let cb=null;if(clip){const c=document.querySelector(clip.getAttribute('clip-path').slice(4,-1));if(c){const q=c.firstElementChild,z=I.multiply(clip.getScreenCTM()),bb=q.getBBox();const P=(x,y)=>new DOMPoint(x,y).matrixTransform(z);const u=[P(bb.x,bb.y),P(bb.x+bb.width,bb.y+bb.height)];cb=[Math.min(u[0].x,u[1].x),Math.min(u[0].y,u[1].y),Math.max(u[0].x,u[1].x),Math.max(u[0].y,u[1].y)]}}
  const add=(x,y)=>{const q=new DOMPoint(x,y).matrixTransform(M);if(cb&&(q.x<cb[0]||q.x>cb[2]||q.y<cb[1]||q.y>cb[3]))return;o.push([q.x,q.y,w])};
  if(e.matches('text')){const b=e.getBBox();for(let i=0;i<=8;i++)for(let j=0;j<=4;j++)add(b.x+b.width*i/8,b.y+b.height*(.2+.6*j/4));return}
  let L=0;try{L=e.getTotalLength()}catch{}if(!L)return;const n=Math.min(N,Math.ceil(L*sc/1.6)+2);for(let i=0;i<=n;i++){const q=e.getPointAtLength(L*i/n);add(q.x,q.y)}});return o};
const box=P=>P.reduce((b,[x,y,w])=>[Math.min(b[0],x-w),Math.min(b[1],y-w),Math.max(b[2],x+w),Math.max(b[3],y+w)],[1e9,1e9,-1e9,-1e9]);
const txt=g=>{const I=inv();return[...g.querySelectorAll('text')].flatMap(t=>{const M=I.multiply(t.getScreenCTM());const b=t.getBBox();if(!b.width)return[];const fs=parseFloat(getComputedStyle(t).fontSize);
  const rows=t.querySelectorAll('tspan').length>1?[...t.querySelectorAll('tspan')].map(s=>{const e=s.getExtentOfChar(0),z=s.getExtentOfChar(s.getNumberOfChars()-1);return[e.x,e.y,z.x+z.width,e.y+e.height]}):[[b.x,b.y,b.x+b.width,b.y+b.height]];
  return rows.map(r=>{const h=r[3]-r[1],a=new DOMPoint(r[0],r[1]+h*.24).matrixTransform(M),c=new DOMPoint(r[2],r[1]+h*.8).matrixTransform(M);return[a.x,a.y,c.x,c.y]})})};
const vis=e=>e.getClientRects().length&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden';
const nameOf=g=>g.dataset.t||g.dataset.n||g.dataset.l||g.getAttribute('class');
const near=(P,b)=>{let d=1e9;for(const[x,y,w]of P){const q=(x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]?-Math.min(x-b[0],b[2]-x,y-b[1],b[3]-y):Math.hypot(Math.max(b[0]-x,x-b[2],0),Math.max(b[1]-y,y-b[3],0)))-w;if(q<d)d=q}return d};
const pp=(A,B)=>{let d=1e9;for(const[x,y,w]of A)for(const[u,v,z]of B){const q=Math.hypot(x-u,y-v)-w-z;if(q<d)d=q}return d};
const ics=[...m.querySelectorAll('.ic')],texts=[...m.querySelectorAll('.p,.name,.dv.axl,.vc,.an,.trn')];
const run=(state)=>{const T=texts.filter(vis).map(g=>[nameOf(g),txt(g)]).filter(t=>t[1].length);const V=ics.filter(vis);const ONLY=globalThis.__only;const still=new Map(V.map(g=>[g,leafs(g,260)]));const SB=new Map(V.map(g=>[g,box(still.get(g))]));
 const hit=new Map(),note=(k,a,b,d,mv)=>{const id=a+' × '+b,o=hit.get(id);if(!o||d<o.d)hit.set(id,{d,mv:o?o.mv&&mv:mv})};
 const against=(g,P,mv)=>{const B=box(P),n=nameOf(g);for(const[t,rows]of T)for(const r of rows){if(r[0]>B[2]+GAP||r[2]<B[0]-GAP||r[1]>B[3]+GAP||r[3]<B[1]-GAP)continue;const d=near(P,r);if(d<GAP)note('t',n,t,d,mv)}
  for(const o of V){if(o===g||!mv&&V.indexOf(o)<V.indexOf(g))continue;const q=SB.get(o);if(q[0]>B[2]+GAP||q[2]<B[0]-GAP||q[1]>B[3]+GAP||q[3]<B[1]-GAP)continue;const d=pp(P,still.get(o));if(d<GAP)note('i',n,nameOf(o)+' (picture)',d,mv)}};
 for(const g of V){if(ONLY?!ONLY.includes(g.dataset.t):V.indexOf(g)%OF!==PART)continue;against(g,still.get(g),false);const k=__get(g);if(!k)continue;k.t=0;k.end=null;try{k.fresh?.();k.show();const N=k.T?Math.min(40,Math.ceil(k.T*9)):36;for(let i=0;i<=N;i++){const t=k.T?k.T*i/N*.999:i*.27;k.t=t;k.E=1;k.draw(k.T?t/k.T:0,t,1,k);const P=leafs(g,70);if(P.length)against(g,P,true)}}catch(e){R.push(state+' could not move '+nameOf(g)+': '+e.message)}k.rest()}
 for(const[id,o]of[...hit].sort((a,b)=>a[1].d-b[1].d))R.push(`${state} | ${id} | ${o.mv?'only when moving':'STILL'} | ${o.d<=0?'touches':'gap'} ${o.d.toFixed(1)}`)};
for(const s of [['all',false],['all',true]]){m.classList.toggle('all',s[1]);m.classList.add('late');await new Promise(r=>setTimeout(r,900));run(s[1]?'on ':'off')}
return R},[GAP,PART,OF]);
if(out.length)console.log(out.join('\n'));await b.close()})()
