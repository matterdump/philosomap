from kit import art,paint,old
T='14'
paint('mask',{'0,1':'v20','2':'w0','4,6':'K','7,10':'w0','8':'K','9':'set:stroke=currentColor'},sw=20,mo=[('fill="var(--h)"','fill="var(--iw)"'),('stroke="var(--h)"','stroke="currentColor"'),('256 372 262 372L262 390C','268 372 276 372L276 391C'),("p.add(`<g>${[2,3,4,5,6].map(i=>p.e(i).outerHTML).join('')}</g>`)","p.add(`<g stroke=\"currentColor\">${[2,3,4,5,6].map(i=>p.e(i).outerHTML).join('')}<path fill=\"var(--iw)\" stroke=\"none\" d=\"M230 69H294V300H284V438H240V300H230Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M236 366Q262 360 288 366V388Q262 394 236 388Z\"/></g>`)")])
paint('temple',{'0':'y0','3':'o0','6':'r0','2,5,8':'w12','9':'w0','17':'y0','19':'K','20':'r16','21-24':'y0','26,27':''},sw=18,mo=[('<circle r="34" fill="currentColor"/>','<circle r="34" fill="var(--iy)" stroke="currentColor" stroke-width="14"/>')])
paint('sign',{'0':'g4.6','2':''},sw=15)
def crown(*c):
    q=''.join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x,y,r in c);return f'<g><g {{w28}}>{q}</g><g {{g}}{{-}}>{q}</g></g>'
paint('garden',{'0,9':'b11','1':crown((92,228,60),(54,256,37),(130,256,37)),'2,3,11,12':'','10':crown((424,236,56),(388,262,35),(460,262,35)),'4-8,13-17':'r6','18,19':'g13','20':'w13','21':'o12','23':'<g><path {w34} d="M198 468V322A58 58 0 0 1 314 322V468"/><path {sy}{w12} d="M198 468V322A58 58 0 0 1 314 322V468"/></g>'},sw=16)
paint('city',{'0':'w0','2':'v15','5':'y0','7':'y12','8':'o12','9':'b13','10,14':'w0','12,16':'r15','18':'s0','4,13,17':'K'},sw=16)
paint('utopia',{'0':'<path {g} d="M-84 472C-66 440 -14 424 60 420H452C526 424 578 440 596 472Z"/>','1,2':'g'+T,'3':'y0','5':'y14','7':'r12','8,9':'K','10.0,11.0':'y0','10.2,11.2':'w0','10.4,11.4':'r28','10.5,11.5,10.6,11.6':'K'},sw=16,mo=[('<path fill="currentColor" d="M-34 0H34L22 20H-22Z"/><path fill="currentColor" d="M-3 -6V-58L30 -8Z"/>','<path fill="var(--ib)" stroke="currentColor" stroke-width="12" d="M-34 0H34L22 20H-22Z"/><path fill="var(--iw)" stroke="currentColor" stroke-width="10" d="M-3 -10V-62L30 -12Z"/>')])
paint('eagle',{'0,1.0,2':'b14','3':'set:stroke=currentColor','4':'w14','5,9':'K','6':'set:stroke=currentColor;stroke-width=34','7':'sg14','8':'g12','10':'set:stroke-width=8'},sw=15)
paint('foxhog',{'0.0':'b16','0.1,2':'K','0.2,3':'set:stroke=currentColor','1':'o20'},sw=20)
paint('chariot',{'0':'w14','1':'b14','2':'K','3':'set:stroke=currentColor','4':'r'+T,'6':'<g><circle cx="150" cy="264" r="72" {w34}/><circle cx="150" cy="264" r="72" {sy}{w13}/></g>','8':'r12','9,12':'y13','10':'body:v46','13':'body:s46','17':'o13'},sw=14)
def smoke(d,a):return f'<path {{sa}}{{w{a}}} d="{d}"/>'
paint('hill',{'2':'g15','3':'','4':'g15','5':'','6-9':'g19','10':'g22'},sw=15)
paint('panopticon',{'0':'w0','2-14':'K','15':'r'+T,'16':'y0','18':'r'+T,'20':'y12','21':'w12','24':'','25':'g12'},sw=16)
paint('veil',{'0':'body:y34','1,2':'y14','9':'r16','10':'set:stroke=currentColor;stroke-width=11'},sw=16,mo=[('fill="currentColor" stroke="none"/><path stroke-width="${w}" d="M${x} ${h+r+w*.62}V${h+r+w*.62+r*2.6}"/>','fill="var(--iy)" stroke-width="14"/><path stroke-width="${w}" d="M${x} ${h+r+w*.62}V${h+r+w*.62+r*2.6}"/><path stroke="var(--i${x<200?\'v\':x<300?\'g\':\'s\'})" stroke-width="${w*.5}" d="M${x} ${h+r+w*.62}V${h+r+w*.62+r*2.6}"/>')])
paint('gavagai',{'0':'w20','1':'K','2':'sp17','3,4':'set:stroke=currentColor','6,7':''},sw=18)
paint('worlds',{'0.2':'r17','1.0.0':'s17','1.0.1-3':'g8','1.0.4':'set:stroke=currentColor;stroke-width=9'},sw=17,mo=[('<path fill="var(--h)" transform="matrix(${m})" d="${d}"/>','<path fill="var(--ig)" stroke="currentColor" stroke-width="8" stroke-linejoin="round" transform="matrix(${m})" d="${d}"/>'),
 ("""k='fill="currentColor"'""","""k='fill="var(--is)" stroke="currentColor" stroke-width="17" stroke-linejoin="round"'"""),('fill="none" stroke="var(--h)" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}"','fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}"'),
 ('<path ${k} stroke="currentColor" stroke-width="8" stroke-linejoin="round" d="M0 -122','<path ${k} d="M0 -122'),('<path ${k} stroke="currentColor" stroke-width="22" stroke-linejoin="round" d="${star}"','<path ${k} d="${star}"')])
