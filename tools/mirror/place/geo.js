const W=2840,H=4398,flip=x=>W-x,num=s=>(s.match(/-?\d*\.?\d+(?:e-?\d+)?/g)||[]).map(Number);
function points(d){const o=[];let x=0,y=0;for(const[,c,a]of d.matchAll(/([MLlmZz])([^MLlmZz]*)/g)){const v=num(a);for(let i=0;i+1<v.length;i+=2){if(c==='M'||c==='L'){x=v[i];y=v[i+1]}else{x+=v[i];y+=v[i+1]}o.push([x,y])}}return o}
function readStreams(svg){const S={};for(const[,n,d]of svg.matchAll(/<path class="s" data-i="([^"]*)"[^>]*? d="([^"]*)"/g)){const p=points(d),L=Array(H+3).fill(NaN),R=Array(H+3).fill(NaN);
 p.forEach(([x1,y1],i)=>{const[x2,y2]=p[(i+1)%p.length];if(y1===y2)return;for(let y=Math.max(0,Math.ceil(Math.min(y1,y2)));y<=Math.min(H+2,Math.floor(Math.max(y1,y2)));y++){const x=x1+(x2-x1)*(y-y1)/(y2-y1);L[y]=Number.isNaN(L[y])?x:Math.min(L[y],x);R[y]=Number.isNaN(R[y])?x:Math.max(R[y],x)}});S[n]={L,R}}return S}
const level=y=>Math.min(H-8,Math.max(1,Math.round(y)));
const edges=(S,n,y)=>[flip(S[n].R[level(y)]),flip(S[n].L[level(y)])];
const readShades=svg=>Object.fromEntries(['lumieres','dark'].map(n=>[n,points(svg.match(new RegExp(`id="sh-${n}"[^>]*? d="([^"]*)"`))[1])]));
function inside(P,[x,y]){let on=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)on=!on}return on}
function divide(svg,S){const at=y=>{const i=Math.min(4316,Math.max(3240,Math.round(y)));return(S.analytic.L[i]+S.crit.R[i])/2};
 const slide=d=>d.replace(/([ML])([-\d.]+)[ ,]([-\d.]+)/g,(m,c,x,y)=>`${c}${(+x+W-2*at(+y)).toFixed(1)} ${y}`);
 const f=svg.indexOf('data-t="divide"'),part=svg.slice(f,svg.indexOf('id="dvp"',f)),B={};
 for(const[,d]of part.matchAll(/class="m[shcl]"[^>]*? d="([^"]*)"/g))for(const[x,y]of points(slide(d))){const k=Math.floor(y/12)*12,b=B[k]??=[1e9,-1e9,k,k+12];b[0]=Math.min(b[0],x);b[1]=Math.max(b[1],x)}
 return{slide,bands:Object.values(B)}}
const mid=b=>[(b[0]+b[1])/2,(b[2]+b[3])/2],mv=(b,[x,y])=>[b[0]+x,b[1]+x,b[2]+y,b[3]+y];
const lap=(p,q)=>Math.min(Math.min(p[1],q[1])-Math.max(p[0],q[0]),Math.min(p[3],q[3])-Math.max(p[2],q[2]));
// the white arrows. Their ends follow the names; the curves are drawn by hand
function arrows(spot,dots){const path=(...p)=>'M%,%C%,% %,% %,%'.replace(/%/g,()=>p.shift().toFixed(1)),s=n=>spot['name:'+n],o={};
 let[x,y]=dots[9];o.tochina=path(x,y,x+45,y-62,2400,692,2471,727);[x,y]=dots[11];o.baghdad=path(x,y,x+5,y+18,962,982,1028,996);[x,y]=dots[13];o.returns=path(x,y,x-82,y+26,771,1219.7,730,1223.7);
 let a=s('Hume'),b=s('Kant'),v=mid(b)[1];o.clock=path(a[1]-14,a[3]+8,a[1]-8,v-55,b[0]-90,v-6,b[0]-14,v);
 a=s('Brentano');b=s('Husserl');v=mid(b)[1];o.brentano=path(mid(a)[0]+8,a[3]+9,mid(a)[0]+18,a[3]+80,1420,2680,b[0]-14,v-2);
 a=s('Plethon');b=spot['label:Renaissance'];v=mid(b)[1];o.plato=path(a[0]-9,mid(a)[1]+4,a[0]-60,mid(a)[1]+6,b[1]+70,v-8,b[1]+14,v);
 a=s('C. I. Lewis');b=s('Quine');const u=mid(b)[0];o.lewis=path(a[1]+10,mid(a)[1],a[1]+240,mid(a)[1]+20,u-190,b[2]-105,u-8,b[2]-10);return o}
const curve=(d,n=40)=>{const v=num(d),p=[0,2,4,6].map(i=>[v[i],v[i+1]]);return Array.from({length:n+1},(_,i)=>{const t=i/n;return[0,1].map(j=>(1-t)**3*p[0][j]+3*(1-t)**2*t*p[1][j]+3*(1-t)*t*t*p[2][j]+t**3*p[3][j])})};
module.exports={W,H,flip,num,points,readStreams,level,edges,readShades,inside,divide,mid,mv,lap,arrows,curve};
