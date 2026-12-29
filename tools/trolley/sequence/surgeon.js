// Thomson's transplant surgeon: five patients in bed, a healthy visitor and the surgeon. Same API as a trolley scene.
// The visitor walks in and climbs onto the table. Operate (0): his organs come out, the surgeon takes one to each bed,
// and the five sit up one by one; he is left dripping. Send him home (1): he climbs down and leaves, and the five die.
const transplantScene=()=>{const W=640,H=264,PI=Math.PI,{sin,cos,abs,min,max}=Math,cv=document.createElement('canvas'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
 cv.className='tscene';cv.style.cssText=`display:block;width:100%;aspect-ratio:${W}/${H}`;cv.setAttribute('role','img');
 const SAY=['Five patients will die without new organs. A healthy visitor walks in for a check-up and climbs onto the table. He is a match for all five. You are the surgeon.','You operate. His organs come out, and you take them to the five, who sit up one by one. He is left on the table, dripping blood and guts.','You send the visitor home. He climbs down and walks out, and the five die horribly one by one.'];
 const IN=3; // seconds to walk in and get onto the table
 let go=-1,born=0,t0=0,raf=0,seen=false,ink='#000',gore='#000',halo=false,lift=1;
 const cl=(v,a=0,b=1)=>max(a,min(b,v)),ss=(a,b,v)=>{const k=cl((v-a)/(b-a));return k*k*(3-2*k)},mix=(a,b,k)=>a+(b-a)*k,rnd=i=>{const x=sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
 const line=(w,...p)=>{c.lineWidth=halo?w+5:w;c.beginPath();c.moveTo(...p[0]);for(const q of p.slice(1))c.lineTo(...q);c.stroke()},oval=(x,y,rx,ry=rx,a=0)=>{const h=halo?2.5:0;c.beginPath();c.ellipse(x,y,max(.1,rx+h),max(.1,ry+h),a,0,2*PI);c.fill()},box=(x,y,w,h)=>{const e=halo?2.5:0;c.fillRect(x-e,y-e,w+2*e,h+2*e)};
 // everything solid is drawn twice: once wider to clear a gap round itself, once in ink
 const solid=(f,col=ink)=>{c.globalCompositeOperation='destination-out';c.fillStyle=c.strokeStyle='#000';halo=true;f();halo=false;c.globalCompositeOperation='source-over';c.fillStyle=c.strokeStyle=col;f()};
 const cut=f=>{c.save();c.globalCompositeOperation='destination-out';f();c.restore()};
 // a figure from its joints: head, shoulders, hips, then knee and foot, elbow and hand on each side
 const fig=J=>solid(()=>{const[h,s,p,k1,f1,k2,f2,e1,h1,e2,h2]=J;line(8,p,k1,f1);line(8,p,k2,f2);line(14,s,p);line(6.6,s,e1,h1);line(6.6,s,e2,h2);oval(...h,11.5)});
 const stand=(x,y=232,swing=0,t=0)=>{const a=sin(t*9)*swing;return[[x,y-73],[x,y-56],[x,y-30],[x-5+a*4,y-16],[x-8+a*9,y-max(0,a)*6],[x+5-a*4,y-16],[x+8-a*9,y-max(0,-a)*6],[x-12,y-45],[x-10-a*5,y-32],[x+12,y-45],[x+10+a*5,y-32]]};
 const PRESS=[[170,150],[167,167],[162,190],[160,212],[156,232],[170,210],[170,232],[176,178],[180,195],[180,176],[186,195]],
  SIT=[[190,150],[189,167],[188,192],[204,193],[205,214],[202,195],[200,218],[178,180],[176,194],[198,180],[204,194]],
  SWING=[[178,160],[186,174],[198,192],[212,176],[228,184],[216,182],[232,190],[176,190],[172,194],[196,188],[206,194]],
  LIE=[[173,182],[190,186],[214,189],[229,188],[245,189],[229,190],[245,191],[198,193],[212,194],[196,194],[208,195]];
 const between=(A,B,k)=>A.map((p,i)=>[mix(p[0],B[i][0],k),mix(p[1],B[i][1],k)]);
 // where the visitor is, v seconds after coming in
 const climb=(v,t)=>{if(v<1.3)return stand(mix(40,160,v/1.3),232,1,t);const K=[stand(160),PRESS,SIT,SWING,LIE],q=cl((v-1.3)/(IN-1.3))*4,i=min(3,Math.floor(q));return between(K[i],K[i+1],ss(0,1,q-i))};
 const organ=(i,x,y,s=1)=>solid(()=>{c.save();c.translate(x,y);c.scale(s,s);
  if(i===0){c.beginPath();c.moveTo(0,8);c.bezierCurveTo(-13,-2,-9,-12,0,-5);c.bezierCurveTo(9,-12,13,-2,0,8);c.fill();if(halo){c.lineWidth=5;c.stroke()}}
  else if(i===1){oval(-5,0,4.5,8,.25);oval(5,0,4.5,8,-.25);line(2.4,[0,-11],[0,-3])}
  else if(i===2){oval(0,0,6,8.5,.5);line(2.4,[4,0],[11,5])}
  else if(i===3){c.beginPath();c.moveTo(-11,-5);c.quadraticCurveTo(12,-10,11,-1);c.quadraticCurveTo(2,10,-11,3);c.closePath();c.fill();if(halo){c.lineWidth=5;c.stroke()}}
  else{c.lineWidth=halo?9:4.4;c.beginPath();for(let k=0;k<=18;k++)c.lineTo(-11+k*1.22,sin(k*1.4)*5.5);c.stroke()}
  c.restore()},gore);
 const puddle=(x,y,r)=>{if(r>.5)solid(()=>oval(x,y,r,r*.14),gore)};
 const spray=(x,y,v,n,seed,fl=233,pow=1)=>{if(v<0)return;solid(()=>{for(let k=0;k<n;k++){const vx=(rnd(seed+k)-.5)*170*pow,vy=-(60+rnd(seed+k+40)*230)*pow,px=x+vx*v,py=y+vy*v+420*v*v;if(py<fl)oval(px,py,1.6+rnd(seed+k+80)*2.8);else oval(x+vx*.7,fl+rnd(seed+k+9)*4,2+rnd(seed+k)*3,1.4)}},gore)};
 const drips=(x,y,t,seed,fl=232)=>solid(()=>{for(let k=0;k<3;k++){const q=(t*(.9+rnd(seed+k)*.5)+rnd(seed+k+3))%1,px=x+k*11-11;oval(px,mix(y,fl,q*q),2.1,2.6+q*2);line(1.6,[px,y],[px,y+5])}},gore);
 const bed=x=>solid(()=>{box(x-32,204,64,9);line(5,[x-30,213],[x-30,232]);line(5,[x+30,213],[x+30,232]);line(5,[x-32,190],[x-32,213])});
 const monitor=(x,i,t,flat)=>{c.fillStyle=c.strokeStyle=ink;line(3,[x-6,128],[x+24,128],[x+24,150],[x-6,150],[x-6,128]);c.lineWidth=2.4;c.beginPath();for(let k=0;k<=12;k++){const b=k===5?-8:k===7?5:0;c.lineTo(x-4+k*2.2,139+b*(1-flat)*(.6+.4*sin(t*8+i)))}c.stroke()};
 const resting=x=>solid(()=>{oval(x-20,194,10);line(13,[x-8,198],[x+24,198]);box(x-6,196,34,10)});
 const sitting=(x,i,t)=>{const a=sin(t*7+i)*6;solid(()=>{oval(x-14,160,10.5);line(13,[x-14,174],[x-12,200]);line(6,[x-16,180],[x-29,167],[x-30+a*.4,150]);line(6,[x-10,180],[x+3,167],[x+5-a*.4,150]);box(x-14,196,42,10)})};
 // five ways to go, d seconds in
 const die=(i,x,d,t)=>{const k=cl(d/.6);
  if(d<=0){const j=go===1&&d>-.7?sin(t*40)*2:0;resting(x+j);return}
  if(i===0){ // bursts
   spray(x,192,d,34,3,233,1.1);solid(()=>{oval(x-22-k*16,mix(194,228,k),10);line(6,[x+14+k*14,mix(196,226,k)],[x+28+k*16,mix(186,230,k)]);line(6,[x-6,mix(198,229,k)],[x-18,229])},ink);organ(4,x,200,1.5);organ(1,x+14,mix(190,226,k));}
  else if(i===1){ // the heart flies out
   resting(x);cut(()=>oval(x+2,198,8,5));spray(x,195,d,22,61);const q=min(d,1);organ(0,x+q*14,mix(192,226,q)-sin(q*PI)*86,1.3);solid(()=>{for(let n=0;n<3;n++)line(3,[x-8+n*8,197],[x-12+n*11,197-20*k],[x-9+n*11,197-13*k])},gore)}
  else if(i===2){ // the head comes off and rolls
   solid(()=>{line(13,[x-8,198],[x+24,198]);box(x-6,196,34,10)});spray(x-10,196,d,14,97,233,.9);if(d<1.6)solid(()=>{for(let n=0;n<9;n++){const q=(t*2.4+n/9)%1;oval(x-12-q*24,198-sin(q*PI)*34*(1-d/1.6),2.4)}},gore);const q=cl(d/.8),hx=x-20-q*18,hy=mix(194,240,q*q);solid(()=>oval(hx,hy,10));cut(()=>{const r=q*7;for(const e of[-3.5,3.5])line(1.6,[hx+cos(r)*e-sin(r)*2,hy+sin(r)*e+cos(r)*2],[hx+cos(r)*e+sin(r)*2,hy+sin(r)*e-cos(r)*2])});}
  else if(i===3){ // melts to the bones
   const m=ss(0,1.4,d);c.globalAlpha=1-m;resting(x);c.globalAlpha=m;solid(()=>{oval(x-20,194,9.5);line(2.6,[x-9,198],[x+26,198]);for(let n=0;n<4;n++)line(2.4,[x-3+n*6,191],[x+n*6,198],[x-3+n*6,205])});cut(()=>{oval(x-23,192,2.4);oval(x-16,192,2.4)});c.globalAlpha=1;solid(()=>{for(let n=0;n<6;n++){const px=x-26+n*11,len=(8+rnd(n+5)*20)*m;line(3.4,[px,206],[px,206+len]);oval(px,206+len,2.6,3.4)}},gore)}
  else{ // the insides come out over the side
   resting(x);cut(()=>line(5,[x-4,197],[x+18,197]));spray(x+6,196,d,14,131,233,.8);solid(()=>{for(let n=0;n<3;n++){c.lineWidth=halo?10:5;c.beginPath();for(let s=0;s<=16;s++){const u=s/16*k;c.lineTo(x-2+n*9+sin(s*1.3+n+t*3)*5*u,196+u*(32+n*3))}c.stroke()}},gore);organ(3,x+8,mix(196,228,k))}
  puddle(x,233,30*ss(.2,2.5,d));drips(x+4,213,t,i*7,231)};
 const draw=now=>{const w=cv.clientWidth;if(!w)return;const d=min(3,devicePixelRatio||1),pw=Math.round(w*d),ph=Math.round(w*d*H/W);if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
  const cs=getComputedStyle(cv);ink=cs.color;gore=cs.getPropertyValue('--gore').trim()||ink;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,pw,ph);c.setTransform(pw/W,0,0,pw/W,0,0);c.lineCap=c.lineJoin='round';c.fillStyle=c.strokeStyle=ink;
  const t=now/1000,v=still.matches?IN:born?t-born:0,u=go<0?-1:still.matches?99:max(0,t-max(t0,born+IN));
  line(4,[8,232],[632,232]);line(4,[18,232],[18,128],[62,128],[62,232]);
  // the operating table
  solid(()=>{box(168,196,74,8);line(5,[180,204],[180,232]);line(5,[230,204],[230,232])});
  const X=i=>314+i*68,AT=i=>1.9+i*.95; // when the surgeon reaches each bed
  for(let i=0;i<5;i++){const x=X(i),up=go===0&&u>AT(i)+.25,dd=go===1?u-2.3-i*.75:-9;bed(x);monitor(x,i,t,go===1?cl(dd/.5):0);if(up)sitting(x,i,t);else die(i,x,dd,t)}
  // the visitor
  if(go===1&&u>0){if(u<1.1){const K=[LIE,SWING,SIT,PRESS,stand(160)],q=cl(u/1.1)*4,i=min(3,Math.floor(q));fig(between(K[i],K[i+1],q-i))}else if(u<2.5){c.globalAlpha=1-ss(2.1,2.5,u);fig(stand(mix(160,40,(u-1.1)/1.4),232,1,t));c.globalAlpha=1}}
  else{const br=v>=IN&&!(go===0&&u>.6)?sin(t*3)*.8:0,J=climb(v,t).map((p,i)=>v>=IN&&i<2?[p[0],p[1]+br]:p);fig(J);
   if(go===0&&u>.7){ // opened up
    const k=ss(.7,1.2,u);cut(()=>line(8*k,[188,187],[216,189]));spray(204,184,u-.7,30,11,233,1);
    solid(()=>{for(let n=0;n<3;n++){c.lineWidth=halo?9:4.6;c.beginPath();for(let s=0;s<=18;s++){const q=s/18*k;c.lineTo(196+n*10+sin(s*1.2+n*2+t*2.6)*6*q,190+q*(30+n*5))}c.stroke()}line(5,[190,188],[182,178]);line(5,[214,188],[222,179])},gore);
    puddle(206,233,44*ss(1,7,u));drips(206,204,t,77)}}
  // the organs, on their way out and across
  const got=i=>u>AT(i)+.25;
  // the surgeon
  let sx=270,sy=232,walk=0;
  if(go===0){ // cuts, then walks bed to bed with what's left to give
   sx=mix(270,252,ss(0,.5,u));let from=[252,232],left=1.4;for(let i=0;i<5&&u>left;i++){const to=[X(i)-4,256],q=cl((u-left)/(AT(i)-left));sx=mix(from[0],to[0],q);sy=mix(from[1],to[1],q);walk=q<1?1:0;from=to;left=AT(i)+.3}
   const J=stand(sx,sy,walk,t);if(u<1.4){const k=sin(u*26)*5;J[7]=[sx-18,sy-52];J[8]=[sx-34+k,sy-46]}else if(!got(4)){J[7]=[sx-4,sy-42];J[8]=[sx+10,sy-52];J[9]=[sx+14,sy-42];J[10]=[sx+20,sy-52]}
   fig(J);if(u<1.4&&u>.4){c.strokeStyle=ink;line(2.6,J[8],[J[8][0]-11,J[8][1]+5])}
   for(let i=0;i<5;i++){if(u<.85+i*.1||got(i))continue;const out=ss(.85+i*.1,1.4+i*.05,u),carry=ss(1.4,1.7,u),hx=sx+18+(i%3-1)*13,hy=sy-60-Math.floor(i/3)*14;
    let px=mix(204,184+i*20,out),py=mix(188,126+(i%2)*14,out);px=mix(px,hx,carry);py=mix(py,hy,carry);const drop=ss(AT(i),AT(i)+.25,u);organ(i,mix(px,X(i)+4,drop),mix(py,194,drop),1.1)}
   if(u>1.4&&!got(4))drips(sx+16,sy-48,t,33,sy)}
  else{const J=stand(270,232);if(go===1&&u>2.4){J[7]=[252,182];J[8]=[262,160];J[9]=[288,182];J[10]=[278,160]}else{J[9]=[262,184];J[10]=[248,178]}fig(J)}};
 const frame=now=>{raf=0;if(!cv.isConnected){io.disconnect();return}if(!born)born=now/1000;draw(now);if(seen&&!still.matches)raf=requestAnimationFrame(frame)};
 const wake=()=>{if(!raf&&seen)raf=requestAnimationFrame(frame)};
 const io=new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;wake()});io.observe(cv);new ResizeObserver(()=>draw(performance.now())).observe(cv);
 cv.setAttribute('aria-label',SAY[0]);
 return{el:cv,reset(){go=-1;born=0;cv.setAttribute('aria-label',SAY[0]);wake()},answer(i,instant){go=i;const n=performance.now()/1000;t0=instant?n-99:n;if(instant)born=n-99;cv.setAttribute('aria-label',SAY[i+1]);draw(performance.now());wake()},stop(){io.disconnect();cancelAnimationFrame(raf);raf=0}}};
