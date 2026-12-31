from kit import art
art('owl','''
<g><path {b} d="M110 26C150 44 196 50 256 50C316 50 362 44 402 26C408 66 402 98 392 122C424 168 436 226 432 284C428 368 376 430 306 446H206C136 430 84 368 80 284C76 226 88 168 120 122C110 98 104 66 110 26Z"/><path {w}{-} d="M256 212C322 212 348 262 344 318C340 384 304 420 256 426C208 420 172 384 168 318C164 262 190 212 256 212Z"/></g>
<g><circle {y} cx="190" cy="148" r="54"/><circle {y} cx="322" cy="148" r="54"/><path {o} {w16} d="M256 172L282 204L256 250L230 204Z"/></g>
<g {K}{-}><circle cx="196" cy="150" r="25"/><circle cx="316" cy="150" r="25"/></g>
<path {w15} d="M122 236C118 314 136 368 178 408M390 236C394 314 376 368 334 408M200 290Q216 312 232 290M280 290Q296 312 312 290M240 332Q256 354 272 332M206 370Q222 390 238 370M274 370Q290 390 306 370"/>
<path {w18} d="M206 448V488M180 488L206 464L232 488M306 448V488M280 488L306 464L332 488"/>''',None,
'''owl:p=>{const W='<path fill="var(--ib)" stroke="currentColor" d="M396 176C440 138 510 116 570 92C588 116 574 142 556 150C578 162 566 190 540 192C556 210 540 236 512 232C522 254 502 276 478 268C476 298 442 318 404 340Z"/>',r=p.add(W,0),l=p.add(`<g><g transform="translate(512 0) scale(-1 1)">${W}</g></g>`,0),b=p.g('0','1','2','3'),f=p.g(4),L=p.add('<g fill="var(--ib)" stroke="none"><path d="M136 94H244V202H136Z"/><path d="M268 94H376V202H268Z"/></g>',3),lids=[...L.children],e=p.g(2),all=p.g(r,l,b,f);
 return[4,(u,t,E)=>{const k=up(u,.3,.4,.84,.93),q=k*sin(t*15),y=-70*k-22*k*sin(t*15+1);p.R(r,-6+30*q,400,230,0,0,.05+.68*k,1);p.R(l,6-30*q,112,230,0,0,.05+.68*k,1);p.M(all,0,y);p.O(r,k>0?1:0);p.O(l,k>0?1:0);p.M(e,14*(up(u,.03,.07,.12,.15)-up(u,.13,.17,.22,.26)));const v=Math.max(up(u,.25,.265,.275,.29),up(u,.9,.915,.925,.94),up(u,.0,.01,.02,.03));lids.forEach((x,i)=>p.A(x,{transform:`translate(0 ${94*(1-v)}) scale(1 ${v})`}));p.O(L,v>.02?1:0)}]},''')
