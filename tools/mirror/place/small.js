// places the small print round the names of the main map: 500 people and 100 pictures. node small.js
const fs=require('fs');const{mapOf,REPO}=require('./lib');const G=require('./geo');const{flip,mid,mv,lap}=G;
const html=fs.readFileSync(REPO+'/index.html','utf8'),svg=mapOf(html),m=JSON.parse(fs.readFileSync('m.json')),L0=JSON.parse(fs.readFileSync('rules.json')),big=JSON.parse(fs.readFileSync('big.json')),bars=JSON.parse(fs.readFileSync('bars.json')),S=G.readStreams(svg),shades=G.readShades(svg),div=G.divide(svg,S);
const by=Object.fromEntries(m.elements.map(e=>[e.key,e])),B=m.elements.filter(e=>big[e.key]),D=m.elements.filter(e=>e.det&&!e.late&&!big[e.key]);
const spot={};for(const e of B){const c=mid(e.box);e.o=[big[e.key][0]-c[0],big[e.key][1]-c[1]];spot[e.key]=mv(e.box,e.o)}
const dots={};for(const[n,[x,y]]of Object.entries(m.dots)){const at=L0.moments[n];dots[n]=Array.isArray(at)?at:[x+by[at].o[0],y+by[at].o[1]]}
// ---- everything that's in the way, in buckets by height
const Q=40,buck=new Map(),put=(b,o)=>{for(let k=Math.floor((b[2]-4)/Q);k<=Math.floor((b[3]+4)/Q);k++){if(!buck.has(k))buck.set(k,new Set());buck.get(k).add(o)}},cut=(b,o)=>{for(let k=Math.floor((b[2]-4)/Q);k<=Math.floor((b[3]+4)/Q);k++)buck.get(k)?.delete(o)};
const wall=(b,what)=>put(b,{b,what});
for(const e of B)for(const b of e.shape)wall(mv(b,e.o),e.key);
for(const[id,n]of Object.entries(bars)){wall([n.x1,n.x2,n.y-5,n.y+5],'bar');for(const x of[n.x1-(id==='dark'?16:0),n.x2+(id==='dark'?16:0)])wall(id==='dark'?[x-20,x+20,n.y-88,n.y+9]:id==='axial'?[x-12,x+12,n.y-23,n.y+23]:[x-32,x+32,n.y-29,n.y+29],'bar end');const h={axial:[207,31,40],lumieres:[259,29,33],dark:[119,21,18]}[id];wall([n.titleX-h[0],n.titleX+h[0],n.titleY-h[1],n.titleY+h[2]],'title')}
for(const b of[[1950,2014,2935,2951],[2000,2022,2943,3318],[1993,2035,3314,3344],[1888,1990,2905,2928],[2022,2050,2935,3110]])wall([flip(b[1]),flip(b[0]),b[2],b[3]],'turn');
for(const b of div.bands)wall(b,'mountains');
for(const d of Object.values(G.arrows(spot,dots)))G.curve(d,80).forEach(([x,y],i)=>{const r=i>76?7:2;wall([x-r,x+r,y-r,y+r],'arrow')});
{const[cx,cy]=[big['circle:vienna'][0]-mid(by['circle:vienna'].box)[0]+1652,3006+big['circle:vienna'][1]-mid(by['circle:vienna'].box)[1]];for(let a=0;a<360;a+=2){const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);wall([cx+125*c-4,cx+125*c+4,cy+125*s-4,cy+125*s+4],'ring');if(a>205&&a<335)wall([cx+142*c-9,cx+142*c+9,cy+142*s-9,cy+142*s+9],'ring words')}}
for(const[x,y]of Object.values(dots))wall([x-7,x+7,y-7,y+7],'dot');
// ---- where each would like to be
const RI=Object.fromEntries([...html.matchAll(/"(\w+)":\[([^\]]*)\]\.map\(n=>NM/g)].map(([,k,v])=>[k,JSON.parse('['+v+']')]));
const keep=(s,x,y)=>{const i=G.level(y);return x+G.W-S[s].R[i]-S[s].L[i]};
for(const e of D){const c=mid(e.box);e.c=c;let near=B.filter(k=>k.s===e.s&&!k.key.startsWith('label')).map(k=>[Math.hypot(mid(k.box)[0]-c[0],1.6*(mid(k.box)[1]-c[1])),k]).sort((a,b)=>a[0]-b[0]).slice(0,4);let f=0,k_=0;
 for(const[d,k]of near){const q=mid(k.box),t=big[k.key][0],w=1/(40+d);f+=w*Math.min(150,Math.abs(t-flip(q[0])));k_+=w*Math.min(150,Math.abs(t-keep(e.s,...q)))}
 e.want=[f<=k_?flip(c[0]):keep(e.s,...c),c[1]];e.flipped=f<=k_;
 const pic=e.key.startsWith('picture:'),w=pic&&(RI[e.key.slice(8)]||[]).map(n=>'name:'+n).find(n=>big[n]);if(w){const a=mid(by[w].box);if(Math.hypot(a[0]-c[0],a[1]-c[1])<150)e.want=[big[w][0]+(e.flipped?-1:1)*(c[0]-a[0]),big[w][1]+c[1]-a[1]]}
 e.area=(e.box[1]-e.box[0])*(e.box[3]-e.box[2]);e.words=e.text||e.captions||[]}
