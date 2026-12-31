// places the 500 names, the schools and the pictures of the main map on the mirrored one. node solve.js seed rounds out
const fs=require('fs');const{mapOf,REPO}=require('./lib');const G=require('./geo');const{flip,mid,mv,lap}=G;
const [,,SEED='7',ROUNDS='600',OUT='big.json',FROM='big.json']=process.argv;
const html=fs.readFileSync(REPO+'/index.html','utf8'),svg=mapOf(html),m=JSON.parse(fs.readFileSync('m.json')),L0=JSON.parse(fs.readFileSync('rules.json')),S=G.readStreams(svg),shades=G.readShades(svg),div=G.divide(svg,S);
const TOO=new Set(['picture:pascal','picture:cartesian']);let seed=+SEED;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const E=m.elements.filter(e=>!e.late&&(!e.det||TOO.has(e.key)));
const by=Object.fromEntries(E.map(e=>[e.key,e]));
// ---- where each one starts
const start={},known=[];
// somebody who was here last time stays, or follows if they've moved on the usual map (big.json keeps where they were there)
const prev=JSON.parse(fs.readFileSync(FROM));
for(const e of E){const c=mid(e.box),p=prev[e.key];if(p){start[e.key]=[p[0]-(c[0]-(p[2]??c[0])),p[1]+c[1]-(p[3]??c[1])];known.push(e)}}
const RI=Object.fromEntries([...html.matchAll(/"(\w+)":\[([^\]]*)\]\.map\(n=>NM/g)].map(([,k,v])=>[k,JSON.parse('['+v+']')]));
const guess=[];
for(const e of E)if(!start[e.key]){const c=mid(e.box),st=S[e.s],i=G.level(c[1]);
 const flipX=flip(c[0]),keepX=c[0]+G.W-st.R[i]-st.L[i];
 const near=known.filter(k=>k.s===e.s).map(k=>[Math.hypot(mid(k.box)[0]-c[0],1.6*(mid(k.box)[1]-c[1])),k]).sort((a,b)=>a[0]-b[0]).slice(0,5);
 let ef=0,ek=0;for(const[,k]of near){const q=mid(k.box),j=G.level(q[1]),t=start[k.key][0];ef+=Math.min(200,Math.abs(t-flip(q[0])));ek+=Math.min(200,Math.abs(t-(q[0]+G.W-st.R[j]-st.L[j])))}
 start[e.key]=[ef<=ek?flipX:keepX,c[1]];guess.push(e.key)}
// a picture that has come or moved stands to its person as it does on the usual map
for(const k of guess)if(k.startsWith('picture:')){const w=(RI[k.slice(8)]||[]).map(n=>'name:'+n).find(n=>by[n]);if(w){const a=mid(by[k].box),b=mid(by[w].box);if(Math.hypot(a[0]-b[0],a[1]-b[1])<170){const f=Math.abs(start[w][0]-flip(b[0]))<40?-1:1;start[k]=[start[w][0]+f*(a[0]-b[0]),start[w][1]+a[1]-b[1]]}}}
const off0={},spot0={};for(const e of E){const c=mid(e.box);off0[e.key]=[start[e.key][0]-c[0],start[e.key][1]-c[1]]}
const bars={axial:{x1:1488,x2:2299,y:333},lumieres:{x1:877.3,x2:1679.3,y:1975},dark:{x1:1245,x2:1543,y:3252}};
{const t=(n,h,x,y,up,dn)=>Object.assign(bars[n],{titleX:x,titleY:y,half:h,up,dn});t('axial',207,1893,281,31,40);t('lumieres',259,1285.8,1928,29,33);t('dark',119,1394,3213,21,18)}
const OV=fs.existsSync('bars.json')?JSON.parse(fs.readFileSync('bars.json')):{};for(const k in OV)Object.assign(bars[k],OV[k]);
const FIX={11:[851,942],13:[1214.1,1165.8]};
const dotsAt=off=>{const d={};for(const[n,[x,y]]of Object.entries(m.dots)){const at=L0.moments[n];d[n]=Array.isArray(at)?FIX[n]:[x+off[at][0],y+off[at][1]]}return d};
// ---- what stands still
const wall=[];const barBoxes=()=>{for(const[id,n]of Object.entries(bars)){const e=id==='dark'?[27,90]:id==='axial'?[14,24]:[32,30];wall.push({what:id+' bar',box:[n.x1,n.x2,n.y-6,n.y+6]});for(const x of[n.x1-(id==='dark'?16:0),n.x2+(id==='dark'?16:0)])wall.push({what:id+' bar end',box:[x-e[0]+4,x+e[0]-4,n.y-(id==='dark'?90:e[1]),n.y+(id==='dark'?10:e[1])]});wall.push({what:id+' title',box:[n.titleX-n.half-3,n.titleX+n.half+3,n.titleY-n.up-2,n.titleY+n.dn+2]})}
 for(const b of[[1950,2014,2935,2951],[2000,2022,2943,3318],[1993,2035,3314,3344],[1888,1990,2905,2928],[2022,2050,2935,3110]])wall.push({what:'turn',box:[flip(b[1]),flip(b[0]),b[2],b[3]]});for(const b of div.bands)wall.push({what:'mountains',box:b})};barBoxes();