art('tortoise','''
<path {g} d="M78 322L58 390H128L152 330Z"/><path {g} d="M282 330L306 390H374L352 322Z"/><path {g} d="M40 300L2 330L62 334Z"/>
<g><path {g} d="M352 332C400 330 420 304 416 264C412 218 440 190 474 192C510 196 524 230 514 258C506 284 482 292 464 290C458 342 412 366 352 360Z"/><circle {K}{-} cx="478" cy="232" r="13"/></g>
<g><path {o} d="M34 300C40 194 110 112 214 112C318 112 388 194 394 300Z"/><path {y}{w14} d="M164 176H264L302 238L266 296H162L126 238Z"/><path {w14} d="M164 176L134 138M264 176L294 138M126 238H48M302 238H380"/><path {b} d="M22 296H406Q420 296 420 312Q420 334 396 334H32Q8 334 8 312Q8 296 22 296Z"/></g>''',None,
'''tortoise:p=>{const w=p.g('0-4');return[0,(u,t,E)=>{const s=sin(t*4);p.R(1,20*s*E,318,330);p.R(0,-20*s*E,112,330);p.R(3,5*sin(t*2)*E,392,330,8*sin(t*2)*E,0);p.M(w,14*sin(t*1)*E,-5*abs(s)*E)}]},''')
WING='''<path {v} d="M262 250C330 260 426 296 416 374C406 442 340 452 312 412C288 378 266 322 262 250Z"/><path {p} d="M264 246C284 104 400 14 478 40C524 60 500 156 452 214C414 262 336 282 264 246Z"/><circle {y}{-} cx="412" cy="124" r="42"/><circle {w}{-} cx="352" cy="354" r="28"/>'''
art('butterfly',f'''<g transform="rotate(30 256 256)"><g transform="matrix(.62 -.287 0 1 97.28 73.41)">{WING}</g><g transform="matrix(-1.08 .141 0 1 532.48 -35.98)">{WING}</g><path {{K}}{{-}} d="M256 136C282 136 286 172 279 202C284 262 278 340 264 418C260 428 250 428 247 418C232 340 226 262 233 202C226 172 230 136 256 136Z"/><path {{w16}} d="M250 146C240 104 214 78 180 70M262 146C263 108 272 84 292 66"/></g><path {{w20}} stroke-dasharray="1 38" d="M150 440C100 520 -60 540 -85 440C-100 360 -10 345 15 405C45 480 -70 575 -200 565"/>''',26)
art('couch','''
<g><path {b} d="M92 388H420V420H92Z"/><path d="M92 412L78 440M420 412L434 440"/></g>
<path {v} d="M112 78H400C452 78 474 146 470 226L404 320H108L42 226C38 146 60 78 112 78Z"/>
<path {p} d="M102 304Q256 288 410 304Q426 306 426 324V392H86V324Q86 306 102 304Z"/>
<path {v} d="M58 204C102 200 124 238 124 288V412H60L46 318C2 306 -6 210 58 204Z"/><path {v} d="M454 204C410 200 388 238 388 288V412H452L466 318C510 306 518 210 454 204Z"/>
<g {K}{-}><circle cx="188" cy="176" r="13"/><circle cx="256" cy="176" r="13"/><circle cx="324" cy="176" r="13"/></g>''',None,
'''couch:p=>{const w=p.g('0-2'),q=p.add('<g><path fill="var(--iw)" stroke="currentColor" d="M172 108H340Q360 108 360 128V194Q360 214 340 214H250L216 250L222 214H172Q152 214 152 194V128Q152 108 172 108Z"/><g fill="currentColor" stroke="none"><circle cx="206" cy="161" r="14"/><circle cx="256" cy="161" r="14"/><circle cx="306" cy="161" r="14"/></g></g>'),D=[...q.children[1].children];return[3.6,(u,t)=>{const k=up(u,.04,.1,.88,.95),j=k*(u<.3?sin((u-.04)*60)*(1-ss(.05,.3,u))*.4+1:1);p.W(2,(x,y)=>[x,y+26*j*(y<330?sin(cl((x-100)/312)*Math.PI):0)]);p.R(w,0,256,400,0,0,1+.02*j,1-.03*j);p.O(5,1-k);p.R(q,0,216,240,0,0,up(u,.2,.28,.86,.94));D.forEach((c,i)=>p.M(c,0,-10*Math.max(0,sin(t*6-i*.9))))}]},''')
art('clock','''
<path {w30} d="M156 396L116 440M356 396L396 440"/>
<path {y} d="M86 214C64 184 62 140 88 110C116 76 166 66 206 96Z"/><path {y} d="M426 214C448 184 450 140 424 110C396 76 346 66 306 96Z"/><path {w26} d="M256 124V78M228 70H284"/>
<g><circle {s} cx="256" cy="290" r="156"/><circle {w}{w16} cx="256" cy="290" r="112"/></g>
<g><path {w24} d="M256 290H316M256 290L190 224"/><circle {r}{w12} cx="256" cy="290" r="19"/></g>''',None,
'''clock:p=>{const A=p.g('0-5'),w=p.rays('M20 60L-14 34M2 118L-40 110M64 8L50 -34M492 60L526 34M510 118L552 110M448 8L462 -34',18);return[2.4,(u,t,E)=>{const k=up(u,.02,.05,.66,.7);p.R(A,6*sin(t*75)*k,256,290,0,-10*abs(sin(t*28))*k);p.R(1,9*sin(t*90)*k,170,170);p.R(2,-9*sin(t*90)*k,342,170);p.R(5,360*ss(.1,.95,u),256,290);w(k*(sin(t*30)>0?1:.35))}]},''')
art('dice','''
<path {r} d="M256 40L450 150V374L256 486L62 374V150Z"/><path {k}{-} opacity=".2" d="M450 150V374L256 486V262Z"/><path {p} d="M256 40L450 150L256 262L62 150Z"/><path d="M256 262V486"/>
<g {w}{-}><g transform="matrix(190 110 -190 110 256 42)"><circle cx=".5" cy=".5" r=".18"/></g><g transform="matrix(190 110 0 220 66 152)"><circle cx=".28" cy=".3" r=".15"/><circle cx=".72" cy=".72" r=".15"/></g><g transform="matrix(190 -110 0 220 256 262)"><circle cx=".25" cy=".77" r=".13"/><circle cx=".52" cy=".5" r=".13"/><circle cx=".78" cy=".24" r=".13"/></g></g>''')
art('hemlock','''
<path {o} d="M0 150C4 226 120 272 232 282C240 306 236 326 212 340C176 350 150 358 146 382H366C362 358 336 350 300 340C276 326 272 306 280 282C392 272 508 226 512 150Z"/><ellipse {b} cx="256" cy="150" rx="256" ry="50"/><path {sw}{w16} d="M74 226C108 244 146 254 186 259"/><path {g}{w12} d="M40 160C80 192 432 192 472 160C432 126 80 126 40 160Z"/>''',26,
'''hemlock:p=>{const c=p.g('0-3');return[0,(u,t,E)=>{p.R(c,5*sin(t*3)*E,256,378);p.X(3,'M40 160C80 192 432 192 472 160C432 126 80 126 40 160Z','M40 168C80 206 432 182 472 152C432 116 80 136 40 168Z',.5*(1+sin(t*3))*E)}]},''')
TREE='M0 -120L34 -66H18L46 -24H9V0H-9V-24H-46L-18 -66H-34Z'
art('school',f'''<g transform="translate(-14 28)"><g><path {{w}} d="M226 262H536V456H226Z"/><path {{y}} d="M46 262L136 170L226 262V456H46Z"/></g>
<path {{r}} d="M118 146H428L566 274H240L136 168L28 280L4 258Z"/>
<path {{r}} d="M90 72L148 4L206 72Z"/><path {{s}} d="M108 72H188V146H108Z"/>
<path {{y}} {{w14}} d="M148 -46H214L198 -27L214 -8H148Z"/>
<path {{y}} {{w12}} d="M148 82C166 82 168 98 170 112L178 126H118L126 112C128 98 130 82 148 82Z"/><circle {{K}}{{-}} cx="148" cy="134" r="8"/>
<path {{b}} {{w16}} d="M100 456V352A36 36 0 0 1 172 352V456Z"/><path d="M148 4V-46" {{w14}}/>
<circle {{s}} {{w14}} cx="136" cy="250" r="22"/>
<path {{s}} {{w16}} d="M264 306H318V388H264ZM356 306H410V388H356ZM448 306H502V388H448Z"/><path {{w10}} d="M291 306V388M264 347H318M383 306V388M356 347H410M475 306V388M448 347H502"/></g>
<path {{g}}{{w13}} transform="translate(610 496) scale(1.4)" d="{TREE}"/><path {{w16}} d="M-50 498H706"/>''',20)
art('ship','''
<path {w20} d="M172 26L182 250M344 52L352 250"/><path {w17} d="M120 412L64 490M176 420L120 498M232 424L176 502M288 422L232 500M344 416L288 494"/>
<path {w} d="M62 72C120 56 210 54 266 74C296 122 300 182 290 236C230 220 130 224 74 250C84 192 92 132 62 72Z"/><path {sr}{w26} d="M124 74C144 120 142 178 130 224M206 72C226 116 226 172 216 212"/>
<path {w} d="M282 98C336 80 396 86 428 104C456 152 456 198 444 246C400 230 352 232 306 246C314 196 306 142 282 98Z"/><path {sr}{w26} d="M352 96C372 138 374 184 364 226"/>
<path {b} d="M34 238L68 264C58 282 60 292 62 302C150 326 330 302 440 284C462 264 476 248 476 216L496 208C516 252 500 292 474 314C462 362 476 386 500 392V414C440 436 260 446 140 418C60 396 20 302 34 238Z"/><path {sy}{w14} d="M92 338C190 356 300 346 392 328"/><circle {w}{w12} cx="438" cy="358" r="24"/><circle {K}{-} cx="442" cy="358" r="9"/>''',None,
'''ship:p=>{const w=p.g('0-9');return[0,(u,t,E)=>{const f=t*4.6;p.W(1,(x,y)=>{const k=ss(424,478,y);return[x+k*E*34*sin(f),y-k*E*20*(1-cos(f+.9))*.5]});for(const q of[2,3,4,5])p.W(q,(x,y)=>[x+E*9*sin(t*2.6)*sin((y-70)/60),y]);p.R(w,2.4*sin(t*2.3)*E,256,400,6*sin(f)*E,5*sin(t*2.3+1)*E)}]},''')
DROP='M0 -20C10 -4 14 4 14 12A14 14 0 0 1 -14 12C-14 4 -10 -4 0 -20Z'
art('sisyphus',f'''<g transform="translate(512 0) scale(-1 1)"><path {{g}} d="M-60 230L590 533H-160Q-150 330 -60 230Z"/><circle {{a}} cx="142" cy="186" r="112"/><path {{w20}} d="M-6 66L-96 24M-28 118L-150 61M-24 180L-108 141"/><g transform="translate(246 104) rotate(20 200 160) scale(.86)"><g><circle {{y}} cx="318" cy="46" r="46"/><g><path {{w66}} d="M284 138L240 230"/><path {{sr}}{{w32}} d="M284 138L240 230"/></g><path {{w30}} d="M292 130L370 166L428 112M272 126L190 150L150 88"/><path {{w36}} d="M246 244L338 262L352 366M236 242L176 322L72 318"/></g></g><g {{s}}{{w12}}><path transform="translate(438 92) rotate(-52) scale(1.4)" d="{DROP}"/><path transform="translate(484 46) rotate(-22) scale(1.4)" d="{DROP}"/><path transform="translate(548 34) rotate(10) scale(1.4)" d="{DROP}"/></g></g>''',24,[('<g fill="none" stroke="var(--h)" stroke-width="13" stroke-linecap="round"><path d="M88 122','<g fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round"><path d="M88 122'),
('<circle r="37" cx="158" cy="-236" fill="currentColor" stroke="none"/><path stroke-width="53" d="M186 -172L240 -112"/>','<circle r="40" cx="158" cy="-240" fill="var(--iy)" stroke-width="20"/><path stroke-width="56" d="M186 -172L240 -112"/><path stroke="var(--ir)" stroke-width="28" d="M186 -172L240 -112"/>'),
('<g fill="currentColor" stroke="none"><path d="M196 -278','<g fill="var(--is)" stroke-width="10"><path d="M196 -278')])
art('beetle','''
<path {o} d="M96 122L56 12H456L416 122Z"/><path {v} d="M96 122H416L494 338H18Z"/>
<g><path {w15} d="M196 214L142 188L126 214M188 256L128 254L104 280M196 296L146 312L132 344M316 214L370 188L386 214M324 256L384 254L408 280M316 296L366 312L380 344"/><g><path {w14} d="M234 156L212 128M278 156L300 128"/><path {s}{w17} d="M206 210C206 166 228 150 256 150C284 150 306 166 306 210Z"/><path {g}{w17} d="M256 200C304 200 332 232 332 282C332 340 300 372 256 372C212 372 180 340 180 282C180 232 208 200 256 200Z"/><path {w14} d="M256 200V372"/></g></g>
<path {o} d="M18 338H494V476H18Z"/><path {y}{w14} d="M228 338H284V392H228Z"/>''',None,
'''beetle:p=>{const P=p.parts('2.0',0,1,2,3,4,5),W=[[196,214],[188,256],[196,296],[316,214],[324,256],[316,296]],l=p.add('<path fill="var(--io)" stroke="currentColor"/>',3),a=p.g(0,1,2,l,3,4),q=p.add('<text x="256" y="446" text-anchor="middle" style="font-size:110px;font-weight:800;fill:var(--iw)">?</text>');
 return[7,(u,t,E)=>{const k=ss(.08,.18,u)-ss(.36,.46,u)+ss(.6,.7,u)-ss(.86,.97,u),y=122-110*cos(k*Math.PI)+(k>.5?(338-232)*ss(.5,1,k):0),x=li(56,18,k);p.A(0,{display:'none'});p.A(l,{d:`M96 122L${f1(x)} ${f1(y)}H${f1(512-x)}L416 122Z`});const gone=u>.3&&u<.65;p.O(2,gone||k>.55?0:1);P.forEach((e,i)=>p.R(e,10*sin(t*16+i*2.1)*E,...W[i]));p.M(2,0,5*sin(t*7)*E);const sh=(up(u,.2,.22,.32,.35)+up(u,.73,.75,.82,.85))*sin(t*50);p.R(a,1.6*sh,256,476,4*sh,0);const Q=up(u,.18,.22,.34,.38)+up(u,.7,.74,.84,.88)+up(u,.46,.5,.56,.6);p.O(q,Q);p.O(4,1-Q)}]},''')
