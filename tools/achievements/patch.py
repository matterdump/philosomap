#!/usr/bin/env python3
"""Adds the Achievements pullout to a copy of the map: patch.py in.html out.html"""
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(old,new):
    global s
    n=s.count(old)
    if n!=1: sys.exit(f'expected one match, found {n}: {old[:70]}')
    s=s.replace(old,new)
ev=lambda x:f"document.dispatchEvent(new CustomEvent('ach',{{detail:{x}}}))"

# the hooks
rep("T[n] = i; show(); scene?.answer(i) });", "T[n] = i; show(); scene?.answer(i); if (Q.steps.every((_, j) => T[j] !== undefined)) document.dispatchEvent(new CustomEvent('ach',{detail:{id:k,box:after}})) });")
rep("all=a;late=l;svg.classList.toggle('all',all);", "all=a;late=l;if(a)"+ev("'detail'")+";if(l)"+ev("'today'")+";svg.classList.toggle('all',all);")
rep("e.stopPropagation();when(+d.dataset.y)});", "e.stopPropagation();when(+d.dataset.y);"+ev("'dates'")+"});")
rep("const open=el=>{const[a,b]=el.dataset.b.split('|')", "const open=el=>{"+ev("'borders'")+";const[a,b]=el.dataset.b.split('|')")

# the button
rep('<button id="sun"></button>', '<button id="ach" aria-label="Achievements"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg><b>Badges</b></button><button id="sun"></button>')

