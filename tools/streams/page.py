"""Opens the map in a browser for measure.py and check.py. Needs Python's Playwright, and the map's font.

The font normally comes from Google. Without a connection to it, install the npm package @fontsource/alegreya-sans
and set FONTS to its "files" folder. CHROME can name a browser to use instead of Playwright's own.
"""
import os,re
from contextlib import asynccontextmanager
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
U={'latin':'U+0000-00FF,U+2000-206F','latin-ext':'U+0100-02BA,U+1E00-1E9F'}
async def _fonts(r):
    u=r.request.url
    if u.startswith('file:'): return await r.continue_()
    if 'googleapis' in u: return await r.fulfill(content_type='text/css',body=''.join(f"@font-face{{font-family:'Alegreya Sans';font-weight:{w};src:url(https://fonts.gstatic.com/{x}-{w}.woff2);unicode-range:{U[x]}}}" for w in(400,500,700,800) for x in U))
    m=re.search(r'gstatic.com/(latin|latin-ext)-(\d+)\.woff2',u)
    if m: return await r.fulfill(path=f"{os.environ['FONTS']}/alegreya-sans-{m[1]}-{m[2]}-normal.woff2",headers={'access-control-allow-origin':'*'})
    await r.abort()
@asynccontextmanager
async def browser():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME'),args=['--no-sandbox'])
        async def page(w=1440,h=900,scale=1,look='light',f=None,errors=None):
            ph=w<700;c=await b.new_context(viewport={'width':w,'height':h},color_scheme=look,device_scale_factor=scale,has_touch=ph,is_mobile=ph)
            if os.environ.get('FONTS'): await c.route('**/*',_fonts)
            g=await c.new_page();g.on('pageerror',lambda e:(errors.append(str(e)) if errors is not None else None,print('PAGE ERROR',e)))
            await g.goto('file://'+os.path.abspath(f or HERE+'/../../index.html'));await g.wait_for_timeout(2000)
            assert await g.evaluate("()=>document.fonts.check('500 20px \"Alegreya Sans\"')&&[...document.fonts].some(f=>f.status==='loaded')"),'the font did not load, so every measurement would be wrong'
            return g
        try: yield page
        finally: await b.close()