R0='M0 25C5 37 14 36 24 33C36 29 42 36 50 47C56 57 62 63 72 63C86 63 88 54 95 47C104 37 118 36 126 50C133 63 136 74 151 74C168 74 174 51 191 50C198 50 203 54 205 57'
R1='M16 6C24 9 24 14 20 20C15 28 16 32 23 34';R2='M8 64C24 66 28 44 48 46'
art('river',f'''<g><path {{w11}} d="{R0}"/><path {{w7}} d="{R1}"/><path {{w7}} d="{R2}"/><path {{ss}}{{w5.4}} d="{R0}"/><path {{ss}}{{w2.6}} d="{R1}"/><path {{ss}}{{w2.6}} d="{R2}"/><path id="rvp" class="tp" stroke="none" d="M58 34Q118 14 190 34"/><text style="font:italic 700 17.5px 'Alegreya Sans',sans-serif;fill:currentColor;stroke:none;letter-spacing:1.2px;dominant-baseline:auto;text-anchor:middle"><textPath href="#rvp" startOffset="50%">Same River</textPath></text></g>''',3,
'''river:p=>{const q=p.add(`<path fill="none" stroke="var(--iw)" stroke-width="1.6" stroke-dasharray="5 11" d="${p.e('0.3').getAttribute('d')}"/>`,'0.6'),w=p.g('0.7');
 return[0,(u,t,E)=>{p.A(q,{'stroke-dashoffset':-t*26,opacity:E});const f=(x,y)=>[x,y+E*2.2*(sin(x/16-t*4))];for(const i of['0.0','0.1','0.2','0.3','0.4','0.5',q])p.W(i,f);p.R(w,1.6*sin(t*2.2)*E,124,26,0,2*sin(t*3.1)*E)}]},''')