css='''<style>
#zoom #ach{display:grid;place-items:center;gap:3px;font-size:12px;line-height:1.1;padding:8px 0 7px}
#zoom #ach,html.night #zoom #ach{background:#ffd36b;color:#17191f}
#zoom #ach svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#con .badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:12px 6px;margin:8px 0 4px}
#con .bh{margin:18px 0 0;font-size:16px;font-weight:800}#con .bh small{display:inline;font-weight:400;font-size:14px;opacity:.75;margin-left:8px}
#con .bn{margin:5px 0 0;font-size:13.5px;line-height:1.4;opacity:.8}
#info #con .badges .badge,#info #con .badges button.badge{margin:0;width:auto;justify-content:flex-start;min-width:0;text-align:center;display:flex;flex-direction:column;align-items:center;gap:5px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:12.5px;line-height:1.2;text-align:center}
#info #con button.badge{cursor:pointer}
#info #con .badge>span:not(.disc){display:block;text-align:center}
#con .disc,#info .unlocked .disc{box-sizing:border-box;display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:#ffffff12;border:2px solid #ffffff14}
#con .disc svg,#info .unlocked .disc svg{width:54px;height:48px;overflow:visible;color:#f3f1eb}
#con .disc path[data-mary],#info .unlocked .disc path[data-mary]{fill:#232936}
#con .badge.dark .disc svg{filter:brightness(0);opacity:.62}
#con .badge.dark>span:last-child{opacity:.55}
#con .badge.got .disc{background:#ffd36b1f;border-color:#ffd36b;box-shadow:0 0 12px #ffd36b55}
#con .badge.secret .disc{background:none;border:2px dashed #8b90a0;font-size:28px;font-weight:800;color:#8b90a0}
#con .badges.mystery{grid-template-columns:repeat(3,minmax(0,1fr))}
#con .badges+.bh,#con .bh:first-child{margin-top:18px}#con .bh:first-child{margin-top:12px}
#con .bh+.badges{clear:both}
#info #con .badge small{font-size:11.5px;line-height:1.3;opacity:.7;margin:0}
#info button.unlocked{display:flex!important;flex-direction:row!important;justify-content:flex-start;align-items:center;gap:12px;width:100%;margin:10px 0!important;padding:8px 10px!important;border:1px solid #ffd36b!important;border-radius:10px;background:#ffd36b14!important;opacity:1!important;color:inherit;font:inherit;text-align:left;cursor:pointer}
#info .unlocked .disc{flex:none;width:64px;height:64px;background:#ffd36b1f;border-color:#ffd36b;animation:won 1.6s ease-in-out infinite}
#info .unlocked .disc svg{width:46px;height:42px}
#info .unlocked small{display:block;margin:0;font-size:13px;color:#ffd36b;font-weight:700}
#info .unlocked b{display:block;font-size:16px}
#info .unlocked>span:last-child{font-weight:400;line-height:1.3}
@keyframes won{0%,100%{box-shadow:0 0 6px #ffd36b55}50%{box-shadow:0 0 20px 4px #ffd36bcc}}
@media(prefers-reduced-motion:reduce){#info .unlocked .disc{animation:none;box-shadow:0 0 14px #ffd36b99}}
html.poster #ach{display:none}
</style>
'''
js=r'''/* achievements: kept in this browser only */
{const KEY='philo-badges',NS='http://www.w3.org/2000/svg';
let mem=[];const read=()=>{try{const a=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(a))mem=[...new Set([...mem,...a])]}catch{}return mem};
const add=id=>{if(read().includes(id))return false;mem.push(id);try{localStorage.setItem(KEY,JSON.stringify(mem))}catch{}return true};
// the thought experiments use their own pictures on the map: key, name, the box the picture sits in
const TE=[['ship','The ship of Theseus','1600.8 507.4 98.4 95.9'],['heap','The heap','1942.2 180.5 76 45.5'],['euthyphro','Talking with God','1954.2 249.6 61.6 44.8'],['room','The Chinese room','1549.2 3868.3 114.2 99.8'],['mary','Mary’s room','1709.5 3905.6 82.2 55'],['black','The hidden device','2029.9 3645.2 64.4 47.6'],['violinist','The violinist','2114.4 3844.9 63.4 63.4'],['pond','The child in the pond','2032.5 3761.5 63.4 42.9'],['experience','The experience machine','2229.1 3771.6 58.1 44.9'],['newcomb','Newcomb’s boxes','2207.6 3818.6 64.9 34.8'],['barns','Fake barns','1669.3 3847.1 54.3 41.6'],['nonidentity','The non-identity problem','1990.9 3991.2 64.4 47.6'],['teleport','The teletransporter','2007.2 4067.6 72.5 44.9'],['addition','The Repugnant Conclusion','2014.9 4115.2 64.4 47.6'],['bodyswap','Swapping bodies','2087.1 4131 56 42'],['beauty','Sleeping Beauty','1570.2 4162 56 42'],['whereami','Where am I?','1449.4 4163.2 64.4 47.6'],['future','The arrow in the wood','2047 4920.8 72.8 56']];
const art=body=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`,B='#8ac9ea';
const QZ=[['quiz20','Which philosopher are you?',art(`<rect x="11" y="8" width="26" height="34" rx="3"/><path d="M19 8V5h10v3"/><path stroke="${B}" stroke-width="4.5" d="M17 26l5 5 10-11"/>`)],
 ['quizpp','PhilPapers Survey quiz',art(`<path d="M9 14v28h24"/><rect x="15" y="6" width="26" height="30" rx="3"/><path stroke="${B}" stroke-width="4.5" d="M21 21l5 5 10-11"/>`)]];
const MY=[['dates','Time traveller','You tapped a date.',art(`<path d="M13 6h22M13 42h22M15 6c0 12 18 12 18 0M15 42c0-12 18-12 18 0M15 6c0 9 7 13 9 18-2 5-9 9-9 18M33 6c0 9-7 13-9 18 2 5 9 9 9 18"/><path fill="${B}" stroke="none" d="M18 40c1-6 4-8 6-10 2 2 5 4 6 10z"/>`)],
 ['borders','Border crosser','You tapped a line between streams.',art(`<path stroke="${B}" stroke-width="5" d="M24 4c-9 8 9 13 0 21s8 12 0 19"/><path d="M6 24h36M13 17l-7 7 7 7M35 17l7 7-7 7"/>`)],
 ['detail','Small print reader','You found the detail version.',art(`<circle cx="20" cy="20" r="13"/><path stroke-width="5" d="M30 30l12 12"/><path stroke="${B}" d="M13 16h14M13 21h10M13 26h12"/>`)],
 ['today','Up to date','You found the contemporary philosophers.',art(`<path d="M5 38h38M13 38a11 11 0 0 1 22 0"/><path stroke="${B}" d="M24 10v9M9 19l6 6M39 19l-6 6M4 31h4M40 31h4"/>`)],
 ['moment','Witness','You opened one of the moments.',art(`<path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"/><circle cx="24" cy="24" r="7" fill="${B}" stroke="none"/>`)]];
// a finished quiz: the quiz keeps its own state on the same site. The long one takes in the short one's questions
const quiz=()=>{for(const[key,id]of[['closest-philosopher-1','quiz20'],['closest-philosopher-1-pp','quizpp']])try{const q=JSON.parse(localStorage.getItem(key));if(q&&q.v==='end'&&Object.values(q.ans).filter(Boolean).length>=5)add(id)}catch{}};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const picture=(k,box)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',box);s.setAttribute('aria-hidden','true');const g=svg.querySelector(`.ic[data-t="${k}"]`);if(!g)return s;const c=g.cloneNode(true);if(k==='mary')c.querySelectorAll('path[fill="#fff"]').forEach(p=>p.setAttribute('data-mary',''));for(const a of['class','data-t','data-s','data-m','data-was','tabindex','role','aria-label'])c.removeAttribute(a);s.append(c);return s};
const badge=(got,name,icon,go)=>{const b=el(got&&go?'button':'div','badge '+(got?'got':'dark')),d=el('span','disc');if(typeof icon==='string')d.innerHTML=icon;else d.append(icon);b.append(d,el('span','',name));if(got&&go){b.type='button';b.onclick=go}else b.setAttribute('role','img'),b.setAttribute('aria-label',name+(got?', earned':', not earned yet'));return b};
const part=(c,title,n,of,list,note)=>{const h=el('p','bh',title);h.append(el('small','',n+' of '+of));c.append(h);if(note)c.append(el('p','bn',note));const g=el('div',title==='Mystery'?'badges mystery':'badges');g.append(...list);c.append(g)};
const open=()=>{const have=read(),has=id=>have.includes(id);
 clear();say('','');$('say').textContent='';const c=$('con');c.textContent='';$('info').hidden=false;$('info').scrollTop=0;
 part(c,'Thought experiments',TE.filter(x=>has(x[0])).length,TE.length,TE.map(([k,name,box])=>badge(has(k),name,picture(k,box),()=>visit(svg.querySelector(`.ic[data-t="${k}"]`)))));
 part(c,'Quiz',QZ.filter(x=>has(x[0])).length,QZ.length,QZ.map(([k,name,icon])=>badge(has(k),name,icon)));
 if(QUIZ){const a=el('a','','Take the quiz');a.href=QUIZ;const p=el('p','bn');p.append(a);c.append(p)}
 part(c,'Mystery',MY.filter(x=>has(x[0])).length,MY.length,MY.map(([k,name,how,icon])=>{if(has(k)){const b=badge(true,name,icon);b.title=how;b.append(el('small','',how));return b}const b=el('div','badge secret');b.setAttribute('role','img');b.setAttribute('aria-label','Mystery badge, not found yet');b.append(el('span','disc','?'));return b}))};
$('ach').onclick=()=>{quiz();open()};quiz();
// said once, where it happened: under the last answer, or at the top of the sidebar once that has been filled
const note=id=>{const q=QZ.find(x=>x[0]===id),m=MY.find(x=>x[0]===id),t=TE.find(x=>x[0]===id),x=q||m||t;if(!x)return null;const n=el('button','unlocked'),d=el('span','disc'),w=el('span');n.type='button';n.setAttribute('role','status');if(t)d.append(picture(t[0],t[2]));else d.innerHTML=q?q[2]:m[3];w.append(el('small','','Badge unlocked'),el('b','',x[1]));n.append(d,w);n.onclick=open;return n};
let due=[],wait=0;const tellDue=()=>{const I=$('info'),c=$('con'),list=due.map(note).filter(Boolean);due=[];if(!list.length)return;if(I.hidden){say('','');$('say').textContent='';c.textContent='';I.hidden=false}$('say').prepend(...list);I.scrollTop=0};
// one of the moments beside the map, opened
document.addEventListener('click',e=>{if(e.target.closest?.('#notes li button'))document.dispatchEvent(new CustomEvent('ach',{detail:'moment'}))},true);
document.addEventListener('ach',e=>{const{id=e.detail,box}=typeof e.detail==='object'?e.detail:{};if(!add(id))return;if(box){const n=note(id);if(n){box.prepend(n);requestAnimationFrame(()=>n.scrollIntoView({block:'nearest'}))}}else{due.push(id);clearTimeout(wait);wait=setTimeout(tellDue,120)}
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('ach').animate([{boxShadow:'inset 0 0 0 999px #ffffff00'},{boxShadow:'inset 0 0 0 999px #ffffffcc',offset:.3},{boxShadow:'inset 0 0 0 999px #ffffff00'}],{duration:900,iterations:2})})}
'''
rep('\n}\n</script><script>{const P=', '\n'+js+'}\n</script><script>{const P=')
rep('</body></html>', css+'</body></html>')
open(sys.argv[2],'w',encoding='utf-8').write(s)
