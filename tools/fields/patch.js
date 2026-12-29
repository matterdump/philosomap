// node patch.js live.html fields.json new.html
// Adds fields of philosophy and religious traditions to the second search box ("Schools, places, ideas"),
// to the sheet that opens for a person, and as two lists that can be looked through. Every edit must match exactly once, or it stops.
// People are matched by their key on the map (the name in the first search box). A tag ending in ? is left out.
const fs=require('fs');const[,,src,data,out]=process.argv;let s=fs.readFileSync(src,'utf8');
const once=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw Error(n+' matches: '+a.slice(0,80));s=s.replace(a,()=>b)};
const D=JSON.parse(fs.readFileSync(data)),J=x=>JSON.stringify(x).replace(/</g,'\\u003c');
// the people on the map, in the page's own order
const at=s.indexOf('NM=[');if(at<0)throw Error('no list of names');const NM=JSON.parse(s.slice(at+3,s.indexOf(']',at)+1));
const where=new Map(NM.map((n,i)=>[n,i])),off=[],unsure=[],seen=new Set();
const LINE={F:' Lit up: people on this map for whom it was a main field. Most worked in more than one, so it’s a rough guide.',R:' Lit up: people on this map whose philosophy works within it, not everyone who held the faith.'};
const G=[];for(const[k,list]of[['F',D.fields],['R',D.traditions]])for(const[c,n,t,sep,...aka]of list){const I=[];
 for(const[who,tag]of Object.entries(D.tags)){const[f,r='']=tag.split(';'),codes=[...f.split(/\s+/),r.trim()].filter(Boolean);
  for(const x of codes){const sure=!x.endsWith('?'),y=x.replace(/\?$/,'');if(y!==c)continue;if(!where.has(who)){if(!seen.has(who))off.push(who);seen.add(who);continue}if(sure)I.push(where.get(who));else unsure.push(who+' ('+n+')')}}
 if(k==='R'&&I.length<D.threshold){console.log('left out',n,'with',I.length);continue}
 G.push([n,k,t+LINE[k],I.sort((a,b)=>a-b),sep||0,...aka])}
