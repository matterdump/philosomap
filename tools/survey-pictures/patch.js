// node patch.js live.html icons.json places.json new.html
// Puts the pictures, questions and explainers into a copy of the map page. icons.json is from the npm package @iconify-json/game-icons.
// Every edit must match exactly once, or it stops. places.json gives each new picture's box: {key:[x,y,width,height]}; without it, no pictures are drawn.
const fs=require('fs'),path=require('path');const[,,src,ico,pl,out]=process.argv;
const W=require(path.join(__dirname,'words.js')),PIC=require(path.join(__dirname,'pictures.js')).make(JSON.parse(fs.readFileSync(ico)).icons);
let s=fs.readFileSync(src,'utf8');const places=fs.existsSync(pl)?JSON.parse(fs.readFileSync(pl)):{};
const once=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw Error(n+' matches: '+a.slice(0,80));s=s.replace(a,()=>b)};
const J=x=>JSON.stringify(x).replace(/</g,'\\u003c'),esc=t=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
// 1. the drawings, after the last picture that's in the page already
let g='';for(const k in W.NEWQ){const p=PIC[k],b=places[k];if(!b)continue;const[x,y,w,h]=b,z=Math.min(w/p.w,h/p.h),q=W.NEWQ[k][2][0],m=s.match(new RegExp(`<g class="p ([^"]*)" data-s="(\\w+)"[^>]*data-n="${q}"`));
 const late=/\bl9\b/.test(m[1]);
 g+=`<g class="ic ${late?'lt l9':'k0'}" data-s="${m[2]}" data-t="${k}" tabindex="0" role="button" aria-label="${esc(W.NEWQ[k][0])}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/><g transform="translate(${(x+(w-p.w*z)/2).toFixed(1)} ${(y+(h-p.h*z)/2).toFixed(1)}) scale(${z.toFixed(5)})">${p.svg}</g></g>\n`}
const at=s.lastIndexOf('\n<g class="ic');const end=s.indexOf('\n',at+1);s=s.slice(0,end+1)+g+s.slice(end+1);
// 2. their stories, and who they go with
const Q={},RI={};for(const k in W.NEWQ){if(!places[k])continue;Q[k]=W.NEWQ[k].slice(0,2);RI[k]=W.NEWQ[k][2]}
once('\nconst Q={','\nconst Q={'+J(Q).slice(1,-1)+(Object.keys(Q).length?',':''));
once('\nconst RI={','\nconst RI={'+Object.entries(RI).map(([k,v])=>J(k)+':'+J(v)+'.map(n=>NM.indexOf(n))').join(',')+(Object.keys(RI).length?',':''));
// 3. the questions and the explainers
once('// the address of the full quiz goes here when there is one',`SV.push(...${J(W.NEWSV)});
${J(W.NEWASK.filter(a=>Q[a[0]]||!W.NEWQ[a[0]]))}.forEach(([k,t,q])=>(ASK[k]??=[]).push([SV.findIndex(s=>s[0]===t),q]));
const EX=${J(W.EX)};
// the address of the full quiz goes here when there is one`);
// 4. “About this question”, under the answers. It opens by itself once there's an answer
once("b.append(mine,src);c.append(b);","if(EX[SV[s][0]]){ab=document.createElement('details');ab.className='about';ab.append(el('summary','','About this question'),el('p','',EX[SV[s][0]]))}b.append(mine,...(ab?[ab]:[]),src);c.append(b);");
once("B=[],mark=new Set();","B=[],mark=new Set();let ab;");
once("b.classList.add('shown');B.forEach","b.classList.add('shown');if(ab)ab.open=true;B.forEach");
once('#con .poll{margin-top:18px','#con .about{margin-top:9px;font-size:15.5px;line-height:1.42}#con .about summary{cursor:pointer;font-weight:700;padding:6px 0}#con .about p{margin:0 0 6px}#con .poll{margin-top:18px');
fs.writeFileSync(out,s);console.log('ok',Object.keys(Q).length,'pictures',W.NEWASK.length,'questions',Object.keys(W.EX).length,'explainers');
