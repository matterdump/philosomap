// every element of the map: box of its ink and its outline as thin strips, in map units
const{fs,JSDOM,REPO,CSS,mapOf,render,face}=require('./lib');
const file=process.argv[2]||REPO+'/index.html',out=process.argv[3]||'m.json';
const dom=new JSDOM('<body>'+mapOf(fs.readFileSync(file,'utf8'))),map=dom.window.document.getElementById('map');
const Z=3;
const strips=(img,x0,y0,step)=>{step=Math.max(1,Math.round(step*Z))/Z;const{width:w,height:h,pixels:d}=img,o=[];let A=1e9,B=-1,T=1e9,U=-1;
 for(let y=0;y<h;y=Math.round(y+step*Z)){let run=null;const runs=[];const y2=Math.min(h,Math.round(y+step*Z));
  for(let x=0;x<w;x++){let t=-1,b=-1;for(let j=y;j<y2;j++)if(d[(j*w+x)*4+3]>100){if(t<0)t=j;b=j}if(t<0)continue;
   if(run&&x-run[1]<=GAP*Z){run[1]=x;run[2]=Math.min(run[2],t);run[3]=Math.max(run[3],b)}else runs.push(run=[x,x,t,b])}
  for(const r of runs){o.push([x0+r[0]/Z,x0+(r[1]+1)/Z,y0+r[2]/Z,y0+(r[3]+1)/Z]);A=Math.min(A,r[0]);B=Math.max(B,r[1]+1);T=Math.min(T,r[2]);U=Math.max(U,r[3]+1)}}
 return{box:[x0+A/Z,x0+B/Z,y0+T/Z,y0+U/Z],strips:o.map(r=>r.map(v=>+v.toFixed(2)))}};
let GAP=22;
const draw=(frag,b,step,gap)=>{GAP=gap;const[x,y,w,h]=[Math.floor(b[0]),Math.floor(b[1]),Math.ceil(b[2])+2,Math.ceil(b[3])+2];
 const img=render(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${x} ${y} ${w} ${h}" width="${w*Z}" height="${h*Z}"><style>${CSS}</style>${frag}</svg>`);
 return strips(img,x,y,step)};
const caps=(f,b)=>/<text/.test(f)?draw(f.replace(/<(path|circle|rect|ellipse|line|polygon|polyline)\b/g,'<$1 display="none"'),b,8,40).strips:[];
const res=[];const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const PART=+process.env.PART||0,OF=+process.env.OF||1;let nth=0;
for(const g of map.children){if(nth++%OF!==PART)continue;const c=g.getAttribute('class')||'';
 const late=/\bl[t9]\b/.test(c),det=/\bk0\b/.test(c);
 if(/^(p|name)\b/.test(c)){const[s,w]=face(g),T=[...g.querySelectorAll('text')],xs=T.map(t=>+t.getAttribute('x')),ys=T.map(t=>+t.getAttribute('y'));const st=/name/.test(c)?+(/stroke-width:([\d.]+)/.exec(g.getAttribute('style'))||[0,0])[1]:0;
  const W=Math.max(...T.map(t=>t.textContent.length))*s*.7+20,cx=xs[0];
  const frag=T.map((t,i)=>`<text x="${xs[i]}" y="${ys[i]+.3*s}" style="font-size:${s}px;font-weight:${w}"${st?` stroke="#000" stroke-width="${st}" stroke-linejoin="round"`:''}>${esc(t.textContent)}</text>`).join('');
  const b=[cx-W/2,Math.min(...ys)-s,W,Math.max(...ys)-Math.min(...ys)+2*s];
  const r=draw(frag,b,Math.max(1.5,s/8),s*.6);
  const lines=T.map((t,i)=>draw(`<text x="${xs[i]}" y="${ys[i]+.3*s}" style="font-size:${s}px;font-weight:${w}">${esc(t.textContent)}</text>`,b,400,1e3).box.map(v=>+v.toFixed(2)));
  res.push({key:(/^p/.test(c)?'name:':'label:')+(g.dataset.n||g.dataset.l),s:g.dataset.s,late,det,size:s,x:xs[0],y:ys.reduce((a,b)=>a+b)/ys.length,box:r.box,shape:r.strips,text:lines});continue}
 if(/^ic\b/.test(c)){const r0=g.querySelector('rect'),[x,y,w,h]=['x','y','width','height'].map(a=>+r0.getAttribute(a));
  let frag=g.outerHTML.replace(/stop-opacity="[^"]*"/g,'').replace(/var\(--h\)/g,'#fff').replace(/currentColor/g,'#000').replace(/<rect[^>]*fill="transparent"\/>/,'').replace(/<text([^>]*?)>/g,(m,a)=>/style="/.test(a)?`<text${a}>`:`<text${a}>`).replace(/ style="--h:[^"]*"/,'');
  const big=late&&!det?29:det?10.5:0;if(big)frag=`<g style="font-size:${big}px;font-weight:500">${frag}</g>`;
  const r=draw(frag,[x-w*.4-6,y-h*.4-6,w*1.8+12,h*1.8+12],Math.max(1.5,Math.min(14,h/9)),Math.min(22,w/4));
  res.push({key:'picture:'+g.dataset.t,s:g.dataset.s,late,det,rect:[x,x+w,y,y+h],box:r.box,shape:r.strips,captions:caps(frag,[x-w*.4-6,y-h*.4-6,w*1.8+12,h*1.8+12])});continue}
 if(/\bway\b/.test(c)){const r=draw(g.outerHTML.replace(/var\(--h\)/g,'#fff').replace(/currentColor/g,'#000').replace(/<rect[^>]*fill="transparent"\/>/,''),[670,440,180,150],10,20);res.push({key:'sign:way',s:'buddhism',box:r.box,shape:r.strips})}
 if(/\bvc\b/.test(c))res.push({key:'circle:vienna',s:'analytic',box:[1508,1796,2862,3131],shape:[]});
}
const dots={};for(const g of map.querySelectorAll('.ld')){const q=g.querySelector('circle');dots[g.dataset.m]=[+q.getAttribute('cx'),+q.getAttribute('cy')]}
fs.writeFileSync(OF>1?out+'.'+PART:out,JSON.stringify({elements:res,dots}));console.log(res.length,'measured');
