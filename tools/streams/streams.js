// Tap a stream and it opens. The older ones open into their schools, and the names slide sideways into their school and stay at their dates.
// The others open as one band, a little wider, with everybody and every picture that the plain map leaves out ("solo").
// Everything here sits on its own layer, over the map
{const DATA=/*DATA*/,PER=/*PERIODS*/,TXT={Korea:'Korean Confucians took Zhu Xi as far as he would go, and argued for generations about principle and feeling. Long before them, monks like Wŏnhyo and Chinul had tried to bring the quarrelling schools of Buddhism together.',Japan:'Zhu Xi’s philosophy came with official approval. Itō Jinsai and Ogyū Sorai answered it by going back to the oldest texts. Beside them runs Japan’s Buddhism, and in the 20th century the Kyoto School, which grew up next to it.',
 'Chinese Buddhism':'Buddhism came from India and Central Asia, and in China it became something new. For centuries it was the philosophy that Confucians had to answer.',
 'Indian Buddhism':'India’s Buddhists denied that there’s a lasting self, and argued about it with everyone else here for more than a thousand years. Nyāya and Mīmāṃsā sharpened their logic against them.',
 'Islam in India':'Muslim thinkers from the Mughal court to Lahore under the British. They asked how one God stands towards India’s many paths, and then towards modern science.',
 'Modern Chinese Buddhism':'Early in the 20th century, monks and scholars in China went back to Buddhism for something the modern world was missing. Some stayed, like Taixu. Xiong Shili took what he’d learned there back to Confucius.',Reform:'In 1898 a group of scholars tried to remake China through its young emperor. It lasted 103 days. The generation after them asked for science, democracy and plain speech.','On their own':'They don’t belong to any of the schools here.',
 'Early Buddhism':'The Buddha is said to have taught for forty-five years, and he wrote nothing down. His followers argued over what he’d meant, and the schools here grew out of that.',
 'Chan and Zen':'Sit, look into your own nature, and don’t lean on words. Chan began in China, and went on to Korea, Japan, where it’s called Zen, and Vietnam.',
 'Tiantai and Nichiren':'Both put the Lotus Sutra above every other text. Saichō brought Tiantai from China to Japan. Nichiren trained in it, and then said that chanting the sutra’s title was enough.',
 'Theistic Vedānta':'God and the self aren’t simply one, these thinkers told the followers of Śaṅkara. You can only love God if there are two of you.',
 'Sāṃkhya and Yoga':'Sāṃkhya says that we suffer because we mix up consciousness and nature. Yoga sets out how to still the mind until you can tell them apart.',
 'Bhakti and Sikhism':'Love of God before learning, birth or ritual. Kabir sang of it. Guru Nanak founded the Sikh faith on one God, honest work, and food for whoever comes.',
 'Reform and freedom':'What would a free India owe its women, its poor and its lowest castes? Ramabai, Gandhi, Ambedkar and M. N. Roy gave very different answers.',
 'Sunni kalām':'Theology argued out by reason, in defence of what most Muslims believed. Al-Ashʿarī and al-Māturīdī founded the two schools that lasted.',
 'Andalusian falsafa':'Philosophy in Arabic in Muslim Spain and Morocco. Ibn Bājja and Ibn Ṭufayl wrote about the thinker who lives alone, and Averroes explained Aristotle line by line.',
 'Modern Jewish thought':'Mysticism, law and the living God, argued over in Jerusalem, Boston and New York.'},
 SHADE={other:['#fff 42%','#fff 0%','#000 10%','#fff 60%','#fff 20%'],china:['#fff 42%','#fff 0%','#e8963a 26%','#dba21f 48%','#fff 20%'],greek:['#fff 40%','#fff 0%','#8f7be6 30%','#4b73c8 42%','#fff 20%'],buddhism:['#fff 42%','#fff 0%','#ea7a35 38%','#f7dc62 50%','#fff 20%'],india:['#fff 42%','#fff 0%','#d6486a 24%','#f7b950 46%','#fff 20%'],islam:['#fff 42%','#fff 0%','#4a86d6 34%','#66c088 48%','#fff 20%']},
 mk=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p?.append(e);return e},calm=matchMedia('(prefers-reduced-motion:reduce)');
