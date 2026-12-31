// Tap one of the older streams and it opens into its schools.
// The names slide sideways into their school and stay at their dates. Everything here sits on its own layer, over the map
{const DATA=/*DATA*/,TXT={Korea:'Korean Confucians took Zhu Xi as far as he would go, and argued for generations about principle and feeling. Long before them, monks like Wŏnhyo and Chinul had tried to bring the quarrelling schools of Buddhism together.',Japan:'Zhu Xi’s philosophy came with official approval. Itō Jinsai and Ogyū Sorai answered it by going back to the oldest texts. Beside them runs Japan’s Buddhism, and in the 20th century the Kyoto School, which grew up next to it.',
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
 for(const b of bands)if(b.lab)b.lab.style.opacity=t<1?Math.max(0,t*2-1):'';for(const e of tails_)e.style.opacity=t<1?0:''};
const go=(to,ms,then)=>{cancelAnimationFrame(anim);if(calm.matches){draw(to);then?.();return}const from=T_;let t0=0;const f=t=>{t0=t0||t;const u=Math.min(1,(t-t0)/ms),e=u<.5?4*u**3:1-(2-2*u)**3/2;draw(from+(to-from)*e);if(u<1)anim=requestAnimationFrame(f);else{anim=0;then?.()}};anim=requestAnimationFrame(f)};
// a jump in zoom or place is drawn as one smooth move
const slide=(f,ms)=>{const a=svg.getBoundingClientRect();for(const m of svg.getAnimations())m.cancel();f();const b=svg.getBoundingClientRect();if(calm.matches||!a.width)return;const m=svg.animate([{transformOrigin:'0 0',transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:ms,easing:'cubic-bezier(.5,0,.2,1)'});m.onfinish=()=>{cutAt='';size();gone()}};
const at_=i=>Object.keys(L).find(n=>L[n][0]===i)||D[i].slice(0,D[i].indexOf('. '));
// on the mirrored map the same schools run from right to left (tools/mirror)
const build=k=>{id=k;S=SUB.turn?SUB.turn(DATA[k]):DATA[k];const org=svg.querySelector(`.s[data-i="${k}"]`),c=org.dataset.i;box_=mk('g',{id:'sub','data-of':k});const G=mk('g',{class:'bands'},box_);
 bands=S.bands.map(([lab,sch],i)=>{const n=S.LE[i].length;let i0=0,i1=n-1;while(i0<n&&S.RE[i][i0]-S.LE[i][i0]<.4)i0++;while(i1>i0&&S.RE[i][i1]-S.LE[i][i1]<.4)i1--;const p=mk('path',{class:'band'},G);p.style.setProperty('--f',`color-mix(in oklab,${org.getAttribute('fill')},${(SHADE[k]||SHADE.other)[S.shade[i]]})`);p.dataset.b=i;return{k:i,lab:null,name:lab,sch,gi:sch?NM.indexOf('@'+sch):-1,p,i0:Math.max(0,i0-1),i1:Math.min(n-1,i1+1),M:[]}});
 spot_=mk('g',{class:'lines'},box_);const N=mk('g',{class:'who'},box_);people=new Map();pics_=[];tails_=[];
 for(const[t,n,x,y,z,b,w,h,px,py]of S.items){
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
// the lines are the map's own. While a stream is open they start from where its people are now
const pins=on=>{BX.clear();if(!on)return;for(const p of people.values())BX.set(p.i,{x:p.x-p.w/2,y:p.y-p.h/2,width:p.w,height:p.h});for(const b of bands)if(b.gi>=0&&b.box)BX.set(b.gi,b.box)};
const bandOf=i=>bands.find(b=>b.gi===i&&b.box);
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
 for(const b of bands)b.lab?.classList.toggle('to',mode_==='who'&&b.gi>=0&&el(b.gi)?.classList.contains('to'))};
const look=(m,b)=>{mode_=m;box_.classList.toggle('dimmed',m==='who');box_.classList.toggle('one',m==='band');for(const x of box_.querySelectorAll('.lit'))x.classList.remove('lit');if(m==='band')for(const x of box_.querySelectorAll(`[data-b="${b}"]`))x.classList.add('lit')};
const held=(f,me)=>{SUB.hold=true;try{clear();pins(true);usher(me);f()}finally{SUB.hold=false}sync()};
const back_=c=>chips(cat(c,'','Part of'),[[S.label,()=>home()]]);
const list=()=>{const c=$('con'),p=cat(c,'txt','Schools');c.prepend(p);chips(p,bands.filter(b=>b.sch).sort((a,b)=>a.i0-b.i0).map(b=>[b.name,()=>band(b.k)]));
 const q=cat(c,'txt','On a patch of colour');q.append('People who belong here too, but are at home in another stream. The colour is that stream’s.');p.after(q)};
// where a guest is at home: shut this stream and go there
const leave=f=>{SUB.fast=true;try{SUB.shut()}finally{SUB.fast=false}f()};
const homes=(c,b)=>{const G=new Map();for(const n of b.M){const p=people.get(n);if(p.from)G.set(p.from,[...G.get(p.from)||[],p])}
 for(const[k,A]of G)if(A.length===b.M.length&&A.length>3)chips(cat(c,'','At home in'),[[at_(k),()=>leave(()=>again_(k))]]);else chips(cat(c,'','At home in '+at_(k)),A.map(p=>[p.n,()=>who_1(p.n)]))};
const home=()=>{held(()=>{const g=[...svg.querySelectorAll('.name')].find(g=>L[g.dataset.l][0]===id);last=g;label(g);list()});look('');if(!all)svg.classList.remove('x')};
const nth=i=>SUB.nth?SUB.nth(i,bands.length):i,band=i=>{const k=id,j=nth(i);band_(i);trail('k:'+k+':'+j,()=>{if(SUB.on!==k)again_(k);if(SUB.on===k)band(nth(j))})};
const band_=i=>{const b=bands[i],g=GS.find(g=>g[0]===b.sch),l=L[b.sch];held(()=>{last=b.lab;if(TXT[b.name])say(b.name,TXT[b.name]);else if(l)say(b.sch,l[1],l.slice(2));else say(b.sch,g[2]);const here=b.M.map(n=>NM.indexOf(n)),M=[...new Set([...b.sch&&(l?GR[b.sch]:g&&!TXT[b.name]&&g[3])||[],...here])],c=$('con');back_(c);homes(c,b);folk(M,c);c.querySelector('details').open=true;veil()});look('band',i);PH()?glide(b.lab):centre(b.lab)};
SUB.home=home;
const who_1=n=>{const p=people.get(n);if(DET(p.i)&&!all){layers(true,late);SUB.det=true}pins(true);held(()=>{last=el(p.i);person(last);el(p.i).classList.add('on');if(p.from){const c=$('con'),h=cat(c,'','At home in');chips(h,[[at_(p.from),()=>leave(()=>visit(el(p.i)))]]);c.prepend(h)}},p.i);look('who');sync();$('info').scrollTop=0;PH()?glide(p.g):centre(p.g)};
const pic=n=>{const q=svg.querySelector(`:is(.ic,.dv)[data-t="${n}"]`);held(()=>{last=q;thing(q)});look('');const g=pics_.find(p=>p.n===n)?.g;if(g&&!PH())centre(g)};
SUB.open=(k,top)=>{if(!DATA[k]||SUB.on||late&&!top&&SUB.y>HM)return;ending?.();if(late)layers(all,false);SUB.on=k;before={fit,zoom,all,x:$('scroll').scrollLeft,y:PH()?scrollY:box.scrollTop};build(k);
 veil_=mk('g',{class:'subveil'});lk.before(veil_);svg.append(box_);spot_.append(lk);svg.classList.add('subbed');svg.querySelectorAll(`.p[data-s="${k}"],.name[data-s="${k}"],.ic[data-s="${k}"],.dv.way[data-s="${k}"],.s[data-i="${k}"]`).forEach(e=>e.classList.add('tucked'));for(const p of people.values())if(p.from)el(p.i).classList.add('tucked');pins(true);draw(0);sync();list();look('');
 const lo=Math.min(...S.items.map(q=>q[2]-q[6]/2)),hi=Math.max(...S.items.map(q=>q[2]+q[6]/2)),sc=$('scroll'),ax=PH()?34:0,V=PH()?null:halves_(),vw=V?(V[1]-V[0])/2:sc.clientWidth-ax,z=Math.max(.3,Math.min(.72,(vw-(PH()?8:40))/(hi-lo+30))),r=svg.getBoundingClientRect(),midY=mid_(),v=(midY-r.top)/r.height;
 SUB.span=[lo,hi];slide(()=>{zoomTo(z);const q=svg.getBoundingClientRect(),s=sc.getBoundingClientRect(),want=hi-lo<=vw/K?(lo+hi)/2:S.focus;sc.scrollLeft+=q.left+want*K-(V?mid2_():s.left+ax+vw/2);if(top)upDown().scrollBy({top:q.top+S.top*K-top_()-(PH()?8:10),behavior:'instant'})},620);
 go(1,760);pill.hidden=false;document.dispatchEvent(new CustomEvent('ach',{detail:'streams'}))};
SUB.shut=()=>{if(!SUB.on)return;const k=SUB.on,b=before,X=box_;SUB.on=null;usher();pill.hidden=true;look('');veil_.before(lk);veil_.remove();veil_=null;pins(false);
 // if another stream opens before this one has slid shut, it's put away at once
 const done=ending=()=>{ending=null;cancelAnimationFrame(anim);X.remove();svg.classList.remove('subbed');svg.querySelectorAll('.tucked').forEach(e=>e.classList.remove('tucked'));if(SUB.det&&!b.all&&!found){all=true;layers(false,late)}SUB.det=false};
 box_=null;
 if(SUB.fast){done();return}
 slide(()=>{zoomTo(b.fit?0:b.zoom);$('scroll').scrollLeft=b.x},420);go(0,420,done)};
// somebody, or a school, that lives in the open stream is shown where they are. Anything else shuts it first
SUB.takes=g=>{if(!SUB.on||!g)return false;if(g.matches('.p')&&people.has(g.dataset.n)){who_1(g.dataset.n);return true}
 if(g.matches('.name')){const b=bands.find(b=>b.sch===g.dataset.l);if(b){band(b.k);return true}if(L[g.dataset.l]?.[0]===SUB.on){home();return true}}
 if(g.matches('.ic,.dv')&&pics_.some(p=>p.n===g.dataset.t)){pic(g.dataset.t);return true}
 SUB.fast=true;try{SUB.shut()}finally{SUB.fast=false}return false};
$('con').addEventListener('click',()=>{if(SUB.on)setTimeout(sync)});
$('scroll').addEventListener('click',e=>{if(!SUB.on){SUB.y=e.clientX||e.clientY?spot(e.clientX,e.clientY)[1]:0;return}if(!svg.contains(e.target))return;e.stopImmediatePropagation();e.stopPropagation();e.preventDefault();if(moved){moved=false;return}const ln=e.target.closest('#lk g[data-j]');
 // small names are easy to miss with a finger: the nearest one within reach is the one that was meant
 let q=e.target.closest('.q,.qi,.blab'),d0=PH()?18:6;if(!q&&!ln)for(const p of[...people.values(),...pics_,...guests]){const r=p.g.getBoundingClientRect(),d=Math.hypot(Math.max(r.left-e.clientX,e.clientX-r.right,0),Math.max(r.top-e.clientY,e.clientY-r.bottom,0));if(d<d0){d0=d;q=p.g}}
 if(ln&&!q){open(ln.dataset.j,1);sync();return}
 if(q?.dataset.go){visit(el(+q.dataset.go));return}if(q?.dataset.who){who_1(q.dataset.who);return}if(q?.dataset.pic){pic(q.dataset.pic);return}
 const b=q||e.target.closest('.band');if(b){band(+b.dataset.b);return}
 const o=e.target.closest('.p.to');if(o){visit(o);return}
 $('info').hidden=true;clear()},true)}
