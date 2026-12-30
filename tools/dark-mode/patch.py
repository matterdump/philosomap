import sys,re
src,out=sys.argv[1:3]; s=open(src,encoding='utf8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# 1. the map part of the night styles
a=s.index('html.night{--bg:#0f1117;--ink:#ece9e1'); b=s.index('/* controls: quiet surfaces, one amber action */')
s=s[:a]+'''html.night{--bg:#0f1117;--ink:#d3d5dc;--soft:#9da3b1;--line:#2c313d;--red:#ff9ba2;
--surface:#1a1e27;--raised:#262c38;--accent:#ffd36b;--mi:#0f1117}
/* the streams keep their daytime colours and dark lettering. Only the page around them goes dark, and it shows through as the lines between them */
html.night #map .s{stroke:#0f1117;stroke-width:2.4;stroke-opacity:1}
html.night #map .bd{fill:#0f1117}
html.night #map .s:focus-visible{stroke:#fff;stroke-width:4}
/* schools and ages: the daytime label turned inside out, dark letters with a pale edge */
html.night #map:not(.dim) :is(.name,.axl) text,html.night #map.dim :is(.name,.axl).in:not(.on):not(.hot) text{fill:#0f1117;stroke:#fffdf6}
html.night #map:not(.dim) :is(.name,.axl):is(:hover,:focus-visible,.on) text,html.night #map.dim :is(.name,.axl).in:not(.on):not(.hot):hover text{fill:#b3122a;stroke:#fffdf6}
html.night #map:not(.dim) .p:not(:hover):not(.on):not(:focus-visible) text{fill:#0f1117}
html.night #map path.nt[fill="#fffef6"]{fill-opacity:.31}
html.night #map rect.nt[fill="#fff"]{fill-opacity:.16}
html.night #lm stop,html.night .ln stop:first-child{stop-color:#0f11178c}
html.night .bare .ld{--ls:#0f11178c}
'''+s[b:]
# 2. the rules that only made sense on dark streams
a=s.index('/* pictures whose point is their colour: the black swan'); b=s.index('</style><script>/* before the first paint')
s=s[:a]+s[b:]
# 3. no more recolouring in the script
a=s.index(' // a colour for the dark: the light ones come down most'); b=s.index(' face=()=>{const d=isDark();')
s=s[:a]+s[b:]
one("inks.forEach(([e,k,x])=>e.style.setProperty(k,d&&/^#[0-9a-f]{6}$/i.test(x)?mute(x):x));",'')
if len(sys.argv)>3: s=s.replace('</style><script>/* before the first paint',sys.argv[3]+'\n</style><script>/* before the first paint',1)
open(out,'w',encoding='utf8').write(s)