for(const k in DATA){const d=DATA[k];d.LE=d.X.slice(0,-1);d.RE=d.X.slice(1)}
let S=null,id=null,box_=null,spot_=null,veil_=null,people=new Map(),pics_=[],tails_=[],bands=[],before=null,anim=0,T_=0,mode_='',ending=null;
const pill=document.createElement('button');pill.id='whole';pill.type='button';pill.hidden=true;pill.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Whole map';pill.onclick=()=>{$('info').hidden=true;clear()};document.body.append(pill);
// each band's edges at a moment between shut (its share of the stream as it is) and open
const draw=t=>{T_=t;const st=S.st,n=S.nl.length;for(const b of bands){let L='',R='';for(let i=b.i0;i<=b.i1;i++){const l=S.LE[b.k][i],r=S.RE[b.k][i],a=S.LE[0][i],z=S.RE[bands.length-1][i],w=z-a||1,nl=S.nl[i],nw=S.nr[i]-nl,x=nl+(l-a)/w*nw,y=nl+(r-a)/w*nw,Y=i*st;L+=(L?'L':'M')+(x+(l-x)*t).toFixed(1)+' '+Y;R='L'+(y+(r-y)*t).toFixed(1)+' '+Y+R}b.p.setAttribute('d',L+R+'Z')}
 for(const q of[...people.values(),...pics_]){const x=q.x0+(q.x-q.x0)*t,y=q.y0+(q.y-q.y0)*t,z=q.z0+(q.z-q.z0)*t;q.g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(3)})`);q.g.style.opacity=q.quiet&&t<1?Math.max(0,t*1.6-.6):''}
 for(const q of labs){q.g.setAttribute('transform',`translate(${(q.dx*t).toFixed(1)} 0)`);q.g.style.opacity=q.quiet&&t<1?Math.max(0,t*1.6-.6):''}
 for(const b of bands)if(b.lab)b.lab.style.opacity=t<1?Math.max(0,t*2-1):'';for(const e of tails_)e.style.opacity=t<1?0:''};
const go=(to,ms,then)=>{cancelAnimationFrame(anim);if(calm.matches){draw(to);then?.();return}const from=T_;let t0=0;const f=t=>{t0=t0||t;const u=Math.min(1,(t-t0)/ms),e=u<.5?4*u**3:1-(2-2*u)**3/2;draw(from+(to-from)*e);if(u<1)anim=requestAnimationFrame(f);else{anim=0;then?.()}};anim=requestAnimationFrame(f)};
// a jump in zoom or place is drawn as one smooth move
const slide=(f,ms)=>{const a=svg.getBoundingClientRect();for(const m of svg.getAnimations())m.cancel();f();const b=svg.getBoundingClientRect();if(calm.matches||!a.width)return;const m=svg.animate([{transformOrigin:'0 0',transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:ms,easing:'cubic-bezier(.5,0,.2,1)'});m.onfinish=()=>{cutAt='';size();gone()}};
const at_=i=>Object.keys(L).find(n=>L[n][0]===i)||D[i].slice(0,D[i].indexOf('. '));
// where a picture's clear box is on the map: its middle and its size
const frame_=o=>{const b=o.firstElementChild,[x,y,w,h]=['x','y','width','height'].map(k=>+b.getAttribute(k)),T=o.transform.baseVal;let m=svg.createSVGMatrix();for(let i=0;i<T.numberOfItems;i++)m=m.multiply(T.getItem(i).matrix);const p=svg.createSVGPoint();p.x=x+w/2;p.y=y+h/2;const q=p.matrixTransform(m);return{x:q.x,y:q.y,w:w*Math.hypot(m.a,m.b),h:h*Math.hypot(m.a,m.b)}};
// a stream with no schools of its own to show, worked out from the map as it is now, mirrored or not: the same places, spread a little wider
const SPREAD=w=>w*.28+Math.min(w*.4,60),solo=k=>{const st=16,n=Math.ceil(4398/st)+1,nl=Array(n).fill(null),nr=Array(n).fill(null);let x=0,y=0,px=0,py=0;
 const edge=(a,b,c,d)=>{if(b>d)[a,b,c,d]=[c,d,a,b];for(let i=Math.max(0,Math.ceil(b/st));i<n&&i*st<=d;i++){const v=d-b<.01?a:a+(c-a)*(i*st-b)/(d-b);nl[i]=nl[i]===null?v:Math.min(nl[i],v);nr[i]=nr[i]===null?v:Math.max(nr[i],v)}};
 for(const[,c,a]of svg.querySelector(`.s[data-i="${k}"]:not(.lt)`).getAttribute('d').matchAll(/([MLml])([^MLml]*)/g)){const v=(a.match(/-?\d*\.?\d+(?:e-?\d+)?/g)||[]).map(Number);for(let i=0;i+1<v.length;i+=2){px=x;py=y;if(c<'a'){x=v[i];y=v[i+1]}else{x+=v[i];y+=v[i+1]}if(i||c.toUpperCase()==='L')edge(px,py,x,y)}}
 let a=nl.findIndex(v=>v!==null),z=n-1;while(nl[z]===null)z--;for(let i=0;i<n;i++)if(i<a||i>z){const j=i<a?a:z;nl[i]=nr[i]=(nl[j]+nr[j])/2}
 const lo=[],hi=[];for(let i=0;i<n;i++){const w=nr[i]-nl[i],e=SPREAD(w)/2;let l=nl[i]-e,r=nr[i]+e;const o=Math.max(0,4-l)-Math.max(0,r-(W-4));l+=o;r+=o;if(nl[i]<6)l=nl[i];if(nr[i]>W-6)r=nr[i];lo.push(l);hi.push(r)}
 const mix=(A,y)=>{const t=Math.max(0,Math.min(n-1.001,y/st)),i=Math.floor(t);return A[i]+(A[i+1]-A[i])*(t-i)},to=(x,y)=>{const l=mix(nl,y),r=mix(nr,y),L_=mix(lo,y),R_=mix(hi,y);return r-l<1?(L_+R_)/2:L_+(x-l)/(r-l)*(R_-L_)};
 // the people in the Vienna Circle stay inside it
 const vc=svg.querySelector(`.vc[data-s="${k}"]`),q=vc?.querySelector('circle'),cx=q&&+q.getAttribute('cx'),cy=q&&+q.getAttribute('cy'),off=q?to(cx,cy)-cx:0,items=[];
 for(const o of svg.querySelectorAll(`.p[data-s="${k}"]:not(.l9)`)){const T=[...o.querySelectorAll('text')],X=+T[0].getAttribute('x'),y0=+T[0].getAttribute('y'),y1=+T[T.length-1].getAttribute('y'),f=parseFloat(getComputedStyle(T[0]).fontSize),Y=(y0+y1)/2-.26*f;items.push([1,o.dataset.n,q&&Math.hypot(X-cx,Y-cy)<+q.getAttribute('r')?X+off:to(X,Y),Y,f,0,0,0])}
 for(const o of svg.querySelectorAll(`:is(.ic,.dv.way)[data-s="${k}"]:not(.l9,.lt)`)){const b=frame_(o);items.push([2,o.dataset.t,to(b.x,b.y),b.y,1,0,b.w,b.h,b.x,b.y])}
 if(vc)items.push([6,'',cx+off,cy,1,0,2*q.getAttribute('r'),2*q.getAttribute('r'),cx,cy]);
 for(const o of svg.querySelectorAll(`.name[data-s="${k}"]:not(.l9)`)){const T=[...o.querySelectorAll('text:not(.br-sh)')],X=+T[0].getAttribute('x'),y0=+T[0].getAttribute('y'),y1=+T[T.length-1].getAttribute('y');items.push([5,o.dataset.l,to(X,(y0+y1)/2),0,1,0,0,0,X])}
 const top=Math.min(...items.filter(q=>q[0]<3).map(q=>q[3]-20))-40,mid=items.filter(q=>q[0]===1).map(q=>q[2]).sort((a,b)=>a-b);
 return{solo:true,label:at_(k),st,focus:mid[mid.length>>1],top:top>200?top:0,shade:[1],bands:[['','']],nl,nr,X:[lo,hi],LE:[lo],RE:[hi],items,tails:[]}};
const OPENS=new Set([...svg.querySelectorAll('.s:not(.lt)')].map(s=>s.dataset.i));let labs=[];
// on the mirrored map the same schools run from right to left (tools/mirror)
const build=k=>{id=k;S=!DATA[k]?solo(k):SUB.turn?SUB.turn(DATA[k]):DATA[k];const org=svg.querySelector(`.s[data-i="${k}"]`),c=org.dataset.i;box_=mk('g',{id:'sub','data-of':k});const G=mk('g',{class:'bands'},box_);
 bands=S.bands.map(([lab,sch],i)=>{const n=S.LE[i].length;let i0=0,i1=n-1;while(i0<n&&S.RE[i][i0]-S.LE[i][i0]<.4)i0++;while(i1>i0&&S.RE[i][i1]-S.LE[i][i1]<.4)i1--;const p=mk('path',{class:'band'},G);p.style.setProperty('--f',`color-mix(in oklab,${org.getAttribute('fill')},${(SHADE[k]||SHADE.other)[S.shade[i]]})`);p.dataset.b=i;return{k:i,lab:null,name:lab,sch,gi:sch?NM.indexOf('@'+sch):-1,p,i0:Math.max(0,i0-1),i1:Math.min(n-1,i1+1),M:[]}});
 spot_=mk('g',{class:'lines'},box_);const N=mk('g',{class:'who'},box_);people=new Map();pics_=[];tails_=[];labs=[];
 for(const[t,n,x,y,z,b,w,h,px,py]of S.items){
  // a school's name inside a stream that doesn't split, and the Vienna Circle: copies, moved sideways
  if(t===5||t===6){const o=t===6?svg.querySelector('.vc'):[...svg.querySelectorAll('.name')].find(g=>g.dataset.l===n),g=mk('g',{class:t===6?'qv vc':'blab own_',role:'button',tabindex:-1,'aria-label':o.getAttribute('aria-label')||n},N),own=L[n]?.[0]===k;if(t===5){g.dataset.lab=n;const c=getComputedStyle(o);g.style.fontSize=c.fontSize}
   for(const e of o.children){if(e.matches('.br-sh'))continue;const u=e.cloneNode(true);u.removeAttribute('id');g.append(u)}labs.push({n,g,gi:t===5?NM.indexOf('@'+n):-1,o,own,dx:x-px,quiet:!seen(o)});continue}
  if(t===3){const g=mk('g',{class:'blab','data-b':b},N),e=mk('text',{x,y:y+.27*z},g);e.textContent=n;e.style.fontSize=z+'px';if(z<24)g.classList.add('own');bands[b].lab=g;bands[b].box={x:x-w/2,y:y-h/2,width:w,height:h};continue}
  if(t===2){const o=svg.querySelector(`:is(.ic,.dv)[data-t="${n}"]`);if(!o)continue;const g=mk('g',{class:'qi','data-b':b,'data-pic':n,tabindex:-1,role:'button','aria-label':o.getAttribute('aria-label')||''},N),i=mk('g',{transform:`translate(${-px} ${-py}) ${o.getAttribute('transform')||''}`},g);i.style.cssText=o.style.cssText;if(o.matches('.way'))i.setAttribute('class','way');for(const e of o.children)i.append(e.cloneNode(true));pics_.push({n,g,b,x0:px,y0:py,z0:1,x,y,z,w,h,quiet:!seen(o)});continue}
  const o=NM.includes(n)&&el(NM.indexOf(n));if(!o)continue;const q=[...o.querySelectorAll('text')],cs=getComputedStyle(q[0]),f=parseFloat(cs.fontSize),from=t===4?o.dataset.s:null,g=mk('g',{class:from?'q from':'q','data-b':b,'data-who':n,tabindex:-1,role:'button','aria-label':from?n+', at home in '+at_(from):n},N),ys=q.map(e=>+e.getAttribute('y')),X=+q[0].getAttribute('x'),cy=(ys[0]+ys[ys.length-1])/2-.26*f,quiet=!seen(o);
  // a guest stands on a patch of their own stream's colour
  if(from){const W=w*f/z,Q=h*f/z;mk('rect',{x:-W/2,y:-Q/2,width:W,height:Q,rx:Q*.42},g).style.cssText=`--h:${svg.querySelector(`.s[data-i="${from}"]`).getAttribute('fill')};stroke-width:${(1.8*f/z).toFixed(2)}`}
  for(const e of q){const u=mk('text',{x:+e.getAttribute('x')-X,y:+e.getAttribute('y')-cy},g);u.textContent=e.textContent;u.style.fontSize=f+'px';u.style.fontWeight=cs.fontWeight}
  people.set(n,{n,i:NM.indexOf(n),g,b,x0:X,y0:cy,z0:1,x,y,z:z/f,w,h,quiet,from});bands[b].M.push(n)}
 // the name again, small, down the middle of a long empty stretch
 S.tails.forEach(([b,y],j)=>{const n=bands[b].name,l=n.length*5.4+30,p=mk('path',{id:'tl'+j,fill:'none'},N);let d='';for(let i=Math.max(0,Math.floor((y-l)/S.st));i<=Math.min(S.nl.length-1,Math.ceil((y+l)/S.st));i++)d+=(d?'L':'M')+((S.LE[b][i]+S.RE[b][i])/2-5.5).toFixed(1)+' '+i*S.st;p.setAttribute('d',d);const t=mk('text',{class:'tail','data-b':b},N),q=mk('textPath',{href:'#tl'+j,startOffset:'50%'},t);q.textContent=n;tails_.push(t)});
 for(const e of N.querySelectorAll('.blab'))N.append(e)};
// sizes that only the page itself knows, once the layer is in the map
const size_=()=>{if(!S.solo)return;const R=[...people.values()].map(p=>[p,p.g.getBBox()]),Q=labs.map(q=>[q,q.g.getBBox()]);for(const[p,b]of R){p.w=b.width;p.h=b.height*.8}for(const[q,b]of Q)q.box={x:b.x+q.dx,y:b.y,width:b.width,height:b.height};
 // spreading moves two neighbours by different amounts where the stream is slanted, so whoever touches now steps aside, but stays at their date.
 // Where there's no room to the side, a picture may move up or down, and as a last resort it gets smaller, and a name may move too, by a few years
 const row=(E,y)=>E[Math.max(0,Math.min(S.nl.length-1,Math.round(y/S.st)))],vc=S.items.find(q=>q[0]===6),V=[...people.values(),...pics_].map(q=>({q,y:q.y,w:q.w,h:q.h,x:q.x,slip:people.has(q.n)?12:90,pin:!!vc&&people.has(q.n)&&Math.hypot(q.x-vc[2],q.y-vc[3])<vc[6]/2}));
 if(vc)V.push({y:vc[3],w:vc[6],h:vc[7],x:vc[2],pin:true,ring:true});for(const q of labs)if(q.box)V.push({lab:q,y:q.box.y+q.box.height/2,w:q.box.width,h:q.box.height*.8,x:q.box.x+q.box.width/2});
 for(const n of V){n.x0=n.x;n.y0=n.y}for(let t=0;t<200;t++){let hit=false;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const a=V[i],b=V[j];if(a.pin&&b.pin||Math.abs(a.y-b.y)>(a.h+b.h)/2-3)continue;const wide=(n,o)=>n.ring?2*Math.sqrt(Math.max(0,n.w*n.w/4-Math.max(0,Math.abs(n.y-o.y)-o.h/2)**2)):n.w,over=(wide(a,b)+wide(b,a))/2+2-Math.abs(a.x-b.x);if(over<=1)continue;if(t>110)for(const n of[a,b])if(n.slip>12&&!n.cut){n.cut=true;n.w*=.76;n.h*=.76}const up=(a.h+b.h)/2-Math.abs(a.y-b.y),go=[a,b].filter(n=>n.slip&&!n.pin&&(t>40&&n.slip>12||t>110)).sort((m,n)=>n.slip-m.slip)[0];if(go&&up<over){const o=go===a?b:a,y=go.y;go.y=Math.max(go.y0-go.slip,Math.min(go.y0+go.slip,y+(y<o.y?-1:1)*up));if(go.y!==y){hit=true;continue}}const d=(a.x<b.x?-1:1)*over*(a.pin||b.pin?1:.5);if(!a.pin)a.x+=d;if(!b.pin)b.x-=d;hit=true}
  for(const n of V)if(!n.pin){const l=Math.max(row(S.LE[0],n.y-n.h/2),row(S.LE[0],n.y+n.h/2))+4+n.w/2,r=Math.min(row(S.RE[0],n.y-n.h/2),row(S.RE[0],n.y+n.h/2))-4-n.w/2;n.x=l>r?(l+r)/2:Math.max(l,Math.min(r,n.x))}if(!hit)break}
 for(const n of V)if(n.lab){n.lab.dx+=n.x-n.x0;n.lab.box.x+=n.x-n.x0}else if(n.q){n.q.x=n.x;n.q.y=n.y;if(n.cut){n.q.z*=.76;n.q.w=n.w;n.q.h=n.h}}
 // the small print and the small pictures grow into the room there is now, or a step to the side of where they were
 const box=(q,x,k)=>({l:x-q.w*k/2,r:x+q.w*k/2,t:q.y-q.h*k/2,b:q.y+q.h*k/2}),all_=[...people.values(),...pics_].map(q=>[q,box(q,q.x,1)]);for(const q of labs)all_.push([q,{l:q.box.x,r:q.box.x+q.box.width,t:q.box.y+2,b:q.box.y+q.box.height-2}]);
 const inside=b=>[b.t,(b.t+b.b)/2,b.b].every(y=>{const i=Math.max(0,Math.min(S.nl.length-1,Math.round(y/S.st)));return b.l>S.LE[0][i]+3&&b.r<S.RE[0][i]-3}),meets=(a,b)=>a.l<b.r+2&&b.l<a.r+2&&a.t<b.b&&b.t<a.b;
 for(const e of all_){const q=e[0],pic=q.x0!==undefined&&!people.has(q.n);if(pic?q.w>50:!q.g||q.h>14||q.x0===undefined)continue;
  grow:for(const k of pic?[1.6,1.4,1.2]:[1.75,1.5,1.25,1.1])for(const d of[0,8,-8,16,-16,28,-28,42,-42]){const b=box(q,q.x+d,k);if(!inside(b)||all_.some(o=>o!==e&&meets(o[1],b)))continue;q.x+=d;q.z*=k;q.w*=k;q.h*=k;e[1]=b;break grow}}
 S.items.forEach(q=>{const p=q[0]===1&&people.get(q[1]);if(p)q[6]=p.w})};
// the lines are the map's own. While a stream is open they start from where its people are now
const pins=on=>{BX.clear();if(!on)return;for(const p of people.values())BX.set(p.i,{x:p.x-p.w/2,y:p.y-p.h/2,width:p.w,height:p.h});for(const b of[...bands,...labs])if(b.gi>=0&&b.box)BX.set(b.gi,b.box)};
const bandOf=i=>[...bands,...labs].find(b=>b.gi===i&&b.box);
const under=(x,y)=>{const i=Math.round(y/S.st);return i>=0&&i<S.nl.length&&S.RE[bands.length-1][i]-S.LE[0][i]>2&&x>S.LE[0][i]-20&&x<S.RE[bands.length-1][i]+20};
// someone from another stream whom the open one covers stands just outside it for now, at the same date
let guests=[];
const usher=me=>{for(const g of guests)g.g.remove();guests=[];svg.querySelectorAll('.moved').forEach(e=>e.classList.remove('moved'));if(me===undefined)return;const last_=bands.length-1,put=[];
 for(const e of E){if(e[0]!==me&&e[2]!==me)continue;const o=e[0]===me?e[2]:e[0];if(people.has(NM[o])||vie(o)||bandOf(o)||!vis(o)&&!grp(o)||guests.some(g=>g.o===o))continue;const n=el(o);if(!n||n.classList.contains('tucked'))continue;const b=n.getBBox();if(!b.width)continue;
  let lo=1e9,hi=-1;for(let y=b.y-4;y<=b.y+b.height+4;y+=6){const i=Math.round(y/S.st);if(i>=0&&i<S.nl.length&&S.RE[last_][i]-S.LE[0][i]>2){lo=Math.min(lo,S.LE[0][i]);hi=Math.max(hi,S.RE[last_][i])}}
  if(hi<0||b.x>hi+4||b.x+b.width<lo-4)continue;
  const c=b.x+b.width/2,at=[lo-16-b.width,hi+16].filter(x=>x>8&&x+b.width<2832).sort((p,q)=>Math.abs(p-b.x)-Math.abs(q-b.x))[0];if(at===undefined)continue;
  const left=at<c,nb={x:at,y:b.y,width:b.width,height:b.height};
  for(let t=0;t<12;t++){const k=put.find(p=>nb.x<p.x+p.width+10&&p.x<nb.x+nb.width+10&&nb.y<p.y+p.height&&p.y<nb.y+nb.height);if(!k)break;nb.y=k.y+k.height+2}
  put.push(nb);BX.set(o,nb);const g=mk('g',{class:'q to guest'+(grp(o)?' sch':''),'data-go':o,role:'button',tabindex:-1,'aria-label':NM[o].replace('@','')}),i=mk('g',{transform:`translate(${nb.x-b.x} ${nb.y-b.y})`},g);
  for(const t of n.querySelectorAll('text')){const u=mk('text',{x:t.getAttribute('x'),y:t.getAttribute('y')},i),s=getComputedStyle(t);u.textContent=t.textContent;u.style.fontSize=s.fontSize;u.style.fontWeight=s.fontWeight;u.style.textAnchor=s.textAnchor}
  guests.push({o,g,n})}};
// bring the look of this layer into step with whatever the map has just lit
const sync=()=>{if(!box_)return;const v=lk.querySelector('.veil');if(v){v.setAttribute('d',v.getAttribute('d').replace(/Z.*$/,'Z'));veil_.replaceChildren(v)}
 for(const p of people.values()){const c=el(p.i).classList;for(const k of['to','on','hot'])p.g.classList.toggle(k,mode_==='who'&&c.contains(k))}
 for(const g of guests){g.g.classList.toggle('hot',g.n.classList.contains('hot'));if(!g.g.parentNode){box_.querySelector('.who').append(g.g);g.n.classList.add('moved')}}
 for(const g of lk.querySelectorAll('g[data-j]')){const e=E[g.dataset.j],o=[e[0],e[2]].find(i=>!people.has(NM[i])),b=o!==undefined&&edge(o);g.style.display=b&&!guests.some(q=>q.o===o)&&!bandOf(o)&&(el(o)?.classList.contains('tucked')||under(b.x+b.width/2,b.y+b.height/2))?'none':''}
 for(const a of lk.querySelectorAll(':scope>path.a'))a.remove();
 for(const b of bands)b.lab?.classList.toggle('to',mode_==='who'&&b.gi>=0&&el(b.gi)?.classList.contains('to'));for(const q of labs)q.g.classList.toggle('to',mode_==='who'&&(q.o===last||q.gi>=0&&!!el(q.gi)?.classList.contains('to')))};
const look=(m,b)=>{mode_=m;box_.classList.toggle('dimmed',m==='who');box_.classList.toggle('one',m==='band');box_.classList.toggle('per',m==='per');for(const x of box_.querySelectorAll('.lit'))x.classList.remove('lit');if(m==='band')for(const x of box_.querySelectorAll(`[data-b="${b}"]`))x.classList.add('lit');
 if(m!=='per'){at=-1;mark_()}};
const held=(f,me)=>{SUB.hold=true;try{clear();pins(true);usher(me);f()}finally{SUB.hold=false}sync()};
const back_=c=>chips(cat(c,'','Part of'),[[S.label,()=>home()]]);
// the periods as a list, for the box
const eras=(L_,b)=>{if(!L_?.length)return null;const p=cat($('con'),'txt','Periods');chips(p,L_.map((q,i)=>[q[0],()=>era(b,i)]));return p};
const list=()=>{const c=$('con'),A=S.solo?labs.filter(q=>q.gi>=0||L[q.n]&&!q.own).map(q=>[q.n,()=>school(q.n)]):bands.filter(b=>b.sch).sort((a,b)=>a.i0-b.i0).map(b=>[b.name,()=>band(b.k)]),e=eras(PER[id]?.s,null);let p=null;if(A.length){p=cat(c,'txt',A.length>1?'Schools':'School');c.prepend(p);chips(p,A)}if(e)p?p.after(e):c.prepend(e);if(S.solo)return;
 const q=cat(c,'txt','On a patch of colour');q.append('People who belong here too, but are at home in another stream. The colour is that stream’s.');(e||p).after(q)};
// where a guest is at home: shut this stream and go there
const leave=f=>{SUB.fast=true;try{SUB.shut()}finally{SUB.fast=false}f()};
const homes=(c,b)=>{const G=new Map();for(const n of b.M){const p=people.get(n);if(p.from)G.set(p.from,[...G.get(p.from)||[],p])}
 for(const[k,A]of G)if(A.length===b.M.length&&A.length>3)chips(cat(c,'','At home in'),[[at_(k),()=>leave(()=>again_(k))]]);else chips(cat(c,'','At home in '+at_(k)),A.map(p=>[p.n,()=>who_1(p.n)]))};
// a school in a stream that doesn't split: its people light up where they are now
const school=n=>{const q=labs.find(q=>q.n===n);if(q.own){home();return}held(()=>{last=q.o;label(q.o);back_($('con'))});look('who');sync();PH()?glide(q.g):centre(q.g)};
const home=()=>{held(()=>{const g=[...svg.querySelectorAll('.name')].find(g=>L[g.dataset.l][0]===id);if(g){last=g;label(g)}else{last=svg.querySelector(`.s[data-i="${id}"]`);pick(id)}list()});periods(null);look('');if(!all)svg.classList.remove('x')};
const nth=i=>SUB.nth?SUB.nth(i,bands.length):i,band=i=>{const k=id,j=nth(i);band_(i);trail('k:'+k+':'+j,()=>{if(SUB.on!==k)again_(k);if(SUB.on===k)band(nth(j))})};
const band_=i=>{const b=bands[i],g=GS.find(g=>g[0]===b.sch),l=L[b.sch];held(()=>{last=b.lab;if(TXT[b.name])say(b.name,TXT[b.name]);else if(l)say(b.sch,l[1],l.slice(2));else say(b.sch,g[2]);const here=b.M.map(n=>NM.indexOf(n)),M=[...new Set([...b.sch&&(l?GR[b.sch]:g&&!TXT[b.name]&&g[3])||[],...here])],c=$('con');back_(c);homes(c,b);folk(M,c);const e=eras(PER[id]?.in?.[b.name],i);if(e)c.prepend(e);c.querySelector('details').open=true;veil()});periods(PER[id]?.in?.[b.name]?i:null);look('band',i);PH()?glide(b.lab):centre(b.lab)};
SUB.home=home;
// ---- periods. Lighter and darker bands across the open stream, or across one school that has periods of its own, and a column of tabs for them beside the dates
let of_=null,at=-1,tint=null;const col=document.createElement('div');col.id='pers';col.hidden=true;col.setAttribute('role','group');col.setAttribute('aria-label','Periods');$('scroll').before(col);
const eraL=b=>b===null?PER[id]?.s:PER[id]?.in?.[bands[b].name],mark_=()=>{[...col.children].forEach((e,i)=>e.setAttribute('aria-pressed',i===at));tint?.querySelectorAll('path').forEach((e,i)=>e.classList.toggle('on',i===at))};
// the tabs keep to the map's own scale
const rule=()=>{if(col.hidden)return;[...col.children].forEach(e=>{e.style.top=(e.y0*K).toFixed(1)+'px';e.style.height=((e.y1-e.y0)*K).toFixed(1)+'px'});
 clearTimeout(fitting);fitting=setTimeout(fits,140)};
let fitting=0;const fits=()=>{ // a short band gets smaller letters, down to where they can still be read
 for(const e of col.children){const t=e.firstChild;t.style.fontSize='';const f=parseFloat(getComputedStyle(t).fontSize);for(let z=f;z>9&&(t.scrollHeight>e.clientHeight+1||t.offsetWidth>e.clientWidth+1);)t.style.fontSize=(z-=1)+'px'}};new ResizeObserver(rule).observe(svg);
const extent=b=>{const A=b===null?S.LE[0]:S.LE[b],Z=b===null?S.RE[bands.length-1]:S.RE[b],I=S.nl.map((_,i)=>i).filter(i=>Z[i]-A[i]>2);return{t:Math.max(0,(I[0]-1)*S.st),u:Math.min(4398,(I.at(-1)+1)*S.st)}};
const periods=(b,now)=>{if(b===of_&&tint&&!now)return;of_=b;at=-1;tint?.remove();tint=null;const P_=eraL(b);col.hidden=!P_?.length;document.body.classList.toggle('pers',!col.hidden);col.textContent='';if(col.hidden)return;
 const A=b===null?S.LE[0]:S.LE[b],Z=b===null?S.RE[bands.length-1]:S.RE[b],fill=svg.querySelector(`.s[data-i="${id}"]`).getAttribute('fill');tint=mk('g',{class:'tint'});
 // each band is cut to the stream's own shape here, once, so nothing has to be clipped while the map moves
 const near=(E,y)=>{const t=Math.max(0,Math.min(E.length-1.001,y/S.st)),i=Math.floor(t);return E[i]+(E[i+1]-E[i])*(t-i)},cut=(y0,y1)=>{const Y=[y0];for(let y=(Math.floor(y0/S.st)+1)*S.st;y<y1;y+=S.st)Y.push(y);Y.push(y1);return'M'+Y.map(y=>near(A,y).toFixed(1)+' '+y.toFixed(1)).join('L')+'L'+Y.reverse().map(y=>near(Z,y).toFixed(1)+' '+y.toFixed(1)).join('L')+'Z'};
 const whole=extent(b);col.style.setProperty('--c',fill);
 P_.forEach((q,i)=>{const y0=Math.max(q[1],whole.t),y1=Math.min(q[2],whole.u);mk('path',{class:i%2?'pdk':'plt',d:y1>y0?cut(!i&&y0-whole.t<160?whole.t:y0,i===P_.length-1&&whole.u-y1<160?whole.u:y1):''},tint);
  const t=document.createElement('button');t.type='button';t.className=i%2?'pdk':'plt';t.y0=y0;t.y1=y1;t.title=q[0]+', '+q[3];t.innerHTML='<span></span>';t.firstChild.textContent=q[0];t.onclick=()=>at===i?b===null?home():band(nth(b)):era(b,i);col.append(t)});
 (box_.querySelector('.br-spots')||box_.querySelector('.bands')).after(tint);rule();mark_()};
const inEra=(b,q)=>[...people.values()].filter(p=>(b===null||p.b===b)&&p.y0>=q[1]&&p.y0<q[2]);
const era=(b,i)=>{if(!eraL(b)?.[i])return;const k=id,n=b===null?'':bands[b].name;era_(b,i);trail('k:'+k+':p'+n+':'+i,()=>{if(SUB.on!==k)again_(k);if(SUB.on===k)era(n?bands.findIndex(b=>b.name===n):null,i)})};
const era_=(b,i)=>{const L_=eraL(b),q=L_[i],M=inEra(b,q);periods(b);held(()=>{const s=q[5].split(':');last=null;say(q[0],q[4],s[0]==='s'?[s[1],s[2]]:undefined,0,q[3]);if(s[0]==='i')$('say').append(link('https://iep.utm.edu/'+s[1]+'/','Internet Encyclopedia of Philosophy'));const c=$('con');
  chips(cat(c,'','Part of'),b===null?[[S.label,()=>home()]]:[[bands[b].name,()=>band(nth(b))],[S.label,()=>home()]]);for(const[j,t]of[[i-1,'Before this'],[i+1,'After this']])if(L_[j])chips(cat(c,'',t),[[L_[j][0],()=>era(b,j)]]);folk(M.map(p=>p.i),c);const d=c.querySelector('details');d.open=true;c.append(d);veil()});
 look('per');at=i;mark_();const X_=new Set(M);for(const p of X_)p.g.classList.add('lit');for(const l of[...labs,...bands.map(o=>({g:o.lab,box:o.box,b:o.k}))]){const y=l.box&&l.box.y+l.box.height/2;if(l.g&&y>=q[1]&&y<q[2]&&(b===null||l.b===b))l.g.classList.add('lit')}for(const l of labs)if(l.g.matches('.qv')&&S.items.some(o=>o[0]===6&&o[3]>=q[1]&&o[3]<q[2]))l.g.classList.add('lit');for(const p of pics_)if((b===null||p.b===b)&&p.y>=q[1]&&p.y<q[2])p.g.classList.add('lit');const r=tint.querySelectorAll('path')[i];PH()?glide(r):centre(r)};
const who_1=n=>{const p=people.get(n);if(DET(p.i)&&!all){layers(true,late);SUB.det=true}pins(true);held(()=>{last=el(p.i);person(last);el(p.i).classList.add('on');if(p.from){const c=$('con'),h=cat(c,'','At home in');chips(h,[[at_(p.from),()=>leave(()=>visit(el(p.i)))]]);c.prepend(h)}},p.i);look('who');sync();$('info').scrollTop=0;PH()?glide(p.g):centre(p.g)};
const pic=(n,far)=>{const q=svg.querySelector(`:is(.ic,.dv)[data-t="${n}"]`);held(()=>{last=q;thing(q)});look('');const g=pics_.find(p=>p.n===n)?.g;if(!g)return;if(!PH())centre(g);else if(far){/* once the stream has stopped opening */const w=()=>{if(!SUB.on||last!==q)return;if(T_<1||svg.getAnimations().length)setTimeout(w,100);else glide(g)};w()}};
SUB.open=(k,top)=>{if(!OPENS.has(k)||SUB.on||late&&!top&&SUB.y>HM)return;ending?.();if(late)layers(all,false);SUB.on=k;before=kept||{fit,zoom,all,x:$('scroll').scrollLeft,y:PH()?scrollY:box.scrollTop};build(k);
 veil_=mk('g',{class:'subveil'});lk.before(veil_);svg.append(box_);size_();spot_.append(lk);svg.classList.add('subbed');svg.querySelectorAll(`.p[data-s="${k}"],.name[data-s="${k}"],.ic[data-s="${k}"],.vc[data-s="${k}"],.dv.way[data-s="${k}"],.s[data-i="${k}"]`).forEach(e=>e.classList.add('tucked'));for(const p of people.values())if(p.from)el(p.i).classList.add('tucked');for(const p of pics_)svg.querySelector(`.ic[data-t="${p.n}"]`)?.classList.add('tucked');pins(true);draw(0);sync();list();look('');
 const lo=Math.min(...S.items.map(q=>q[2]-q[6]/2)),hi=Math.max(...S.items.map(q=>q[2]+q[6]/2)),sc=$('scroll'),pw=PER[k]?.s?PH()?26:36:0,ax=PH()?34+pw:0,V=PH()?null:halves_(),vw=V?(V[1]-V[0])/2:sc.clientWidth-ax,z=Math.max(.3,Math.min(.72,(vw-(PH()?8:40+pw))/(hi-lo+30))),r=svg.getBoundingClientRect(),midY=mid_(),v=(midY-r.top)/r.height;
 SUB.span=[lo,hi];slide(()=>{if(PER[k]?.s)document.body.classList.add('pers');zoomTo(z);const q=svg.getBoundingClientRect(),s=sc.getBoundingClientRect(),want=hi-lo<=vw/K?(lo+hi)/2:S.focus;sc.scrollLeft+=q.left+want*K-(V?mid2_():s.left+ax+vw/2);if(top||q.top+S.top*K>innerHeight-140||q.top+Math.max(...S.items.map(o=>o[3]))*K<top_()+60)upDown().scrollBy({top:q.top+S.top*K-top_()-(PH()?8:10),behavior:'instant'})},620);
 go(1,760,()=>{if(SUB.on===k&&!tint)periods(null)});pill.hidden=false;document.dispatchEvent(new CustomEvent('ach',{detail:'streams'}))};
SUB.shut=()=>{if(!SUB.on)return;const k=SUB.on,b=before,X=box_;SUB.on=null;usher();pill.hidden=true;look('');tint?.remove();tint=null;of_=null;col.hidden=true;const wide_=()=>document.body.classList.remove('pers');veil_.before(lk);veil_.remove();veil_=null;pins(false);
 // if another stream opens before this one has slid shut, it's put away at once
 const done=ending=()=>{ending=null;cancelAnimationFrame(anim);X.remove();svg.classList.remove('subbed');svg.querySelectorAll('.tucked').forEach(e=>e.classList.remove('tucked'));if(SUB.det&&!b.all&&!found){all=true;layers(false,late)}SUB.det=false};
 box_=null;
 // straight from one stream into another: closing the second goes back to the map as it was before the first
 if(SUB.fast){wide_();done();kept=b;setTimeout(()=>kept=null);return}
 slide(()=>{wide_();zoomTo(b.fit?0:b.zoom);$('scroll').scrollLeft=b.x},420);go(0,420,done)};
// somebody, or a school, that lives in the open stream is shown where they are. Anything else shuts it first
let kept=null;
// a picture that waits for its stream brings the stream with it
const bring=g=>{if(!g?.matches('.so')||all&&!g.matches('.sch'))return false;again_(g.dataset.s);if(SUB.on!==g.dataset.s)return false;pic(g.dataset.t,1);return true};
// the small print is out in an open stream, so a picture there names its people even with Detail off
SUB.has=i=>!!SUB.on&&people.has(NM[i]);
SUB.takes=g=>{if(!SUB.on||!g)return bring(g);if(g.matches('.p')&&people.has(g.dataset.n)){who_1(g.dataset.n);return true}
 if(g.matches('.name')){const b=bands.find(b=>b.sch===g.dataset.l);if(b){band(b.k);return true}if(L[g.dataset.l]?.[0]===SUB.on){home();return true}if(labs.some(q=>q.n===g.dataset.l&&q.g.classList.contains('blab'))){school(g.dataset.l);return true}}
 if(g.matches('.ic,.dv')&&pics_.some(p=>p.n===g.dataset.t)){pic(g.dataset.t,1);return true}
 SUB.fast=true;try{SUB.shut()}finally{SUB.fast=false}return bring(g)};
$('con').addEventListener('click',()=>{if(SUB.on)setTimeout(sync)});
$('scroll').addEventListener('click',e=>{if(!SUB.on){SUB.y=e.clientX||e.clientY?spot(e.clientX,e.clientY)[1]:0;return}if(!svg.contains(e.target))return;e.stopImmediatePropagation();e.stopPropagation();e.preventDefault();if(moved){moved=false;return}const ln=e.target.closest('#lk g[data-j]');
 // small names are easy to miss with a finger: the nearest one within reach is the one that was meant
 let q=e.target.closest('.q,.qi,.blab,.qv'),d0=PH()?18:6;if(!q&&!ln)for(const p of[...people.values(),...pics_,...guests]){const r=p.g.getBoundingClientRect(),d=Math.hypot(Math.max(r.left-e.clientX,e.clientX-r.right,0),Math.max(r.top-e.clientY,e.clientY-r.bottom,0));if(d<d0){d0=d;q=p.g}}
 if(ln&&!q){open(ln.dataset.j,1);sync();return}
 if(q?.dataset.go){visit(el(+q.dataset.go));return}if(q?.dataset.who){who_1(q.dataset.who);return}if(q?.dataset.pic){pic(q.dataset.pic);return}if(q?.dataset.lab){school(q.dataset.lab);return}if(q?.matches('.qv')){visit(svg.querySelector('.vc'));return}
 if(S.solo&&!q&&e.target.closest('.band')){const y=spot(e.clientX,e.clientY)[1],i=(PER[id]?.s||[]).findIndex(q=>y>=q[1]&&y<q[2]);i<0||i===at?home():era(null,i);return}
 const b=q||e.target.closest('.band');if(b){band(+b.dataset.b);return}
 const o=e.target.closest('.p.to');if(o){visit(o);return}
 $('info').hidden=true;clear()},true)}
