catmat:p=>{const C=p.g(0),M=p.g(1,2),st=[].concat(p.add('<path fill="currentColor" d="M0 -20L5 -5L20 0L5 5L0 20L-5 5L-20 0L-5 -5Z"/>'.repeat(4))),S=[[40,90],[596,70],[70,300],[580,280]];
 // no up or down: the cat lifts off the mat and floats about, turning slowly, and the mat drifts a little too
 return[0,(u,t,E)=>{const up_=ss(0,1.4,t)*E;p.R(C,up_*(16*sin(t*1.3)),310,190,up_*30*sin(t*.8),up_*(-120+22*sin(t*1.9)));p.R(M,up_*3*sin(t*1.1+1),310,412,0,up_*(16+9*sin(t*1.4+2)));
  st.forEach((s,i)=>p.A(s,{transform:`translate(${S[i][0]} ${S[i][1]}) scale(${(.4+.6*bmp(t*.7+i/4)).toFixed(3)})`,opacity:up_}))}]},
black:p=>{const H=p.g(0),W=[].concat(p.add('<path fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round"/>'.repeat(3))),
  nose=p.add('<path fill="currentColor" d="M-14 -13Q24 -4 24 4Q22 13 -14 13Z"/>');
 // the walkie-talkie sends waves across to Jones, who just turns his head to look one way and then the other
 return[0,(u,t,E)=>{p.O(5,1-E);W.forEach((w,i)=>{const q=fr(t*.6+i/3),x=li(404,236,q),h=li(16,62,q);p.A(w,{d:`M${f1(x)} ${f1(132-h)}Q${f1(x-34-18*q)} 132 ${f1(x)} ${f1(132+h)}`,opacity:E*cl(q*6)*cl((1-q)*5)})});
  const look=li(1,cl(1.8*cos(t*1.7),-1,1),E),dx=5*look*E;p.M(H,dx,0);p.A(nose,{transform:`translate(${f1(150+dx+40*look)} 112) scale(${look<0?-1:1} 1)`,opacity:E*cl(Math.abs(look)*3)});p.O(4,.3+.7*(fr(t*1.8)<.5?1:0)*E+(1-E)*.7)}]},
grandfather:p=>{const K=p.g(0),Tm=p.g('1.0'),G=p.g('1.3'),B=p.add('<g><path fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" d="M-30 -9H-70M-32 0H-92M-30 9H-70"/><path fill="var(--h)" stroke="currentColor" stroke-width="7" stroke-linejoin="round" d="M-24 -13H4Q26 -10 30 0Q26 10 4 13H-24Z"/></g>','1',1),tr=B.firstElementChild,
  R=[].concat(p.add('<circle fill="none" stroke="currentColor" stroke-width="5"/>'.repeat(3),'1',1)),
  fl=p.add('<path fill="var(--h)" stroke="currentColor" stroke-width="5" stroke-linejoin="round" d="M334 262L352 236L356 253L386 246L364 262L386 280L356 271L352 290Z"/>','1',1),x0=298,x1=524,cut=p.clip(B,'<rect x="331" y="180" width="420" height="170"/>');
 // a shot, and then time slows: the bullet crawls, stops just short of him and hangs there, and then it all runs backwards into the rifle
 return[7.5,(u,t,E)=>{cut();const go=cl((u-.08)/.5),back=ss(.7,.95,u),x=li(li(x0,x1,1-Math.pow(1-go,3.2)),x0,back),out=u>.08&&u<.955,hover=up(u,.46,.56,.68,.72);
  p.O(fl,up(u,.075,.085,.11,.14)+up(u,.925,.94,.95,.97));const kick=up(u,.08,.1,.11,.2);p.M(Tm,-12*kick,0);
  p.A(B,{transform:`translate(${f1(x+.8*hover*sin(t*9))} ${f1(262+1.6*hover*sin(t*4))})`,opacity:out?1:0});p.A(tr,{opacity:back>0?0:1-ss(.1,.5,go)});
  R.forEach((c,i)=>{const q=fr((back>0&&back<1?-1.4:.55)*t+i/3);p.A(c,{cx:x+6,cy:262,r:18+44*q,opacity:up(u,.3,.45,.9,.94)*(1-q)*.7})});
  const flinch=up(u,.2,.5,.72,.86);p.R(G,7*flinch,630,488);
  p.R(K,u<.7?ss(0,.7,u)*200:200-560*ss(.7,.94,u),384,94)}]},
whereami:p=>{const Br=p.g(2),Bd=p.g(4,5),[w1,w2]=p.parts(3,0,1),bub=[].concat(p.add('<circle fill="none" stroke="currentColor" stroke-width="7"/>'.repeat(4),'3')),
  q=()=>p.add('<text text-anchor="middle" style="font-size:96px;font-weight:800;fill:currentColor">?</text>'),qv=q(),qb=q();
 // the brain bobs in its vat, the radio passes between it and the body, and "where am I?" jumps from one to the other
 return[6,(u,t,E)=>{p.R(Br,6*sin(t*2.2)*E,150,232,5*sin(t*1.3)*E,11*sin(t*2.8)*E,1+.05*sin(t*5)*E);
  bub.forEach((c,i)=>{const f=fr(t*.55+i/4);p.A(c,{cx:[84,212,104,196][i]+6*sin(t*4+i),cy:345-190*f,r:6+i%3*3,opacity:E*cl(f*6)*cl((1-f)*6)})});
  const back=u>.5,f=fr(t*1.5);[w1,w2].forEach((w,i)=>{p.O(w,1-E*.85*(1-bmp(f+(back?i:1-i)*.5)))});
  const look=up(u,.5,.58,.9,.98);p.R(Bd,9*sin(t*5)*look*E,470,392);
  for(const[el,x,y,k]of[[qv,150,80,up(u,.05,.14,.4,.47)],[qb,470,86,up(u,.53,.62,.9,.97)]])p.A(el,{x:0,y:0,transform:`translate(${x} ${f1(y-10*bmp(t*.9))}) scale(${(.6+.4*k).toFixed(3)})`,opacity:k*E})}]},
