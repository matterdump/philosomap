#!/usr/bin/env python3
"""Puts the moving scenes of the step-by-step thought experiments into index.html. Safe to run again.
    python3 tools/scenes/build.py            into index.html
    python3 tools/scenes/build.py page.html  into a copy"""
import pathlib,re,sys
here=pathlib.Path(__file__).parent;page=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else here.parent.parent/'index.html'
F=sorted(here.glob('[0-9]*.js'),key=lambda f:(float(f.name.split('-')[0]),f.name));read=lambda f:f.read_text(encoding='utf8').rstrip()+'\n'
get=lambda n:next(read(f) for f in F if f.name.endswith(n))
NOTE='// (from tools/scenes/. Change it there and run build.py, not here)\n'
one=get('-style.js')+NOTE+get('-trolley.js')
two=NOTE+get('-kit.js')+''.join(read(f) for f in F if not re.search('-(style|kit|trolley|end).js$',f.name))+get('-end.js')
s=page.read_text(encoding='utf8')
def swap(start,end,new):
    """what stands between two lines of the page, the first of the starts that's there"""
    global s
    a=next((s.index(x) for x in start if x in s),None);assert a is not None,start
    b=s.index(end,a);s=s[:a]+new+s[b:]
swap(['// The style of the step-by-steps’ moving scenes',"// The style of the step-by-steps' moving scenes",'// Trolley scenes for the Philosomap sheet.'],'// a trolley scene for the sequence: answer 2',one)
swap([NOTE+'// The moving scenes of the step-by-step','// Scenes for the step-by-step thought experiments: black, white'],'// Runs one step-by-step thought experiment',two)
css=(here/'stage.css').read_text(encoding='utf8').strip()
s=re.sub(r'#info#info #con \.steps \.tscene\{--stage:.*?\n#info#info #con \.steps:has\(\.now:nth-child\(4n\+2\)\) \.tscene\{.*?(?=\n)',lambda m:css,s,count=1,flags=re.S)
assert css in s
s=s.replace('The scenes themselves keep their white drawings, on a coloured stage ----','The scenes are drawn like the map’s pictures (tools/scenes/), on a pale coloured stage ----')
page.write_text(s,encoding='utf8');print('built',len(one)+len(two),'characters of scenes')
