// node patch.js live.html videos.json new.html
// Puts the "In their own words" and "An introduction to …" videos into a copy of the map page. Every edit must match exactly once, or it stops.
const fs=require('fs');const[,,src,vids,out]=process.argv;let s=fs.readFileSync(src,'utf8');
const once=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw Error(n+' matches: '+a.slice(0,80));s=s.replace(a,()=>b)};
const V=JSON.parse(fs.readFileSync(vids)),J=x=>JSON.stringify(x).replace(/</g,'\\u003c');
// VID: {name:[[own 1 or 0, url, title, line under the title, heading when it isn't the usual one],…]}
const T={};for(const kind of['own','intro'])for(const k in V[kind])for(const v of V[kind][k])(T[k]??=[]).push([kind==='own'?1:0,v.url,v.title,v.note,...(v.heading?[v.heading]:[])]);
once('const play=k=>{const p=',`// videos of the philosophers speaking, and introductions to them by others. Each opens YouTube
const VID=${J(T)};
const films=(k,name)=>{const w=document.createElement('div');w.className='films';for(const[own,u,t,n,h]of VID[k]){const b=document.createElement('b'),a=link(u,''),x=document.createElement('span'),y=document.createElement('span'),m=document.createElement('span'),i=document.createElement('span');b.textContent=h||(own?'In their own words':'An introduction to '+name);a.className='film';i.className='pl';i.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>';x.className='ft';m.className='fn';m.textContent=n;y.className='yt';y.textContent='YouTube ↗';x.append(t,m);a.append(i,x,y);if(w.last!==b.textContent)w.append(b);w.last=b.textContent;w.append(a)}return w};
const play=k=>{const p=`);
once("p.append(b,' '+f);top.append(p)}\n","p.append(b,' '+f);top.append(p)}\n if(VID[N])top.append(films(N,n));\n");
once("signs(n,id?'in':'to');if(!id)sign(n)}","signs(n,id?'in':'to');if(!id)sign(n);if(VID[n]&&!quiet)$('con').prepend(films(n,n))}");
once('#con .play{font-size:15px','#con .films{margin:12px 0 4px}#con .films>b{display:block;font-size:15px;color:#ffd36b;margin:10px 0 5px}#con .film+.film{margin-top:8px}#con .film{display:flex;align-items:center;gap:11px;min-height:48px;padding:8px 11px;border:1px solid color-mix(in srgb,currentColor 30%,transparent);border-radius:8px;color:inherit;text-decoration:none}#con .film:hover,#con .film:focus-visible{background:color-mix(in srgb,currentColor 11%,transparent)}#con .pl{flex:none;width:32px;height:32px;border-radius:50%;background:#ffd36b;display:grid;place-items:center}#con .pl svg{width:20px;height:20px;fill:#17191f}#con .ft{flex:1;min-width:0;font-size:15.5px;line-height:1.3;font-weight:600}#con .fn{display:block;margin-top:2px;font-size:13.5px;font-weight:400;opacity:.82}#con .yt{flex:none;font-size:13.5px;white-space:nowrap;opacity:.9}#con .play{font-size:15px');
// the two articles, at the end of the "Explore philosophy" links
const X=JSON.parse(fs.readFileSync(__dirname+'/explore.json')),last='what philosophers think today</span></li>';
once(last,last+X.map(x=>`<li><a target="_blank" rel="noopener" href="${x.url}">${x.title}</a>, by ${x.author}<span class="u"> ${new URL(x.url).host}</span><span class="w">: ${x.line[0].toLowerCase()+x.line.slice(1).replace(/\.$/,'')}</span></li>`).join(''));
fs.writeFileSync(out,s);console.log('ok',Object.keys(V.own).length,'own words,',Object.keys(V.intro).length,'introductions');