// on the map they go with the other groups, and into the list under the search box
once('// encyclopedia articles for the moments\nconst MS=',`// fields of philosophy (F) and religious traditions (R), from fields/fields.json
try{const FT=${J(G)},d=$('any'),has=new Set([...d.options].map(o=>o.value));for(const g of FT){GS.push(g);for(const n of[g[0]])if(!has.has(n)){has.add(n);const o=document.createElement('option');o.value=n;d.insertBefore(o,[...d.children].find(x=>x.value.replace(/^(The|A|An) /,'').localeCompare(n)>0)||null)}}
 for(const n of['Fields of philosophy','Religious traditions']){const o=document.createElement('option');o.value=n;d.prepend(o)}}catch(e){console.warn(e)}
// encyclopedia articles for the moments
const MS=`);
// a field shows everyone in it, small print included. The people since 1990 wait behind a button, as that changes the whole map
once("const gather=([n,k,t,I,sep])=>{if(I.filter(vis).length<2&&I.some(i=>!vis(i)))need(...I);","const gather=([n,k,t,I,sep])=>{const fr=k==='F'||k==='R';if(fr&&!all&&I.some(i=>i>=N0&&i<N1))small_();else if(!fr&&I.filter(vis).length<2&&I.some(i=>!vis(i)))need(...I);");
once("light(M);sign(n);folk(M,$('con'));frame(M.map(el))}","light(M);sign(n);if(fr)kin_(k,n,I);folk(M,$('con'));frame(M.map(el))}");
// a person's sheet says which fields and tradition they belong to
once("for(const[k,t]of[['I','Studied or taught at'],['C','Lived in'],['T','Period']])if(B[k])chips(cat(c,'',t),B[k])","for(const[k,t]of[['F','Main fields'],['R','Religious tradition'],['I','Studied or taught at'],['C','Lived in'],['T','Period']])if(B[k])chips(cat(c,'',t),B[k].map(x=>'FR'.includes(k)?[x[0],x[1]]:x))");
// the two lists, and the way from one field to the others
once("k==='worlds'?['possible worlds']:[]])];",`k==='worlds'?['possible worlds']:[]])];
const FK={F:['Fields of philosophy','Pick a field to light up the philosophers on the map who worked mainly in it.'],R:['Religious traditions','Pick one to light up the philosophers whose thinking works within it. Only traditions shared by at least ${D.threshold} people on the map are here.']};
const browse=k=>{clear();const[n,t]=FK[k];say(n,t,0);who=NM.length;document.body.classList.add('side');if(innerWidth<=900)size();$('info').classList.add('ppl');$('info').scrollTop=0;const u=document.createElement('ul');u.className='fl';
 for(const g of GS.filter(g=>g[1]===k)){const li=document.createElement('li'),b=document.createElement('button'),c=document.createElement('span');b.textContent=g[0];c.textContent=g[3].filter(i=>!SINCE(i)||late).length;b.append(c);b.onclick=()=>gather(g);li.append(b);u.append(li)}$('con').append(u)};
const kin_=(k,n,I)=>{const c=$('con'),x=I.filter(SINCE);if(x.length&&!late)chips(cat(c,'','Since 1990'),[[x.length===1?'Show the one more':'Show '+x.length+' more',()=>{need(...I);gather(GS.find(g=>g[0]===n))}]]);
 chips(cat(c,'',k==='F'?'Other fields':'Other traditions'),[...GS.filter(g=>g[1]===k&&g[0]!==n).map(g=>[g[0],()=>gather(g)]),[k==='F'?'All fields':'All traditions',()=>browse(k)]])};
FIND.push([key(FK.F[0]),()=>browse('F'),['fields','field','branches of philosophy','philosophical fields','subjects'].map(key)],[key(FK.R[0]),()=>browse('R'),['religion','religions','religious tradition','faith','faiths'].map(key)]);
for(const b of document.querySelectorAll('#fb button'))b.onclick=()=>{const x=$('g');x.value=FK[b.dataset.k][0];x.onchange()};`);
// under the search boxes, a way in for anyone who doesn't know what to type
once('<p id="hint" aria-live="polite"></p>','<p id="hint" aria-live="polite"></p><p id="fb">Or look through <button type="button" data-k="F">fields</button> or <button type="button" data-k="R">religious traditions</button></p>');
once('or search for a name."','or search for a name, a field of philosophy or a religious tradition."');
once('<span class="vh">Find a school, place or idea</span>','<span class="vh">Find a school, field, place or idea</span>');
once('</style>','#fb{color:var(--soft);margin-top:2px;text-align:center;font-size:15px}#fb button{border:0;background:none;padding:6px 1px;min-height:36px;font-weight:700;color:var(--ink);text-decoration:underline;text-underline-offset:3px}#fb button:hover{color:var(--red)}@media(max-width:900px){#fb{margin-top:6px}}\n#con .fl{list-style:none;margin:12px 0 4px;padding:0}#con .fl li{margin:0 0 6px}#info #con .fl button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:44px;padding:8px 12px;border:1px solid color-mix(in srgb,currentColor 38%,transparent);border-radius:7px;font-size:16px;line-height:1.25;font-weight:600;text-align:left}#info #con .fl button:hover{background:color-mix(in srgb,currentColor 12%,transparent)}#con .fl span{font-weight:400;opacity:.75;font-variant-numeric:tabular-nums}\n</style>');
fs.writeFileSync(out,s);
console.log('ok',G.filter(g=>g[1]==='F').map(g=>g[0]+' '+g[3].length).join(', '));
console.log('traditions',G.filter(g=>g[1]==='R').map(g=>g[0]+' '+g[3].length).join(', '));
if(unsure.length)console.log('left off as unsure:',unsure.join(', '));
if(off.length)console.log('not on the map:',off.join(', '));
