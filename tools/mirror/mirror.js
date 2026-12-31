// The mirrored map: Latin America on the left, China on the right. It's the same drawing, not a second one.
// Streams and borders are flipped, words and pictures are moved to the places in AT, and everything since 1990 is a plain mirror image.
// So whatever works on the usual map works here too. The list of what changes is made the first time it's asked for
const MIR=(()=>{const AT=/*LAYOUT*/;
 const X=v=>+(W-v).toFixed(2),R2=v=>+v.toFixed(2);let on=false,list=null;
 // a path as its mirror image, steps from one point to the next included
 const flip=d=>{let o='';for(const[,c,a]of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)){const v=(a.match(/-?\d*\.?\d+(?:e-?\d+)?/g)||[]).map(Number),C=c.toUpperCase(),f=c===C?X:n=>R2(-n);
  o+=c+(C==='H'?v.map(f):C==='V'||C==='Z'?v:C==='A'?v.map((n,i)=>i%7===4?1-n:i%7===5?f(n):n):v.map((n,i)=>i%2?n:f(n))).join(' ')}return o};
 // how far a picture or a sign stands from its usual place
 const shift=g=>{if(!on)return[0,0];const m=/^translate\(([-\d.]+) ([-\d.]+)\)/.exec(g.getAttribute('transform')||'');return m?[+m[1],+m[2]]:[0,0]};
 // everything that changes: [what, which attribute, as it is on the usual map, as it is here]
 const make=()=>{const near=(k,x,y)=>{const[a,b]=AT.nudge[k]||[0,0];return[X(x)+a,y+b]},L=[],set=(e,a,v)=>L.push([e,a,e.getAttribute(a),v===null?v:String(v)]),n=(e,a)=>+e.getAttribute(a),
  move=(g,x,y)=>{const t=g.getAttribute('transform');set(g,'transform',`translate(${R2(x)} ${R2(y)})${t?' '+t:''}`)};
  for(const e of svg.children){const c=e.classList,d=e.dataset;
   if(e.matches('path.s,path.bd,path.nt'))set(e,'d',flip(e.getAttribute('d')));
   else if(c.contains('p')||c.contains('name')){const T=[...e.querySelectorAll('text')],at=(c.contains('p')?AT.names[d.n]:AT.labels[d.l]),x=n(T[0],'x'),y=n(T[0],'y'),[x1,y1]=at||near(d.n,x,y);
    for(const t of T){set(t,'x',R2(n(t,'x')+x1-x));set(t,'y',R2(n(t,'y')+y1-y))}}
   else if(c.contains('ic')){const r=e.firstElementChild,x=n(r,'x')+n(r,'width')/2,y=n(r,'y')+n(r,'height')/2,at=AT.pictures[d.t]||near(d.t,x,y);move(e,at[0]-x,at[1]-y)}
   else if(c.contains('way')){const[,x,y]=/translate\(([-\d.]+) ([-\d.]+)/.exec(e.getAttribute('transform'));move(e,AT.way[0]-x,AT.way[1]-y)}
   else if(c.contains('vc')){const q=e.querySelector('circle'),[x,y]=AT.vienna,p=e.querySelector('path'),dx=x-n(q,'cx'),dy=y-n(q,'cy');set(q,'cx',x);set(q,'cy',y);set(p,'d',p.getAttribute('d').replace(/^M([-\d.]+) ([-\d.]+)/,(m,a,b)=>`M${R2(+a+dx)} ${R2(+b+dy)}`))}
   else if(c.contains('ld')){const[x,y]=AT.moments[d.m],q=e.querySelector('circle');for(const p of e.querySelectorAll('path'))set(p,'d',`M${x} ${y}H${W}`);set(q,'cx',x);set(q,'cy',y)}
   else if(c.contains('an')){for(const p of e.querySelectorAll('path'))set(p,'d',AT.arrows[d.t||d.w]||flip(p.getAttribute('d')))}
   // a long bar for an age: its line, what stands at either end, and its title
   else if(c.contains('axl')){const b=AT.bars[d.t],t=e.querySelector('text'),r=e.querySelector('rect'),P=[...e.querySelectorAll('path')].filter(p=>/^M[-\d.]+ [-\d.]+H[-\d.]+$/.test(p.getAttribute('d'))),[,x1,,x2]=/^M([-\d.]+) ([-\d.]+)H([-\d.]+)$/.exec(P[0].getAttribute('d')).map(Number);
    for(const p of P)set(p,'d',`M${b.x1} ${b.y}H${b.x2}`);
    for(const g of e.querySelectorAll('g[transform^=translate]')){const x=+/\(([-\d.]+)/.exec(g.getAttribute('transform'))[1];set(g,'transform',`translate(${R2(x<(x1+x2)/2?x+b.x1-x1:x+b.x2-x2)} ${b.y})`)}
    set(r,'x',R2(n(r,'x')+b.titleX-n(t,'x')));set(r,'y',R2(n(r,'y')+b.titleY-n(t,'y')));set(t,'x',b.titleX);set(t,'y',b.titleY)}
   // the linguistic turn: the arrow is flipped, and its words are set along it again so that they can be read
   else if(c.contains('trn')){const r=e.querySelector('rect'),[a,b,k]=e.querySelectorAll('path');set(r,'x',X(n(r,'x')+n(r,'width')));set(a,'d',flip(a.getAttribute('d')));set(b,'d',flip(b.getAttribute('d')));set(k,'d','M804 3203V2985A64 64 0 0 1 868 2921H952');set(e.querySelector('textPath'),'startOffset','254.5')}
   // the mountains keep their light on the same side: each height is slid across to the border where it is now
   else if(d.t==='divide'){const{y0,st,x:E}=AT.divide,edge=y=>{const i=Math.max(0,Math.min(E.length-1.001,(y-y0)/st)),j=Math.floor(i);return E[j]+(E[j+1]-E[j])*(i-j)},slide=q=>q.replace(/([ML])([-\d.]+)[ ,]([-\d.]+)/g,(m,k,x,y)=>`${k}${(+x+W-2*edge(+y)).toFixed(1)} ${y}`);
    for(const p of e.querySelectorAll('path'))set(p,'d',p.matches('.mhit,.ms,.mh,.mc,.ml')?slide(p.getAttribute('d')):flip(p.getAttribute('d')))}}
  // where the light falls when an age or the circle is picked, and where each moment's line starts
  const[vx,vy]=AT.vienna,H=[['vienna',`M${vx-125} ${vy}a125 125 0 1 0 250 0a125 125 0 1 0 -250 0Z`],['lumieres',flip(HOLE.lumieres)],['dark',flip(HOLE.dark)]].map(([k,v])=>[HOLE,k,HOLE[k],v]),M=C.flatMap((c,i)=>[[c,3,c[3],AT.moments[i][0]],[c,4,c[4],AT.moments[i][1]]]);
  return{L,V:[...H,...M]}};
 // an opened stream, turned the same way: its schools run from right to left
 const turned=new Map(),turn=d=>{if(!on)return d;let t=turned.get(d);if(t)return t;const N=d.bands.length-1,f=A=>A.map(X),B=[...d.X].reverse().map(f);
  t={...d,X:B,LE:B.slice(0,-1),RE:B.slice(1),bands:[...d.bands].reverse(),shade:[...d.shade].reverse(),nl:f(d.nr),nr:f(d.nl),focus:X(d.focus),tails:d.tails.map(([b,...r])=>[N-b,...r]),
   items:d.items.map(q=>{q=[...q];q[2]=X(q[2]);q[5]=N-q[5];if(q[0]===2){const g=svg.querySelector(`:is(.ic,.dv)[data-t="${q[1]}"]`),[x,y]=g?shift(g):[0,0];q[8]+=x;q[9]+=y}return q})};turned.set(d,t);return t};
 SUB.turn=turn;SUB.nth=(i,n)=>on?n-1-i:i;
 const b=$('mir'),face=()=>{b.setAttribute('aria-pressed',on);b.setAttribute('aria-label','Mirrored map');b.title=on?'Back to the usual map':'Turn the map round: Latin America on the left, China on the right';document.documentElement.classList.toggle('mirrored',on)};
 // the address remembers it, so a reload or a shared link opens the same map
 const note=()=>{try{const u=new URL(location.href);if(on)u.searchParams.set('mirrored','');else u.searchParams.delete('mirrored');u.search=u.search.replace(/=(?=&|$)/g,'');history.replaceState(history.state,'',u)}catch{}};
 const put=v=>{on=v;list??=make();const i=v?3:2;for(const q of list.L)q[i]===null?q[0].removeAttribute(q[1]):q[0].setAttribute(q[1],q[i]);for(const q of list.V)q[0][q[1]]=q[i];
  ORD.sort((a,b)=>C[a][4]-C[b][4]);BX.clear();cutAt='';GM=null;BD.again();face()};
 // what's open stays open, and what was in the middle of the screen stays there
 const flipTo=v=>{if(v===on)return;const shown=!$('info').hidden,redo=shown||SUB.on?trail.redo():null;SUB.fast=true;try{clear()}finally{SUB.fast=false}motion.still();
  const z=$('scroll'),r=svg.getBoundingClientRect(),q=z.getBoundingClientRect(),c=(q.left+z.clientWidth/2-r.left)/K;put(v);size();z.scrollLeft+=(W-2*c)*K;note();
  // the box goes over to the other half, since what it left clear is there now
  if(DK.on){DK.side=DK.side==='l'?'r':'l';dress()}
  if(redo){redo();if(!shown)$('info').hidden=true}
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)svg.animate([{opacity:.12},{opacity:1}],{duration:380,easing:'ease-out'});gone()};
 b.onclick=()=>flipTo(!on);
 if(/[?&]mirrored\b/.test(location.search)&&!/[?&]poster\b/.test(location.search)&&location.hash!=='#poster')put(true);else face();
 return{get on(){return on},flipTo,shift}})();
