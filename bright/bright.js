// The bright version of the Philosomap: what CSS can't do on its own. See bright/README.md.
{const map=document.getElementById('map'),$=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion:reduce)');

// ---- brighter streams. Each colour in index.html has a brighter one here. A colour that isn't listed is left as it is
const BRIGHT={'#f8d766':'#ffdc4a','#f3b144':'#ffb52e','#ec8548':'#ff8a45','#52b0b8':'#3cc4c4','#82a4e2':'#86b2ff','#c8b6a1':'#e0c3a0','#aba4ec':'#b5a5ff','#cda9ea':'#dda9ff','#e790c9':'#ff96d6','#f07b90':'#ff7a9c','#f4a58f':'#ffab8f','#ea6d59':'#ff6f59','#5596da':'#57a5f7','#8ac9ea':'#86d6ff','#74cb9b':'#62dba0','#a6d57a':'#aee56c','#dc9f6d':'#f0a762','#d6c878':'#ecd96a'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
// the pictures' cut-outs are filled with the colour behind them (--h), which is paler or darker where an age crosses the stream. The same step is made from the new colour
const near=(h,base)=>{const a=rgb(h),b=rgb(base),n=rgb(BRIGHT[base]);return hex(a.map((v,i)=>v>=b[i]?n[i]+(255-n[i])*(255-b[i]?(v-b[i])/(255-b[i]):0):n[i]*(b[i]?v/b[i]:1)))};
const base={};for(const s of map.querySelectorAll('.s')){const c=(s.getAttribute('fill')||'').toLowerCase();if(!BRIGHT[c])continue;base[s.dataset.i]=c;s.setAttribute('fill',BRIGHT[c]);s.style.setProperty('--c',BRIGHT[c])}
for(const e of map.querySelectorAll('[style*="--h:"],[style*="--c:"]:not(.s)'))for(const k of['--h','--c']){const h=e.style.getPropertyValue(k).trim().toLowerCase();if(!/^#[0-9a-f]{6}$/.test(h))continue;const b=BRIGHT[h]?h:base[e.dataset.s];if(b)e.style.setProperty(k,near(h,b))}

// ---- confetti
const HUES=['#ff7a9c','#ffd36b','#6fe0c3','#8fcaff','#b79bff','#ff9d5c'];let layer=null;
const burst=(x,y,n,far,ms)=>{if(calm.matches||document.hidden)return;if(!layer){layer=document.createElement('div');layer.className='br-fx';layer.setAttribute('aria-hidden','true');document.body.append(layer)}
 for(let k=0;k<n;k++){const e=document.createElement('i'),a=Math.PI*2*(k+Math.random()*.7)/n,d=far*(.45+Math.random()*.55),dx=Math.cos(a)*d,dy=Math.sin(a)*d,turn=Math.random()*720-360;e.style.background=HUES[k%HUES.length];layer.append(e);
  e.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:1},{transform:`translate(${x+dx}px,${y+dy-far*.25}px) rotate(${turn*.6}deg) scale(1)`,opacity:1,offset:.45,easing:'ease-in'},{transform:`translate(${x+dx*1.15}px,${y+dy+far*.5}px) rotate(${turn}deg) scale(.7)`,opacity:0}],{duration:ms*(.8+Math.random()*.4),easing:'cubic-bezier(.1,.8,.4,1)',fill:'both'}).finished.catch(()=>{}).then(()=>e.remove())}};
// where something on the map is picked, but not where the map was only dragged
let from=null;addEventListener('pointerdown',e=>{from=[e.clientX,e.clientY]},true);
$('scroll').addEventListener('click',e=>{if(!from||Math.hypot(e.clientX-from[0],e.clientY-from[1])>8)return;if(e.target.closest?.('.p,.name,.ic,.dv,.vc,.unk,.q,.qi,.blab'))burst(e.clientX,e.clientY,12,58,620)},true);

// ---- the Badges button counts what's been earned, and fills up. The total is read off the badges themselves once they've been opened
{const b=$('ach'),n=document.createElement('span');let of=30;n.className='br-n';b.append(n);
 const have=()=>{try{const a=JSON.parse(localStorage.getItem('philo-badges'));return Array.isArray(a)?new Set(a).size:0}catch{return 0}};let was=have();
 const show=()=>{const k=Math.min(have(),of);n.textContent=k+'/'+of;b.style.setProperty('--won',100*k/of+'%');b.setAttribute('aria-label',`Achievements, ${k} of ${of} badges`)};
 b.addEventListener('click',()=>setTimeout(()=>{const t=[...document.querySelectorAll('#con .bh small')].map(e=>/(\d+)\D+(\d+)\s*$/.exec(e.textContent)).filter(Boolean).reduce((a,m)=>a+ +m[2],0);if(t)of=t;show()}));
 const check=()=>{const k=have();show();if(k>was){const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;burst(x,y,16,90,900);burst(innerWidth/2,innerHeight*.38,46,Math.min(innerWidth,innerHeight)*.42,1500);if(!calm.matches)b.animate([{rotate:'0deg',scale:1},{rotate:'-7deg',scale:1.12},{rotate:'6deg',scale:1.12},{rotate:'-3deg',scale:1.05},{rotate:'0deg',scale:1}],{duration:700,easing:'ease-out'})}was=k};
 document.addEventListener('ach',()=>setTimeout(check));addEventListener('storage',check);addEventListener('focus',show);show()}
}