paint('teleport',{'0,4':'s0','2,6':'a14','3,7':'a14','8.0.0,9.0.0':'y14','8.0.1,9.0.1':'body:r54','57':'y14','59.0':'a14','59.1':'set:stroke=currentColor'},sw=16)
paint('barns',{'2':'r0','5':'w0','8':'y0','13,14':'','15':'g17'},sw=16)
paint('twin',{'0,4':'s24','1,2,5,6':'g12'},sw=24,mo=[('r="126"','r="123"'),('p.add(`<g>${h}</g>`','p.add(`<g stroke="currentColor">${h}</g>`')])
paint('heap',{'0':'y26','1-13':'o0','14':'y14'},sw=22)
paint('mary',{'2':'w0','0.0':'w0','0.2':'a'+T,'0.4,0.5':'K','6.0':'body:g24','6.1':'set:fill=#dd6a6c;stroke=currentColor;stroke-width=13','8':'','9':'g13'},sw=16,mo=[('[0xc2,0x18,0x2b]','[0xdd,0x6a,0x6c]')])
paint('zombie',{'0.0.0':'body:g54','0.0.1':'body:g34','0.0.3,0.0.5,0.0.6':'v11','0.0.7':'v7','0.0.8':'g17','0.0.9':'K','1.0.0':'y17','1.0.1':'body:r58','2.0-3':'wrap:s12'},sw=17)
paint('pond',{'0.0.0,5.0.0':'y18','0.0.1':'body:r58','1':'s18','2':'set:stroke=currentColor','5.0.1':'body:v58','4.1':'body:b26'},sw=16)
art('violinist','''<g transform="translate(236 300) rotate(42)">
<path {b} d="M0 -130C40 -132 72 -108 74 -72C75 -46 52 -34 50 -10C48 18 92 34 94 92C96 146 56 176 0 176C-56 176 -96 146 -94 92C-92 34 -48 18 -50 -10C-52 -34 -75 -46 -74 -72C-72 -108 -40 -132 0 -130Z"/>
<path {K}{-} d="M-20 60H20L13 142H-13Z"/><path {w10} d="M-48 18C-66 34 -34 58 -52 78M48 18C66 34 34 58 52 78"/>
<path {o}{w17} d="M-19 -36L-13 -288H13L19 -36Z"/><path {w16} d="M-44 -308H44M-40 -342H40"/><path {b}{w17} d="M-17 -284V-352C-17 -384 28 -384 27 -354C26 -340 17 -338 17 -326V-284Z"/>
<path {sw}{w6} d="M-5 -280L-7 64M6 -280L7 64"/><path {w13} d="M-32 34H32"/></g>
<g><path {w20} d="M92 160L420 400"/><path {sw}{w7} d="M92 160L420 400"/><path {w16} d="M82 178L92 160"/></g>''',20)
paint('notebook',{'0':'set:visibility=hidden','0.0':'w16','1.0':'r20','1.1':'w14','3.0':'y14','3.1':'set:stroke=currentColor','3.2':'w14','3.3':'K'},sw=16,mo=[('fill="var(--h)"','fill="var(--iw)"')])
paint('experience',{'0':'y22','1':'body:r64','4':'v18','6':'a20','8':'w0','10':'K','11':'sy','12':'r9','13':'y9','14':'g9'},sw=18,mo=[('stroke="var(--h)"','stroke="var(--iy)"'),('<path fill="currentColor" d="M0 -26','<path fill="var(--iy)" stroke="currentColor" stroke-width="12" stroke-linejoin="round" d="M0 -26')])
paint('newcomb',{'0':'s0','2':'<path {w}{w16} d="M0 170L56 110H286L230 170ZM286 110V410L230 470V170Z"/>','3':'g14','4':'w10','6':'v16','7':'y16','8':'v16','9':'<text x="471" y="396" text-anchor="middle" style="font-size:210px;font-weight:800;fill:currentColor;">?</text>'},sw=16,mo=[
 ('rx="5" fill="var(--h)"','rx="5" fill="var(--ig)"'),('<circle r="46" fill="currentColor"/><circle r="35" fill="none" stroke="var(--h)" stroke-width="6"/>','<circle r="40" fill="var(--iy)" stroke="currentColor" stroke-width="15"/>'),('font-size:54px;font-weight:800;fill:var(--h)','font-size:54px;font-weight:800;fill:currentColor'),
 ('r="27" fill="currentColor"/>','r="25" fill="var(--iw)" stroke="currentColor" stroke-width="8"/>'),('font-size:44px;font-weight:800;fill:var(--h)','font-size:40px;font-weight:800;fill:currentColor')])