const walls=off=>{const spot={};for(const e of E)spot[e.key]=mv(e.box,off[e.key]);const A=G.arrows(spot,dotsAt(off)),o=[...wall];for(const[id,d]of Object.entries(A))G.curve(d).forEach(([x,y],i)=>{if(i<2)return;const r=i>38?7:2;o.push({what:id+' arrow',box:[x-r,x+r,y-r,y+r]})});return o};
// ---- units that move as one
const groups=L0.keepTogether.map(g=>g.filter(k=>by[k])).filter(g=>g.length>1),inG=new Set(groups.flat());
const beyond=(s,b)=>{let o=0;for(const y of[b[2],b[3]]){const[l,r]=G.edges(S,s,y);o=Math.max(o,Number.isNaN(l)?4:Math.max(l+2.5-b[0],b[1]-r+2.5,0))}return o};
const units=[...groups,...E.map(e=>e.key).filter(k=>!inG.has(k)).map(k=>[k])].map(keys=>{const u={keys,s:by[keys[0]].s,kind:keys[0].split(':')[0],parts:[],words:[],tests:[],dx:0,dy:0,dots:[],near:[],pulls:[]};
 for(const k of keys){const e=by[k],o=off0[k],kind=k.split(':')[0];if(kind!=='circle')for(const b of e.shape)u.parts.push({now:mv(b,o),edge:kind!=='label'&&kind!=='sign'});if(kind==='name')for(const b of e.text)u.words.push(mv(b,o));if(kind==='picture')for(const b of e.captions)u.words.push(mv(b,o));
  if(kind==='name')for(const p of Object.values(shades))u.tests.push([p,G.inside(p,mid(e.box)),mid(mv(e.box,o))])}
 if(keys.includes('circle:vienna')){u.parts.push({now:mv([1508,1796,2862,3131],off0['circle:vienna']),edge:false})}
 u.span=u.parts.reduce((s,{now:b})=>[Math.min(s[0],b[0]),Math.max(s[1],b[1]),Math.min(s[2],b[2]),Math.max(s[3],b[3])],[1e9,-1e9,1e9,-1e9]);return u});
