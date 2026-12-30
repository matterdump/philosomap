"""List connections that look wrong.   python3 find.py [page]

It reads the connections in index.html and prints the ones worth a second look. It can't tell whether a claim is true:
it only finds dates that don't fit the label, and wording that argues with it. Most of what it prints is fine.
See notes/connections-check.md for what has been read and fixed so far.
"""
import json,re,sys,os
f=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.abspath(__file__))+'/../../index.html'
s=open(f,encoding='utf8').read();d=json.JSONDecoder()
i=s.index('const E=[[')+8;E,_=d.raw_decode(s[i:]);j=s.index('NM=[',i)+3;NM,_=d.raw_decode(s[j:])
P,_=d.raw_decode(s[s.index('const P={')+8:])
E=[(NM[e[0]],e[1],NM[e[2]],e[3]) for e in E]
KIND={'t':'taught','f':'was followed or drawn on by','r':'was argued against by','e':'was in conversation with'}
def years(t):
    "rough birth and death years from '1711–1776', 'c. 316–241 BCE', '8th century', 'born 1956'"
    bce='BCE' in t;m=re.match(r'\s*born (?:c\. )?(\d{3,4})',t)
    if m: return int(m[1]),2100
    n=[int(x) for x in re.findall(r'\d+',t)]
    if not n: return None
    if 'century' in t: c=n[0];return ((-c*100,-(c-1)*100) if bce else ((c-1)*100,c*100))
    if len(n)==1: return ((-n[0]-60,-n[0]) if bce else (n[0]-70,n[0])) if 'died' in t else ((-n[0]-30,-n[0]+30) if bce else (n[0]-30,n[0]+30))
    a,b=n[:2]
    if bce: return (-a,b) if t.count('BCE')==1 and t.strip().endswith(' CE') else (-a,-b)
    return a,(a//100*100+b if b<100<=a else b)
Y={n:years(v[1]) for n,v in P.items()}
def show(title,L):
    print(f'\n== {title}: {len(L)}')
    for a,k,b,t in L: print(f'  {a} ({P[a][1] if a in P else "school"}) {KIND.get(k,k)} {b} ({P[b][1] if b in P else "school"}): {t}')
pp=[e for e in E if Y.get(e[0]) and Y.get(e[2])];both=lambda a,b:min(Y[a][1],Y[b][1])-max(Y[a][0],Y[b][0])
show('in conversation, but their lives hardly overlap',[e for e in pp if e[1]=='e' and both(e[0],e[2])<18])
show('taught, but their lives hardly overlap',[e for e in pp if e[1]=='t' and both(e[0],e[2])<14])
show('the later one was born well before the earlier one',[e for e in pp if e[1] in 'ftr' and Y[e[0]][0]>Y[e[2]][0]+12])
show('the words suggest a likeness rather than contact',[e for e in E if e[1]!='r' and re.search(r"without (ever )?(having|knowing|reading|hearing)|never (read|heard|met)|had(n’t| not) (read|heard)|independently|didn’t know (of|about|his|her|that)|not known|nobody knows|by coincidence",e[3])])
show('followed, but the words describe a quarrel',[e for e in E if e[1]=='f' and re.search(r"\b(reject|refut|mock|laugh|disagree|quarrel|despis|scorn|nonsense|was wrong|had it wrong|broke with)",e[3])])
show('a line to or from a whole school: is it really about one person?',[e for e in E if '@' in e[0]+e[2] and e[1]!='m'])
print(f'\n{len(E)} connections in all')