paint('beauty',{'0':'b16','1':'y16','2':'s16','3':'y18'},sw=17)
paint('future',{'0,1':'g16'},sw=16,mo=[('<circle cx="402" cy="244" r="22" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="30" d="M404 286V344"/>','<circle cx="402" cy="244" r="20" fill="var(--iy)" stroke="currentColor" stroke-width="13"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="36" d="M404 290V344"/><path fill="none" stroke="var(--ir)" stroke-linecap="round" stroke-width="16" d="M404 290V344"/>'),('fill="var(--h)" stroke="currentColor" stroke-width="10"','fill="var(--iw)" stroke="currentColor" stroke-width="14"')])
paint('euthyphro',{'0':'w17','2':'y15','3':'body:r44'},sw=16)
paint('nonidentity',{'0,2':'y15','1':'r15','3':'s15','5,6':'w'},sw=15)
paint('addition',{'0':'s17','1':'y17','5':'r14'},sw=17)
paint('black',{'0':'y16','1':'v16','2':'a16','4':'r12'},sw=16,mo=[('<path fill="currentColor" d="M-14','<path fill="var(--iy)" stroke="currentColor" stroke-width="13" stroke-linejoin="round" d="M-14')])
paint('bodyswap',{'0,2':'y16','1':'r16','3':'s16','4':'s12','6':'K'},sw=16)
paint('whereami',{'0':'s16','1':'a14','2':'p14','4':'y15','5':'r15'},sw=16)
paint('fish',{'0':'body:b38','1.0,1.2':'y14','1.1':'r14','1.3':'v14','3.0':'o14','4.0':'y14','3.1,4.1':'K'},sw=17)
paint('ox',{'0.0,1.0':'b15','1.1':'body:w30','1.2,1.3':'K','1.4':'p12','3.0':'w14','3.1':'K'},sw=16)
paint('mastery',{'0.0':'body:o32','0.1,1.0':'y14','0.2':'r14','0.3':'y13','1.1':'s14','2.1,3':'a14'},sw=16)
paint('waiter',{'0.0':'y14','0.1':'K','0.2':'r14','0.3':'w14','1.2':'w12','1.3':'g13'},sw=16)
C=old('trolley')[3].get('d')
P={};cl='rvgsoy'
for i in range(6):P[f'{18+i}.0']='y30';P[f'{18+i}.1.0']='body:'+cl[i]+'72'
paint('trolley',{'1':'K','2':'y16','3':f'<g><path {{w}}{{-}} d="M60 90H530V200H60Z"/><path fill="var(--ir)" fill-rule="evenodd" stroke-width="16" d="{C}"/></g>','4':'K','5,7,9,11':'a13','6,8,10,12':'K','13':'a11','14':'y11','24-29':'s9','30.0':'a13','30.1.1':'r13',**P},sw=16,mo=[
 ('<path fill="var(--h)" stroke="var(--h)" stroke-width="24" stroke-linejoin="round" d="M100 30','<path stroke="none" d="M100 30'),('<path fill="currentColor" fill-rule="evenodd" stroke="var(--h)" stroke-width="16" stroke-linejoin="round" style="paint-order:stroke"/>','<path fill="var(--ir)" fill-rule="evenodd" stroke="currentColor" stroke-width="13" stroke-linejoin="round"/>'),("hit.setAttribute('fill','transparent')","hit.setAttribute('fill','transparent');hit.setAttribute('stroke','none')"),("h.setAttribute('fill','transparent')","h.setAttribute('fill','transparent');h.setAttribute('stroke','none')")])
