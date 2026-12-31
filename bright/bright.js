// The bright version of the Philosomap: what CSS can't do on its own. See bright/README.md.
{const map=document.getElementById('map'),$=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion:reduce)');

// ---- brighter streams. Each colour in index.html has a brighter one here. A colour that isn't listed is left as it is
const BRIGHT={'#f8d766':'#ffd93b','#f3b144':'#ffab24','#ec8548':'#ff7d3f','#52b0b8':'#2fcfbd','#82a4e2':'#7aaaff','#c8b6a1':'#f3cfa0','#aba4ec':'#b79bff','#cda9ea':'#e3a3ff','#e790c9':'#ff92de','#f07b90':'#ff7099','#f4a58f':'#ffa684','#ea6d59':'#ff6554','#5596da':'#4fa0ff','#8ac9ea':'#80dcff','#74cb9b':'#52de98','#a6d57a':'#b5ee5c','#dc9f6d':'#ffab52','#d6c878':'#ffe469'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
// the pictures' cut-outs are filled with the colour behind them (--h), which is paler or darker where an age crosses the stream. The same step is made from the new colour
const near=(h,base)=>{const a=rgb(h),b=rgb(base),n=rgb(BRIGHT[base]);return hex(a.map((v,i)=>v>=b[i]?n[i]+(255-n[i])*(255-b[i]?(v-b[i])/(255-b[i]):0):n[i]*(b[i]?v/b[i]:1)))};
const base={};for(const s of map.querySelectorAll('.s')){const c=(s.getAttribute('fill')||'').toLowerCase();if(!BRIGHT[c])continue;base[s.dataset.i]=c;s.setAttribute('fill',BRIGHT[c]);s.style.setProperty('--c',BRIGHT[c])}
for(const e of map.querySelectorAll('[style*="--h:"],[style*="--c:"]:not(.s)'))for(const k of['--h','--c']){const h=e.style.getPropertyValue(k).trim().toLowerCase();if(!/^#[0-9a-f]{6}$/.test(h))continue;const b=BRIGHT[h]?h:base[e.dataset.s];if(b)e.style.setProperty(k,near(h,b))}

// ---- the map's own dress: a pale rim along every edge, a soft round spot under every picture, arrows with a dark casing, and lettering that stands up off the page.
// All of it is extra shapes that can't be tapped, drawn from the ones already there. No picture is touched.
// They start out hidden (display=none), and bright.css shows them, so that the poster, which bright.css leaves alone, doesn't get them
{const NS='http://www.w3.org/2000/svg',mk=(t,a,up)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);up?.append(e);return e},extra=(t,c,a)=>mk(t,{class:c,display:'none','aria-hidden':'true',...a});
 // the names of whole streams stay white. Every other name is a school's
 const STREAMS=["China","Buddhism","India","Islamic and Jewish thought","Greece and Rome","Russia","Latin Christendom","France and Italy","Analytic philosophy","Moral and political philosophy","Africa and diaspora","Latin America","Germany","Britain","United States"];
 // what each extra shape is copied from. The Mirror button turns the originals round, and then these are copied again
 const copies=[],copy=(e,of,...at)=>{copies.push([e,of,at]);return e},again=()=>{for(const[e,of,at]of copies)for(const k of at){const v=of.getAttribute(k);if(v===null)e.removeAttribute(k);else if(v!==e.getAttribute(k))e.setAttribute(k,v)}};
 const edges=[...map.querySelectorAll('.bd')],runs=[];for(const e of edges){const last=runs.at(-1);if(last&&last.at(-1).nextElementSibling===e)last.push(e);else runs.push([e])}
 const rims=runs.map((run,n)=>{const g=extra('g','br-rim');if(n){/* the years since 1990: their edges start a little above the old foot of the map, and a rim there would show twice */mk('rect',{x:-50,y:4398,width:2940,height:4000},mk('clipPath',{id:'br-late'},g));g.setAttribute('clip-path','url(#br-late)')}for(const e of run)copy(mk('path',{},g),e,'d');run[0].before(g);return g});

 // the spots. They come in one size on the map, with a smaller one for the small pictures of the Detail view and a tiny one for the tiniest, and a wide picture sticks out past its spot. Each stays inside its picture's stream and lies under the names. fit() finds the middle of a picture, and which size it is, from the clear box it starts with
 const SIZES=[[22,13],[42,32],[1/0,62]],fit=(g,c)=>{const b=g.firstElementChild,[x,y,w,h]=['x','y','width','height'].map(k=>+b.getAttribute(k)),L=g.transform.baseVal;let m=map.createSVGMatrix();for(let i=0;i<L.numberOfItems;i++)m=m.multiply(L.getItem(i).matrix);
  const p=map.createSVGPoint();p.x=x+w/2;p.y=y+h/2;const q=p.matrixTransform(m);c.setAttribute('cx',q.x.toFixed(1));c.setAttribute('cy',q.y.toFixed(1));const big=Math.sqrt(w*h/Math.PI)*Math.hypot(m.a,m.b)*1.2;c.setAttribute('r',SIZES.find(([upto])=>big<upto)[1])};
 const spots=[],beds=rims.map(r=>{const g=extra('g','br-spots');r.before(g);return g}),inside=new Map();
 // the ages: the Axial Age and the Enlightenment are paler than the streams they cross, and Dark Times is deeper. [its shape, the colour laid over, how much of it]. bright.css draws them from the same numbers
 const SPOT=.34,AGES=[[map.querySelector('rect.nt'),'#fffdf2',.55],[$('sh-lumieres'),'#fffdf2',.64],[$('sh-dark'),'#1c0b30',.29]];map.style.setProperty('--br-spot',SPOT);
 AGES.forEach(([e,c,t],i)=>{e.classList.add('br-age',i<2?'br-pale':'br-deep');e.style.setProperty('--age',c);e.style.setProperty('--much',t)});beds[0].before(AGES[0][0]);
 const ageAt=(x,y)=>{if(y<402)return AGES[0];if(y<1700||y>3500)return;const q=map.createSVGPoint();q.x=x;q.y=y;return AGES.slice(1).find(([e])=>e.isPointInFill(q))},mix=(a,b,t)=>{const p=rgb(a),q=rgb(b);return hex(p.map((v,i)=>v+(q[i]-v)*t))};
 // a picture's cut-outs show what's behind it: its stream, the age it stands in, and its spot
 const behind=(g,c)=>{const f=inside.get(g).getAttribute('fill');if(!/^#[0-9a-f]{6}$/i.test(f))return;const a=ageAt(+c.getAttribute('cx'),+c.getAttribute('cy'));g.style.setProperty('--h',mix(a?mix(f,a[1],a[2]):f,'#ffffff',SPOT))};
 for(const s of map.querySelectorAll('.s'))s.id||='br-s'+[...map.querySelectorAll('.s')].indexOf(s);
 for(const g of map.querySelectorAll('.ic,.way')){const late=g.classList.contains('l9')||g.classList.contains('lt'),k=g.dataset.s,key=k+late;
  if(!inside.has(key)){const bed=beds[late?beds.length-1:0],clip=mk('clipPath',{id:'br-in-'+inside.size},bed);for(const s of map.querySelectorAll(`.s[data-i="${k}"]`))mk('use',{href:'#'+s.id},clip);inside.set(key,mk('g',{'clip-path':`url(#${clip.id})`},bed))}
  inside.set(g,map.querySelector(`.s[data-i="${k}"]`));spots.push([g,mk('circle',{class:(g.classList.contains('k0')?'br-k0 ':'')+(late?'br-l9':'')},inside.get(key))])}
 const lay=()=>{for(const[g,c]of spots){fit(g,c);behind(g,c)}for(const g of map.querySelectorAll('.p')){const t=g.querySelector('text');g.classList.toggle('br-low',ageAt(+t.getAttribute('x'),+t.getAttribute('y')-5)===AGES[2])}};lay();

 for(const a of map.querySelectorAll('.an .a')){const c=extra('path','br-case');a.before(c);copy(c,a,'d')}
 for(const g of map.querySelectorAll('.name')){if(!STREAMS.includes(g.dataset.l))g.classList.add('br-school');if(parseFloat(g.style.fontSize)>=32)for(const t of[...g.querySelectorAll('text')].reverse()){const c=t.cloneNode(true);c.setAttribute('class','br-sh');c.setAttribute('aria-hidden','true');c.setAttribute('display','none');g.prepend(c);copy(c,t,'x','y')}}
 again();

 // an opened stream has copies of its pictures, which slide to their new places. Their spots go along
 const open=()=>{const sub=map.querySelector('#sub'),bands=sub?.querySelector('.bands');if(!bands||sub.querySelector('.br-spots'))return;const bed=extra('g','br-spots');bands.after(bed);
  const S=[...sub.querySelectorAll('.qi')].map(q=>{const band=bands.querySelector(`[data-b="${q.dataset.b}"]`),id='br-b'+q.dataset.b;band.id=id;if(!bed.querySelector('#in-'+id))mk('use',{href:'#'+id},mk('clipPath',{id:'in-'+id},bed));const c=mk('circle',{},mk('g',{},mk('g',{'clip-path':`url(#in-${id})`},bed)));fit(q.firstElementChild,c);/* there are no ages in there, so the cut-outs take the school's own colour */q.firstElementChild.style.setProperty('--h',`color-mix(in srgb,${band.style.getPropertyValue('--f')},#fff ${SPOT*100}%)`);return[q,c.parentNode]});
  const go=()=>{for(const[q,g]of S){g.setAttribute('transform',q.getAttribute('transform')||'');g.style.opacity=q.style.opacity}};go();for(const[q]of S)new MutationObserver(go).observe(q,{attributeFilter:['transform','style']})};
 let turned=document.documentElement.classList.contains('mirrored');
 new MutationObserver(()=>{const on=document.documentElement.classList.contains('mirrored');if(on!==turned){turned=on;again();lay()}}).observe(document.documentElement,{attributeFilter:['class']});
 new MutationObserver(open).observe(map,{attributeFilter:['class']})}

// ---- confetti
const HUES=['#ff7a9c','#ffd36b','#6fe0c3','#8fcaff','#b79bff','#ff9d5c'];let layer=null;
const burst=(x,y,n,far,ms)=>{if(calm.matches||document.hidden)return;if(!layer){layer=document.createElement('div');layer.className='br-fx';layer.setAttribute('aria-hidden','true');document.body.append(layer)}
 for(let k=0;k<n;k++){const e=document.createElement('i'),a=Math.PI*2*(k+Math.random()*.7)/n,d=far*(.45+Math.random()*.55),dx=Math.cos(a)*d,dy=Math.sin(a)*d,turn=Math.random()*720-360;e.style.background=HUES[k%HUES.length];layer.append(e);
  e.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:1},{transform:`translate(${x+dx}px,${y+dy-far*.25}px) rotate(${turn*.6}deg) scale(1)`,opacity:1,offset:.45,easing:'ease-in'},{transform:`translate(${x+dx*1.15}px,${y+dy+far*.5}px) rotate(${turn}deg) scale(.7)`,opacity:0}],{duration:ms*(.8+Math.random()*.4),easing:'cubic-bezier(.1,.8,.4,1)',fill:'both'}).finished.catch(()=>{}).then(()=>e.remove())}};
