# python3 patch.py in.html out.html : adds four step-by-step sequences (skepticism, Twin Earth, Otto's notebook, zombies).
# Files: words.js, scenes.js. Every edit must match once.
import sys,os,re,json
D=os.path.dirname(os.path.abspath(__file__));rd=lambda n:open(os.path.join(D,n),encoding='utf8').read()
s=open(sys.argv[1],encoding='utf8').read()
def once(a,b):
    global s
    n=s.count(a);assert n==1,(n,a[:80]);s=s.replace(a,b)
assert '\nnotebook: { badge' not in s and "S.twinwater" not in s, 'already added'
once('const STEPS = {\n','const STEPS = {\n'+rd('words.js'))
once('\n// Scenes for the step-by-step thought experiments:','\nSTEPS.vat = STEPS.demon; // the brain in a vat opens the same sequence as the evil demon\n// Scenes for the step-by-step thought experiments:')
once("  // how much empty sky to leave out\n",rd('scenes.js').replace('  const tank = k0 => k0;\n','')+"  // how much empty sky to leave out\n")
# the badge: the vat earns the demon's
once("detail:{id:k,box:after}","detail:{id:Q.badge||k,box:after}")
# the end of a sequence can name its own reading list and heading
once("else root.append(readIt(k, Q.end.src));","else { const r = readIt(Q.end.key || k, Q.end.src); if (Q.end.rh) r.firstChild.textContent = Q.end.rh; root.append(r); if (Q.end.sep) { const m = el(\'p\', \'src2\', \'More in the Stanford Encyclopedia: \'); Q.end.sep.forEach(([u, t], i) => { const a = link(\'https://plato.stanford.edu/entries/\' + u + \'/\', t); if (i) m.append(\' and \'); m.append(a) }); m.append(\'.\'); root.append(m) } }")
once("F.length>1?'Read '+x[0].split(',')[0].split(' ').pop()+'’s paper here'","F.length>1?'Read '+(x[5]||x[0].split(',')[0].split(' ').pop()+'’s paper')+' here'")
# reading: free copies
src='''// reading for the four newer sequences
if(!SRC.skeptic){const uca='https://faculty.uca.edu/rnovy/Putnam--Brains%20in%20a%20vat.htm',d=SRC.demon[0],v=SRC.vat[0];
d[2]='';d[3]=d[1];v[3]=uca;
SRC.skeptic=[[d[0],d[1],'“Meditations on First Philosophy”',d[1],'',"Descartes"],[v[0],v[1],'“Brains in a Vat”',uca,'',"Putnam’s chapter"]];
SRC.twin.push(["Tyler Burge, “Individualism and the Mental” (1979)","https://openlearninglibrary.mit.edu/assets/courseware/v1/32c8bd7efaad136c5179bc2457111596/asset-v1:MITx+24.09x+3T2019+type@asset+block/17_burge_individualism_and_the_mental.pdf",'',"https://openlearninglibrary.mit.edu/assets/courseware/v1/32c8bd7efaad136c5179bc2457111596/asset-v1:MITx+24.09x+3T2019+type@asset+block/17_burge_individualism_and_the_mental.pdf",'',"excerpts from Burge"]);SRC.twin[0][5]="Putnam’s paper";
SRC.zombie.push(["David Chalmers, “Consciousness and its Place in Nature” (2003)","https://consc.net/papers/nature.html",'',"https://consc.net/papers/nature.html",'The argument in brief, on his own site.'])}
if(typeof STE!=='undefined')for(const[k,v]of[['twin',[['content-externalism','Externalism About the Mind']]],['notebook',[['content-externalism','Externalism About the Mind']]],['zombie',[['zombies','Zombies']]]])STE[k]??=v;
'''
once('const readIt=(k,s)=>{',src+'const readIt=(k,s)=>{')
# badges for the four
rects={}
for k in ['demon','twin','notebook','zombie']:
    m=re.search(r'data-t="%s"[^>]*>\s*<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"'%k,s);assert m,k;rects[k]=' '.join(m.groups())
once("const TE=[","const TE=["+''.join("['%s','%s','%s'],"%(k,n,rects[k]) for k,n in [('demon','The evil demon'),('twin','Twin Earth'),('notebook','Otto’s notebook'),('zombie','Zombies')]))
open(sys.argv[2],'w',encoding='utf8').write(s);print('ok')
