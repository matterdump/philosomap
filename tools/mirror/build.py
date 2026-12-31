"""Put the mirrored map and its switch into the map.   python3 build.py ../../index.html ../../index.html   (or any two files)

Takes the places from layout.json, the code from mirror.js and the look from mirror.css.
It can be run again and again: whatever an earlier run put in is replaced. It stops rather than guess if the page has changed under it.
"""
import json,os,sys,re
H=os.path.dirname(os.path.abspath(__file__));src,dst=sys.argv[1:3]
s=open(src,encoding='utf8',newline='').read()
js=open(H+'/mirror.js',encoding='utf8').read().replace('/*LAYOUT*/',json.dumps(json.load(open(H+'/layout.json',encoding='utf8')),ensure_ascii=False,separators=(',',':')))
css=open(H+'/mirror.css',encoding='utf8').read()
A,Z='/* the mirrored map: made by tools/mirror/build.py, so change it there */','/* the mirrored map: end */'
def block(text,before,what):
    "swap in the new text where the old one was, or put it in for the first time"
    global s
    new=A+'\n'+text.strip('\n')+'\n'+Z+'\n';p=[m.start() for m in re.finditer(re.escape(A),s)];p=[i for i in p if (s.rfind('<style',0,i)>s.rfind('</style',0,i))==(what=='css')]
    assert len(p)<2,what
    if p: j=s.index(Z,p[0])+len(Z)+1;s=s[:p[0]]+new+s[j:];return
    assert s.count(before)==1,(what,s.count(before));j=s.rindex('\n',0,s.index(before))+1;s=s[:j]+new+s[j:]
def hook(old,new):
    "a small change to a line of the page's own"
    global s
    if s.count(new)==1: return
    assert s.count(old)==1 and new not in s,(s.count(old),old[:90]);s=s.replace(old,new)
block(css,'#con .badges{display:grid','css');block(js,'/* achievements: kept in this browser only */','js')
# the switch, among the buttons for zooming
hook('<button id="sun"></button><button id="in"','<button id="sun"></button><button id="mir" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2.5M12 9v2.5M12 15v2.5M12 20.5v.5M8.5 6.5v11H3zM15.5 6.5v11H21z"/></svg><b>Mirror</b></button><button id="in"')
# pictures that are moving stop at once, so that they can be put somewhere else
hook('return{wait(v){held=v},over(ic)','return{wait(v){held=v},still(){for(const p of on){p.rest();p.kept=p.over=p.hold=false}on.clear()},over(ic)')
hook("w=p.g(2),x=+c.getAttribute('cx'),y=+c.getAttribute('cy');return[7,u=>p.R(w,360*u,x,y)]","w=p.g(2);return[7,u=>p.R(w,360*u,+c.getAttribute('cx'),+c.getAttribute('cy'))]")
# the lines between streams are worked out again from where the streams are
hook("return{hit,open:el=>{open(el);trail(","return{hit,again(){ED.clear();EL.clear();$('bds').textContent='';$('bdhov').setAttribute('d','');build()},open:el=>{open(el);trail(")
# what's open now, to open it again
hook("return(key,redo)=>{want={key,redo};byline(key);soon();document.dispatchEvent(new CustomEvent('view',{detail:key}))}})();","const go=(key,redo)=>{want={key,redo};byline(key);soon();document.dispatchEvent(new CustomEvent('view',{detail:key}))};go.redo=()=>now()?.redo||null;return go})();")
# a badge's picture is drawn from its own frame, wherever it stands
hook("for(const a of['class','data-t','data-s','data-m','data-was','tabindex'","for(const a of['class','transform','data-t','data-s','data-m','data-was','tabindex'")
# two pictures that visit each other on the map: somebody who steps out of the Chinese room, and the nut and the squirrel
hook("if(!f.parentNode)svg.append(f);f.style.color=dim?'#ffd36b':'#17191f';door","if(!f.parentNode){svg.append(f);f.setAttribute('transform',`translate(${MIR.shift(ROOM).join(' ')}) translate(-179.8 -55) scale(1.0377)`)}f.style.color=dim?'#ffd36b':'#17191f';door")
hook("X0=TX+256*S0,Y0=TY+256*S0,X1=2439.3,Y1=2823.5,","[nx,ny]=MIR.shift(nut),[qx,qy]=MIR.shift(SQ),X0=TX+256*S0+nx,Y0=TY+256*S0+ny,X1=2439.3+qx,Y1=2823.5+qy,")
hook("root.setAttribute('transform',`translate(${X0} ${1387.6})","root.setAttribute('transform',`translate(${X0-nx} ${1387.6})")
# printed from the mirrored map, pictures that have grown keep their size, since only the usual map has kept room for the old ones
hook("v=on?[...a.split(' '),b]:g._big","v=on&&!document.documentElement.classList.contains('mirrored')?[...a.split(' '),b]:g._big")
# a copied link opens the same map
hook("const u=location.href.split(/[?#]/)[0]+at;","const u=location.href.split(/[?#]/)[0]+(MIR.on?'?mirrored':'')+at;")
# whoever has no place of their own yet stands at the plain mirror image of their usual one, where they may touch something
AT=json.load(open(H+'/layout.json',encoding='utf8'));lone=[n for c,n in re.findall(r'<g class="(p [^"]*)"[^>]*? data-n="([^"]*)"',s) if n not in AT['names'] and not re.search(r'\bl[t9]\b',c)]
if lone: print('no place of their own on the mirrored map yet:',', '.join(lone),'(see place/ in the README)')
open(dst,'w',encoding='utf8',newline='').write(s);print('built',dst,f'({len(js)//1000} KB of it is the mirrored map)')
