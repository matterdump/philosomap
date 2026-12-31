// big.json + small.json (ink centres) -> layout.json (the coordinates the map itself uses)
const fs=require('fs');const{mapOf,REPO,JSDOM}=require('./lib');const G=require('./geo');
const m=JSON.parse(fs.readFileSync('m.json')),pos={...JSON.parse(fs.readFileSync('big.json')),...JSON.parse(fs.readFileSync('small.json'))},dots=JSON.parse(fs.readFileSync('dots.json')),bars=JSON.parse(fs.readFileSync('bars.json')),arrows=JSON.parse(fs.readFileSync('arrows.json'));
const map=new JSDOM('<body>'+mapOf(fs.readFileSync(REPO+'/index.html','utf8'))).window.document.getElementById('map');
const r=v=>+v.toFixed(1),o={names:{},labels:{},pictures:{}};const by=Object.fromEntries(m.elements.map(e=>[e.key,e]));
const off=k=>{const c=G.mid(by[k].box);return[pos[k][0]-c[0],pos[k][1]-c[1]]};
for(const g of map.children){const c=g.getAttribute('class')||'';if(/^p\b/.test(c)&&pos['name:'+g.dataset.n]){const t=g.querySelector('text'),d=off('name:'+g.dataset.n);o.names[g.dataset.n]=[r(+t.getAttribute('x')+d[0]),r(+t.getAttribute('y')+d[1])]}
 if(/^name\b/.test(c)){const t=g.querySelector('text'),d=off('label:'+g.dataset.l);o.labels[g.dataset.l]=[r(+t.getAttribute('x')+d[0]),r(+t.getAttribute('y')+d[1])]}
 if(/^ic\b/.test(c)&&pos['picture:'+g.dataset.t]){const q=g.querySelector('rect'),n=a=>+q.getAttribute(a),d=off('picture:'+g.dataset.t);o.pictures[g.dataset.t]=[r(n('x')+n('width')/2+d[0]),r(n('y')+n('height')/2+d[1])]}}
// since 1990 is a plain mirror image. A picture whose drawing sits off the middle of its frame is mirrored by the drawing
for(const g of map.querySelectorAll('.ic')){const e=by['picture:'+g.dataset.t];if(!e?.late)continue;const q=g.querySelector('rect'),n=a=>+q.getAttribute(a),x=n('x')+n('width')/2,y=n('y')+n('height')/2,c=G.mid(e.box)[0];if(Math.abs(c-x)>1)o.pictures[g.dataset.t]=[r(2840-2*c+x),r(y)]}
for(const[n,dx,dy]of[['Barad',8,0],['Narayan',48,0],['Khatibi',9,0]]){const t=map.querySelector(`.p[data-n="${n}"] text`);o.names[n]=[r(2840-t.getAttribute('x')+dx),r(+t.getAttribute('y')+dy)]}o.labels['Analytic philosophy'][1]=r(o.labels['Analytic philosophy'][1]);
{const d=off('sign:way');o.way=[r(700.2+d[0]),r(460.2+d[1])];const v=off('circle:vienna');o.vienna=[r(1652+v[0]),r(3006+v[1])]}
{const S=G.readStreams(mapOf(fs.readFileSync(REPO+'/index.html','utf8'))),x=[];for(let y=3240;y<=4320;y+=12){const i=Math.max(3240,Math.min(4316,y));x.push(r((S.analytic.L[i]+S.crit.R[i])/2))}o.divide={y0:3240,st:12,x}}o.bars=bars;o.moments=Array.from({length:Object.keys(dots).length},(_,i)=>dots[i].map(r));o.arrows=arrows;
const inl=v=>JSON.stringify(v);fs.writeFileSync(REPO+'/tools/mirror/layout.json','{\n'+Object.entries(o).map(([k,v])=>Array.isArray(v)&&!Array.isArray(v[0])?`"${k}": ${inl(v)}`:Array.isArray(v)?`"${k}": [\n${v.map(inl).join(',\n')}\n]`:`"${k}": {\n${Object.entries(v).map(([a,b])=>inl(a)+': '+inl(b)).join(',\n')}\n}`).join(',\n')+'\n}\n');
console.log(Object.entries(o).map(([k,v])=>k+' '+Object.keys(v).length).join(', '));
