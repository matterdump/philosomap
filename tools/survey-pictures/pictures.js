// Nineteen pictures for the survey questions the map didn't ask yet. Black (currentColor) and transparent only.
// Some shapes come from game-icons.net (CC BY 3.0, by Lorc, Delapouite and contributors); the rest are drawn here in the map's own style.
// make(icons) takes the "icons" object of the npm package @iconify-json/game-icons and returns {key:{w,h,svg}}.
exports.make=icons=>{
const C='currentColor';
const gi=(n,x,y,s,extra='')=>`<g transform="translate(${x} ${y}) ${extra} scale(${s})">${icons[n].body}</g>`;
const ln=(d,w=11,c=C)=>`<path fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" d="${d}"/>`;
const fl=(d,c=C)=>`<path fill="${c}" fill-rule="evenodd" d="${d}"/>`;
const ground=(a,b,y=496)=>ln(`M${a} ${y}H${b}M${a+(b-a)*.28|0} ${y+20}H${a+(b-a)*.58|0}`);
const grass=x=>ln(`M${x} 478L${x+8} 494M${x+12} 472V494M${x+25} 479L${x+16} 494`,9);
const man=(x,s,arms,legs='M-10 -92L-16 -48L-14 -8M10 -92L18 -48L18 -8',more='')=>`<g transform="translate(${x} 488) scale(${s})"><circle cx="0" cy="-240" r="38" fill="${C}"/>${ln('M0 -168V-106',54)}${ln(arms,24)}${ln(legs,29)}${more}</g>`;
const text=(t,x,y,z)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="700" text-anchor="middle" fill="${C}">${t}</text>`;
const P={};
const add=(k,w,h,...b)=>P[k]={w,h,svg:b.join('')};
// Hume: the hogshead, and the key on its leather thong
add('winekey',640,530,gi('barrel',-20,-14,1),gi('skeleton-key',392,250,.46),ln('M418 284C372 240 384 176 440 168C500 160 520 214 476 246C452 264 432 270 418 284',10),ground(20,620));
add('web',500,500,gi('spider-web',-6,-6,1));
add('calf',620,530,gi('cow',40,95,1),ground(20,600),grass(24),grass(548));
add('armchair',560,560,`<mask id="mk-arm"><rect x="-50" y="-50" width="700" height="700" fill="#fff"/><g transform="translate(74 150) scale(.8)" color="#000" stroke="#000" stroke-width="46" stroke-linejoin="round">${icons.armchair.body}</g></mask><g mask="url(#mk-arm)">${gi('small-fire',-6,20,.56)}${gi('flame',128,-24,.6)}${gi('small-fire',566,20,.56,'scale(-1 1)')}</g>`,gi('armchair',74,150,.8),ground(20,540,548));
add('boohurrah',700,470,gi('thumb-up',-20,0,.68),gi('thumb-down',356,8,.68),text('Hurrah!',160,440,84),text('Boo!',530,440,84));
add('murderer',690,530,gi('door',250,-26,1.02),man(130,1.35,'M-14 -182L-46 -140L-30 -94M14 -182L56 -186L74 -226','M-10 -92L-26 -48L-34 -8M10 -92L28 -50L30 -8'),ln('M212 262L246 82',16),fl('M236 72L250 142C284 150 306 138 320 112C308 90 280 66 236 72Z'),ground(20,670,500));
add('lottery',540,500,gi('ticket',12,-6,1));
add('doorknob',360,520,fl('M90 20H270A30 30 0 0 1 300 50V470A30 30 0 0 1 270 500H90A30 30 0 0 1 60 470V50A30 30 0 0 1 90 20ZM180 60A112 112 0 1 0 180.1 60ZM180 330A36 36 0 0 0 158 394L144 456H216L202 394A36 36 0 0 0 180 330Z'),`<circle cx="180" cy="172" r="88" fill="${C}"/>`,ln('M126 162A56 56 0 0 1 168 118',13,'#fff'));
add('lastman',760,530,gi('pine-tree',290,-8,.98),man(170,1.25,'M-14 -182L-46 -140L-26 -96M14 -182L62 -170L96 -190','M-10 -92L-24 -48L-30 -8M10 -92L28 -50L28 -8'),ln('M250 292L332 226',14),fl('M318 206L350 246C374 236 384 212 376 184C350 180 326 188 318 206Z'),fl('M20 440H84L92 488H12ZM672 440H720L728 488H662Z'),ground(10,750));
add('geneedit',560,520,gi('dna2',-10,0,1),gi('scissors',500,290,.46,'rotate(8) scale(-1 1)'));
add('elephant',480,740,gi('world',150,0,.36),gi('elephant',52,150,.72),gi('tortoise',44,416,.76),ln('M60 722H420',11));
add('spectacles',560,300,gi('spectacle-lenses',22,-108,1));
add('novehicles',560,530,`<circle cx="230" cy="170" r="146" fill="none" stroke="${C}" stroke-width="26"/>`,`<mask id="mk-car"><rect width="600" height="600" fill="#fff"/>${ln('M128 66L332 274',46,'#000')}</mask><g mask="url(#mk-car)">${gi('city-car',112,60,.46)}</g>`,ln('M130 70L330 270',28),ln('M230 332V488',24),gi('fruit-tree',340,262,.46),ground(20,540),grass(80));
add('rider',560,530,gi('cavalry',18,2,.98),ground(20,540));
add('twoleaves',700,400,gi('linden-leaf',0,20,.62),gi('linden-leaf',380,20,.62),text('=',349,232,110));
add('dogpaths',680,530,gi('sitting-dog',-20,160,.65),ln('M470 60V488',24),fl('M486 60H620L656 92L620 124H486ZM454 144H320L284 176L320 208H454ZM486 228H620L656 260L620 292H486Z'),ground(20,660),grass(350),grass(590));
{const arm=[0,60,120,180,240,300].map(a=>`<g transform="rotate(${a})">${ln('M0 0V-176M0 -70L-34 -104M0 -70L34 -104M0 -118L-40 -158M0 -118L40 -158',17)}</g>`).join('');
add('snowwhite',620,490,`<g transform="translate(310 190)">${arm}</g>`,text('“Snow is white”',310,466,80));}
add('catmat',620,440,gi('cat',52,-62,1),ln('M60 412H560',34),ln('M34 398V426M20 398V426M586 398V426M600 398V426',7));
add('grandfather',760,570,gi('backward-time',256,-34,.5),`<g transform="translate(0 48)">${man(120,1.2,'M-12 -182L30 -150L86 -166M12 -182L70 -186','M-10 -92L-26 -48L-38 -8M10 -92L30 -52L34 -8')}${ln('M160 268L330 262',13)}${ln('M150 272L176 292',20)}<g transform="translate(630 488) scale(1.15)"><circle cx="-26" cy="-222" r="36" fill="${C}"/>${ln('M-8 -156L6 -104',52)}${ln('M-20 -166L-46 -128L-66 -112',22)}${ln('M0 -92L-10 -48L-12 -8M12 -92L22 -48L20 -8',28)}${ln('M-84 -112C-84 -128 -62 -128 -62 -110V-4',11)}</g>${ground(20,740)}</g>`);
return P};