paint('vat',{'0.0':'set:fill=var(--is)','1.0':'p24'},sw=22,mo=[('<circle r="13" fill="var(--h)"','<circle r="13" fill="var(--iy)"'),('<path fill="var(--h)" stroke="currentColor" stroke-width="9" stroke-linejoin="round" d="M436 114','<path fill="var(--iw)" stroke="currentColor" stroke-width="14" stroke-linejoin="round" d="M436 114')])
paint('bat',{'0.0,0.2.0,0.3':'v26','0.1,0.2.1':'set:stroke=currentColor;stroke-width=14','0.4':'set:stroke-width=22'},sw=26)
g=old('ghost')[0].get('d');i=g.index('M371.03')
art('ghost',f'<path {{w}} d="{g[:i].strip()}"/><path {{K}}{{-}} d="{g[i:]}"/>',26,[('p.W(0,(x,y)=>','for(const i of[0,1])p.W(i,(x,y)=>'),('p.O(0,1-.45*bmp(t*.4)*E)','for(const i of[0,1])p.O(i,1-.45*bmp(t*.4)*E)')])
# the nine that show only in an opened stream
paint('turing',{**{f'0.{i}':'wy'[i%2]+'17' for i in range(6)},'1-6':'set:stroke=none','7':'r17'},sw=17)
paint('thales',{'0':'w20','2':'K','3':'s0','4-7':'body:r36','8':'y16'},sw=18)
paint('atoms',{'0':'w20','4.0,4.3':'r13','4.1,4.2':'y13','5.0,6.0,7.0':'s14'},sw=15)
paint('jupiter',{'1':'b20','2':'y20','3':'o20','5':'r11','6-9':'w14'},sw=20)
paint('arendttable',{'0.1':'b20','0.2':'K','0.3':'s16','0.5':'w12','0.6':'y11','1,4,8':'y18','2':'body:v50','5':'body:r50','9':'body:g50'},sw=20)
paint('meditations',{'1,3':'r17','2,4':'K','6':'w18','7':'K','8':'r18','9':'y15','11':'y14','12':'K','13':'w17'},sw=17)
paint('dynasties',{'0':'y20','1':'K','2':'s20','3':'K','6,7':'r14'},sw=20)
paint('lightbeam',{'0.0':'r18','0.1':'y18','0.2':'K','2':'y0','3':'set:stroke-width=14','4':'set:stroke-width=9','5.0':'body:v52','5.1':'w16','5.2':'y0'},sw=20)
paint('arc',{'1':'r16','4':'r14','5.1,6.1':'y16','7.0':'s16','7.1':'g8','7.2,7.3':'set:stroke-width=7'},sw=18)