// where something on the map is picked, but not where the map was only dragged
let from=null;addEventListener('pointerdown',e=>{from=[e.clientX,e.clientY]},true);
$('scroll').addEventListener('click',e=>{if(!from||Math.hypot(e.clientX-from[0],e.clientY-from[1])>8)return;if(e.target.closest?.('.p,.name,.ic,.dv,.vc,.unk,.q,.qi,.blab'))burst(e.clientX,e.clientY,12,58,620)},true);

// ---- the Badges button counts what's been earned, and fills up. The total is read off the badges themselves once they've been opened
{const b=$('ach'),n=document.createElement('span');let of=31;n.className='br-n';b.append(n);
 const have=()=>{try{const a=JSON.parse(localStorage.getItem('philo-badges'));return Array.isArray(a)?new Set(a).size:0}catch{return 0}};let was=have();
 const show=()=>{const k=Math.min(have(),of);n.textContent=k+'/'+of;b.style.setProperty('--won',100*k/of+'%');b.setAttribute('aria-label',`Achievements, ${k} of ${of} badges`)};
 b.addEventListener('click',()=>setTimeout(()=>{const t=[...document.querySelectorAll('#con .bh small')].map(e=>/(\d+)\D+(\d+)\s*$/.exec(e.textContent)).filter(Boolean).reduce((a,m)=>a+ +m[2],0);if(t)of=t;show()}));
 const check=()=>{const k=have();show();if(k>was){const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;burst(x,y,16,90,900);burst(innerWidth/2,innerHeight*.38,46,Math.min(innerWidth,innerHeight)*.42,1500);if(!calm.matches)b.animate([{rotate:'0deg',scale:1},{rotate:'-7deg',scale:1.12},{rotate:'6deg',scale:1.12},{rotate:'-3deg',scale:1.05},{rotate:'0deg',scale:1}],{duration:700,easing:'ease-out'})}was=k};
 document.addEventListener('ach',()=>setTimeout(check));addEventListener('storage',check);addEventListener('focus',show);show()}

