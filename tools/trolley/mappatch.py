# Redraws the trolley picture on the map: python3 mappatch.py in.html out.html
import sys,math
s=open(sys.argv[1],encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80])
    s=s.replace(a,b)
F=.5;G=24
ease=lambda t:(lambda t:t*t*(3-2*t))(max(0,min(1,t)))
Y=lambda x:297+202*ease((x-420)/620)
def side(x,g,f):
    m=(f(x+1)-f(x-1))/2/F;n=math.hypot(1,m);return x-m/n*g,f(x)+g/n*F
flat=lambda x:297
P=lambda pts:'M'+'L'.join(f'{a:.0f} {b:.0f}' for a,b in pts)
xs=[420]+list(range(450,1040,30))+[1040,1364]
rails=''.join(P([(-46,297+g*F),(1364,297+g*F)])+P([side(x,g,Y) for x in xs]) for g in (-G,G))
tie=lambda x,f:P([side(x,-G*1.6,f),side(x,G*1.6,f)])
ties=''.join(tie(x,flat) for x in range(-24,1364,58));last=0;d=0;px,py=420,297
for i in range(421,1364):
    y=Y(i);d+=math.hypot(1,(y-py)/F);py=y
    if i>580 and d-last>58:last=d;ties+=tie(i,Y)
i=s.index('data-t="trolley"');j=s.index('<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="13" d="M-46 304H1364M520 304C700 304 940 506 1120 506H1364"/>',i)
k=s.index('<path',j+5);e=s.index('/>',k)+2
s=s[:j]+f'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="9" d="{rails}"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="8" d="{ties}"/>'+s[e:]
hot=lambda f,a:''.join(P([side(x,g,f) for x in ([a]+[x for x in xs if x>a])]) for g in (-G,G))
r('<path d="M508 304H1364"/><path d="M508 304H520C700 304 940 506 1120 506H1364"/>',f'<path d="{hot(flat,420)}"/><path d="{hot(Y,420)}"/>')
r('S=p.add(\'<g fill="none" stroke="currentColor" stroke-width="27"','S=p.add(\'<g fill="none" stroke="currentColor" stroke-width="19"')
q=s.index('trolley:p=>');z=s.index("</g>',0),[a,b,c]=S.children",q);s=s[:z]+"</g>','16'),[a,b,c]=S.children"+s[z+len("</g>',0),[a,b,c]=S.children"):]
a=s.index(' // the height of the side track, from how far along it is');b=s.index(' const hit=mk(',a)
s=s[:a]+''' // the ground is seen at an angle from above, so going towards you counts half. The trolley keeps upright and turns to face along the side track, at a steady speed: it gets shorter, and its front comes into view
 const yy=x=>202*ss(420,1040,x),RD=[[-900,-900]];for(let x=420,s=420;x<=2300;x+=10){RD.push([s,x]);s+=Math.hypot(10,2*(yy(x+10)-yy(x)))}
 const at=(s,side)=>{if(!side||s<=420)return[s,0];let i=1;while(i<RD.length-1&&RD[i][0]<s)i++;const[a,b]=RD[i-1],[c,d]=RD[i],x=li(b,d,(s-a)/(c-a));return[x,yy(x)]};
 // a gap round it, so that it stays clear of the people it passes in front of
 p.add('<path fill="var(--h)" stroke="var(--h)" stroke-width="24" stroke-linejoin="round" d="M100 30H488L556 84V92H548V262H42V92H34V84Z"/>','0');
 const front=p.add('<path fill="currentColor" fill-rule="evenodd" stroke="var(--h)" stroke-width="16" stroke-linejoin="round" style="paint-order:stroke"/>',car,true),sides=[p.e(13),p.e(14)];
 const drive=(x,side,j)=>{const[ax,ay]=at(146+x,side),[bx,by]=at(444+x,side),dx=bx-ax,dz=2*(by-ay),n=Math.hypot(dx,dz)||1,cx=dx/n,cz=dz/n,uy=cz/2,X=ax-cz*24,Y=297+ay+cx*12-3+j;
  p.A(car,{transform:`matrix(${cx.toFixed(4)} ${uy.toFixed(4)} 0 1 ${f1(X-146*cx)} ${f1(Y-297-146*uy)})`});
  const du=118*cz/cx,dh=-59*cx*Math.min(1,cz*1.2)-uy*du,q=(u,h)=>f1(552+u*du)+' '+f1(h+u*dh),box=(u,v,a,b)=>`M${q(u,a)}L${q(v,a)}L${q(v,b)}L${q(u,b)}Z`;
  p.A(front,{d:cz<.1?'M0 0':box(.06,1,52,262)+box(.18,.5,100,172)+box(.6,.92,100,172)+box(.42,.68,200,226)});p.O(front,cz<.1?0:1);for(const e of sides)p.O(e,cz<.3?1:0);return X+(592-146)*cx};
 // the trolley passes in front of the people, not behind them
 p.root.prepend(S,p.e(16),p.e(17),...D,...five,one,...st);
'''+s[b:]
r("te=tc+d1+(1420-x0-s1)/TOP","te=tc+d1+((p.side?1620:1420)-x0-s1)/TOP")
r("side=p.side,xf=444+x,xr=146+x,yf=side?yy(xf):0,yr=side?yy(xr):0,j=","side=p.side,j=")
r("sin(t*45)*1.6*(w?1:0);","sin(t*45)*1.2*(w?1:0);let nose=9999;")
r("if(w)p.R(car,Math.atan2(yf-yr,298)*57.3*.62,295,297,x,(yf+yr)/2+j);else p.R(car,0,146,297,-760*(1-ss(7,8.1,T)),0);","if(w)nose=drive(x,side,j);else drive(-760*(1-ss(7,8.1,T)),false,0);")
r("const nose=592+x,H=(g,i,X","const H=(g,i,X")
# the scenes inside the description sheet: one for each question that has one
import os
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'scenes.js'),encoding='utf8').read()
r('const told=new Map(),poll=k=>',js+'\nconst told=new Map(),poll=k=>')
r("' '+ask);b.append(h);","' '+ask);b.append(h);const play=answerScene(s);if(play){b.append(play.el);if(told.has(s))play.answer([...told.get(s)][0],true)}")
r("show();if(s===24&&k==='trolley'&&i<2){","show();play?.answer(i);if(s===24&&k==='trolley'&&i<2&&innerWidth>900){")
r('#con .ask b{','#con .tscene{margin:2px 0 12px}#con .ask b{')
open(sys.argv[2],'w',encoding='utf8').write(s)