const of={};units.forEach(u=>u.keys.forEach(k=>of[k]=u));
{const d=dotsAt(off0);for(const[n,at]of Object.entries(L0.moments))if(!Array.isArray(at))of[at].dots.push(d[n])}
const fixedDots=Object.values(FIX);
const pairs={...L0.pictureOf};for(const e of E)if(e.key.startsWith('picture:')){const k=e.key.slice(8),w=(RI[k]||[]).find(n=>by['name:'+n]);if(w)pairs[k]=w}
for(const[p,w]of Object.entries(pairs)){const a=of['picture:'+p],b=of['name:'+w];if(a&&b&&a!==b){a.pulls.push(b);b.pulls.push(a)}}
for(const u of units)for(const v of units)if(u!==v&&lap(u.span,v.span)>-150){const same=u.s===v.s&&Math.abs(u.span[2]+u.span[3]-v.span[2]-v.span[3])<44;u.near.push({v,order:same?Math.sign(u.span[0]+u.span[1]-v.span[0]-v.span[1]):0})}
let W_=walls(off0);const GAP=2.5;
function trouble(u,dx,dy,why){let t=0;const box=mv(u.span,[dx,dy]);
 for(const{v,order}of u.near){if(order&&u.kind==='name'&&v.kind==='name'&&order*(u.span[0]+u.span[1]+2*dx-v.span[0]-v.span[1]-2*v.dx)<0)t+=6;
  if(Math.min(Math.min(box[1],v.span[1]+v.dx)-Math.max(box[0],v.span[0]+v.dx),Math.min(box[3],v.span[3]+v.dy)-Math.max(box[2],v.span[2]+v.dy))<=-GAP)continue;let w=-9;
  for(const{now:p}of u.parts){const a0=p[0]+dx,a1=p[1]+dx,a2=p[2]+dy,a3=p[3]+dy;for(const{now:q}of v.parts){const ox=Math.min(a1,q[1]+v.dx)-Math.max(a0,q[0]+v.dx),oy=Math.min(a3,q[3]+v.dy)-Math.max(a2,q[2]+v.dy),o=ox<oy?ox:oy;if(o>-GAP){t+=o>0?14+4*o:3*(o+GAP);if(o>w)w=o}}}
  if(why&&w>.5)why.push(['overlaps '+v.keys[0],w])}
 const thru=(W,ex,ey,x,y,n)=>{for(const b of W)if(b[1]+ex>x+3){const d=Math.min(y-b[2]-ey,b[3]+ey-y);if(d>0){t+=18+4*d;if(why&&d>.5)why.push(['a line runs through '+n,d])}}};
 for(const v of units)if(v!==u){for(const[x,y]of v.dots)thru(u.words,dx,dy,x+v.dx,y+v.dy,u.keys[0]);if(!why)for(const[x,y]of u.dots)thru(v.words,v.dx,v.dy,x+dx,y+dy,v.keys[0])}
 for(const[x,y]of fixedDots)thru(u.words,dx,dy,x,y,u.keys[0]);
 for(const o of W_)if(lap(box,o.box)>-1){let w=-9;for(const{now:p}of u.parts){const d=lap(mv(p,[dx,dy]),o.box);if(d>-1){t+=8+4*Math.max(0,d);w=Math.max(w,d)}}if(why&&w>.5)why.push(['touches '+o.what,w])}
 let out=0;for(const p of u.parts)if(p.edge&&u.s)out=Math.max(out,beyond(u.s,mv(p.now,[dx,dy])));if(out)t+=6+8*out;if(why&&out>3)why.push(['over the edge',out-2.5]);
 for(const[poly,want,[x,y]]of u.tests)if(G.inside(poly,[flip(x+dx),y+dy])!==want){t+=60;if(why)why.push(['wrong side of a shade',0])}
 if(box[0]<3||box[1]>G.W-3||box[2]<2)t+=200;return t}
const cost=(u,dx,dy)=>{let c=.05*Math.abs(dx)+(u.dots.length?1.6:.7)*Math.abs(dy)+.1*Math.max(0,Math.abs(dy)-14)**2;for(const v of u.pulls)c+=.4*Math.max(0,Math.abs(dx-v.dx)-6)+.7*Math.abs(dy-v.dy);return c+trouble(u,dx,dy)};
const offNow=()=>{const o={};for(const u of units)for(const k of u.keys)o[k]=[off0[k][0]+u.dx,off0[k][1]+u.dy];return o};
const bad=()=>units.map(u=>{const w=[];const t=trouble(u,u.dx,u.dy,w);return[t,u,w]}).filter(x=>x[2].length);
const b0=bad();if(SEED==='7')console.log('guessed',guess.length,'bad at the start',b0.length);
const active=new Set(b0.map(x=>x[1]));const R=+ROUNDS;
for(let pass=0;pass<4&&active.size;pass++){for(const u of[...active])for(const{v}of u.near)if(lap(u.span,v.span)>-30)active.add(v);const list=[...active];
 for(let i=0;i<R;i++){const heat=8*.008**(i/R),reach=(pass?90:70)*(1-.93*i/R);if(i%50===0)W_=walls(offNow());
  for(const u of list){const r=rnd();let dx=u.dx,dy=u.dy;if(r<.62)dx+=(rnd()-.5)*2*reach;if(r>.4)dy+=(rnd()-.5)*.6*reach;if(rnd()<.05)dx=dy=0;if(Math.abs(dy)>58)continue;const a=cost(u,u.dx,u.dy),b=cost(u,dx,dy);if(b<=a||rnd()<Math.exp((a-b)/heat)){u.dx=dx;u.dy=dy}}}
 W_=walls(offNow());const left=bad();if(!left.length)break;left.forEach(x=>active.add(x[1]))}
const left=bad(),o=offNow(),pos={};for(const e of E){const c=mid(e.box);pos[e.key]=[c[0]+o[e.key][0],c[1]+o[e.key][1],...c].map(v=>+v.toFixed(1))}
fs.writeFileSync(OUT,JSON.stringify(pos));const tot=units.reduce((s,u)=>s+cost(u,u.dx,u.dy),0);
console.log(SEED,'left',left.length,'cost',Math.round(tot),'| '+left.map(([t,u,w])=>u.keys[0]+' '+w.slice(0,3).map(x=>x[0]+' '+x[1].toFixed(1)).join(', ')).join(' | '));