// ---- faces. Whoever is picked shows up as a coin in the box, with the quiz's portrait on one side and their emoji on the other, and as a small one over their name on the map.
// portraits/ holds what this needs, made from the quiz by portraits/refresh.py. It is only fetched once somebody is about to be picked
{const here=document.currentScript.src,I=$('info'),S=$('scroll'),got={};
 const load=f=>got[f]||=new Promise((ok,no)=>{const e=document.createElement(f.endsWith('css')?'link':'script');e.onload=ok;e.onerror=()=>{delete got[f];e.remove();no()};if(e.rel!==undefined&&f.endsWith('css')){e.rel='stylesheet';e.href=new URL('portraits/'+f,here)}else e.src=new URL('portraits/'+f,here);document.head.append(e)});
 const fetch_=()=>Promise.all([load('people.js'),load('moves.css')]).then(()=>{load('faces.js').catch(()=>{})});
 for(const ev of['pointerdown','keydown'])S.addEventListener(ev,e=>{if(e.target.closest?.('.p,.q'))fetch_().catch(()=>{})},{capture:true,passive:true});

 const box=document.createElement('div'),pin=document.createElement('div');box.id='br-who';box.className='br-coin';box.hidden=true;$('say').before(box);pin.className='br-coin br-pin';pin.setAttribute('aria-hidden','true');pin.hidden=true;S.append(pin);
 let who=null,flip=null,turnT=0;
 const esc=t=>t.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
 // the emoji side, as the quiz builds it: a/b are two emojis that take turns, and there can be a small one beside it
 const emoji=i=>{const[e,m,extra]=i,[mo,look='']=m.split(' '),[a,b]=e.split('/'),P=extra?[...new Intl.Segmenter().segment(extra)].map(x=>x.segment):[];
  return`<span class="side back m-${mo}"><span class="pop"><span class="mv em"><span class="a ${look}">${a}</span>${b?`<span class="b">${b}</span>`:''}</span></span>${P.map((x,n)=>`<span class="pr em ${n?'l':'r'}${x==='🎩'?' hat':''}">${x}</span>`).join('')}</span>`};
 const turn=()=>{const b=flip;if(!b||b.busy||b.children.length<2)return;const swap=()=>b.classList.toggle('over');if(calm.matches){swap();return}
  b.busy=true;b.animate({transform:['none','scaleX(0)']},{duration:200,easing:'ease-in'}).onfinish=()=>{swap();b.animate({transform:['scaleX(0)','none']},{duration:240,easing:'cubic-bezier(.3,1.6,.5,1)'}).onfinish=()=>b.busy=false}};
 // by itself every few seconds, while it's in sight. A tap starts the wait again
 const wait=()=>{clearInterval(turnT);turnT=setInterval(()=>{if(calm.matches||document.hidden||I.hidden||!flip?.isConnected)return;const r=flip.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)turn()},5000)};
 const spot=n=>[...document.querySelectorAll('#sub .q')].find(g=>g.dataset.who===n)||[...map.querySelectorAll('.p')].find(g=>g.dataset.n===n);
 const place=()=>{if(pin.hidden||!who)return;const g=spot(who),r=g?.getBoundingClientRect();if(!r?.width){pin.style.visibility='hidden';return}const o=S.getBoundingClientRect(),y=r.top-o.top+S.scrollTop,low=y<pin.offsetHeight+14;
  pin.style.visibility='';pin.classList.toggle('low',low);pin.style.left=r.left+r.width/2-o.left+S.scrollLeft+'px';pin.style.top=(low?r.bottom-r.top+y:y)+'px'};
 const settle=()=>{for(const t of[60,450,900,1700])setTimeout(place,t)};
 const off=()=>{who=null;flip=null;box.hidden=pin.hidden=true;box.textContent=pin.textContent='';clearInterval(turnT)};
 const meet=async n=>{who=n;const g=spot(n),i=map.querySelector(`.s[data-i="${g?.dataset.s||map.querySelector(`.p[data-n="${CSS.escape(n)}"]`)?.dataset.s}"]`),c=i?.getAttribute('fill')||'#ffd36b';box.style.setProperty('--c',c);pin.style.setProperty('--c',c);
  try{await fetch_()}catch{if(who===n)off();return}if(who!==n||I.hidden)return;
  const p=window.brightPeople[n],back=p?.[0]?emoji(p):`<span class="side back"><span class="pop br-non">${esc([...n.replace(/^[^\p{L}]+/u,'')][0]?.toUpperCase()||'?')}</span></span>`,name=p?.[4]||n,face=()=>window.brightFaces?.svg(name);
  const front=f=>`<span class="side front">${f}</span>`,f=face();
  box.innerHTML=`<button type="button"><span class="flip">${f?front(f)+back:back}</span></button>${p?.[3]?`<p>${esc(p[3])}</p>`:''}`;const b=box.firstChild;flip=b.firstChild;b.onclick=e=>{e.stopPropagation();if(flip.children.length>1){turn();wait()}else{const h=flip.innerHTML;flip.innerHTML=h}};
  const label=()=>b.setAttribute('aria-label',flip.children.length>1?'Turn the picture over':'Play the picture again');label();box.hidden=false;
  pin.innerHTML=`<span class="flip">${f?front(f):back}</span>`;pin.hidden=false;place();settle();wait();
  // the portraits are the big file. Until they're here the emoji holds the place, and then the coin turns over
  if(!f)load('faces.js').then(()=>{const f=face();if(who!==n||!f||!flip)return;flip.insertAdjacentHTML('afterbegin',front(f));flip.classList.add('over');label();turn();wait();pin.firstChild.innerHTML=front(f)}).catch(()=>{})};
 document.addEventListener('view',e=>{const k=e.detail||'';if(k.startsWith('p:')){if(k.slice(2)!==who||box.hidden)meet(k.slice(2));else settle()}else off()});
 new MutationObserver(()=>{if(I.hidden)off()}).observe(I,{attributeFilter:['hidden']});
 new ResizeObserver(place).observe(map);new MutationObserver(settle).observe(map,{attributeFilter:['class','viewBox']});
 // they blink, each in its own time, and now and then light catches somebody's glasses
 const wink=(e,twice)=>{e.classList.add('shut');setTimeout(()=>{e.classList.remove('shut');if(twice)setTimeout(wink,160,e)},130)};
 const blink=()=>{if(who&&!calm.matches&&!document.hidden){for(const e of document.querySelectorAll('.br-coin .ey'))wink(e,Math.random()<.15);if(Math.random()<.3)for(const e of document.querySelectorAll('.br-coin .gl')){e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1000)}}setTimeout(blink,1800+Math.random()**2*6000)};blink()}
}