const GX=2.2,GY=1.4,hits=(e,o,stop)=>{const c=e.c;let n=0;const why=[];
 for(const b0 of e.shape){const b=mv(b0,o),[l,r]=[0,0];for(const y of[b[2],b[3]]){const[l,r]=G.edges(S,e.s,y);if(!(b[0]>l+1.6&&b[1]<r-1.6)){if(stop)return true;n++;why.push('edge')}}
  for(let k=Math.floor(b[2]/Q);k<=Math.floor(b[3]/Q);k++)for(const w of buck.get(k)||[])if(b[0]<w.b[1]+GX&&w.b[0]<b[1]+GX&&b[2]<w.b[3]+GY&&w.b[2]<b[3]+GY){if(stop)return true;n++;why.push(w.what)}}
 for(const t0 of e.words){const t=mv(t0,o);for(const i in dots){const[x,y]=dots[i];if(t[1]>x+3&&t[2]-.6<y&&y<t[3]+.6){if(stop)return true;n++;why.push('line '+i)}}}
 if(e.text)for(const p of Object.values(shades))if(G.inside(p,e.c)!==G.inside(p,[flip(e.c[0]+o[0]),e.c[1]+o[1]])){if(stop)return true;n++;why.push('shade')}
 return stop?false:why};
const costOf=(e,dx,dy)=>.09*Math.abs(dx)+.8*Math.abs(dy)+.05*Math.max(0,Math.abs(dy)-10)**2;
const spots=[];for(let dx=-420;dx<=420;dx+=2)for(let dy=-34;dy<=34;dy+=1)spots.push([costOf(0,dx,dy),dx,dy]);spots.sort((a,b)=>a[0]-b[0]);
const place=e=>{for(const[c,dx,dy]of spots){const o=[e.want[0]-e.c[0]+dx,e.want[1]-e.c[1]+dy];if(!hits(e,o,true))return[c,o]}return null};
const add=(e,o)=>{e.o=o;e.w=e.shape.map(b=>{const w={b:mv(b,o),what:e.key};put(w.b,w);return w})},rem=e=>{if(e.w)for(const w of e.w)cut(w.b,w);e.w=null};
const ORDER=[...D].sort((a,b)=>(b.key.startsWith('picture')-a.key.startsWith('picture'))||b.area-a.area);
const lost=[];for(const e of ORDER){const p=place(e);if(!p){lost.push(e.key);continue}e.cost=p[0];add(e,p[1])}
const total=()=>D.reduce((s,e)=>s+(e.w?e.cost:300),0);const log=[Math.round(total())];
for(let pass=0;pass<4;pass++){for(const e of[...D].sort((a,b)=>(b.w?b.cost:300)-(a.w?a.cost:300))){rem(e);const p=place(e);if(p){e.cost=p[0];add(e,p[1])}}log.push(Math.round(total()))}
const no=D.filter(e=>!e.w);console.log('cost',log.join(' '),'not placed',no.map(e=>e.key));
const far=D.filter(e=>e.w).map(e=>[Math.round(e.o[0]+e.c[0]-e.want[0]),Math.round(e.o[1]+e.c[1]-e.want[1]),e.key]).sort((a,b)=>Math.abs(b[0])+5*Math.abs(b[1])-Math.abs(a[0])-5*Math.abs(a[1]));console.log('furthest',far.slice(0,25).map(x=>x.join(' ')).join(' | '));console.log('dy>12:',far.filter(x=>Math.abs(x[1])>12).length,'dx>60:',far.filter(x=>Math.abs(x[0])>60).length);
const out={};for(const e of D)if(e.w)out[e.key]=[+(e.c[0]+e.o[0]).toFixed(1),+(e.c[1]+e.o[1]).toFixed(1)];fs.writeFileSync('small.json',JSON.stringify(out));fs.writeFileSync('dots.json',JSON.stringify(dots));fs.writeFileSync('arrows.json',JSON.stringify(G.arrows(spot,dots)));
