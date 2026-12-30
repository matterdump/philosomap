#!/usr/bin/env python3
"""Makes the main poster from the live map (index.html), 600 BCE to 1990.

    python3 tools/poster/build.py [--out FOLDER] [--map index.html] [--fonts FOLDER]

Writes three files: a letter-size PDF, an 18 x 24 inch PDF, and a PNG. The PDFs are drawn as shapes, not pixels, so they stay
sharp at any size. Needs Python with playwright (and its Chromium) and pypdf. The font, Alegreya Sans, comes from Google. With no
internet, unpack the npm package @fontsource/alegreya-sans and pass its files folder with --fonts.

It uses the map's own poster mode (index.html?poster), hides the controls and everything after 1990, and puts the credits at the
foot of the list of moments. To change a name or a picture, change the map, then run this again."""
import argparse, pathlib, re
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parents[2]
a = argparse.ArgumentParser()
a.add_argument('--map', default=HERE / 'index.html'); a.add_argument('--out', default='.'); a.add_argument('--fonts')
a = a.parse_args()
OUT = pathlib.Path(a.out); OUT.mkdir(parents=True, exist_ok=True)

W = 1680                                   # the poster's width in page pixels; its height follows from the paper
PAPER = {'letter': (8.5, 11), '18 x 24': (18, 24)}
CSS = """
*{animation:none!important;transition:none!important}
html,body{overflow:hidden!important;background:#fff!important}
body{padding:0 40px!important;margin:0!important}
#tools,#zoom,.zoom,#ach,#qm,#rail,#rm,#pill,#seek,#info,.how,#underquiz,header .sub{display:none!important}
#map :is(.unk,.lt,.l9),#map rect.nt[fill^=url]{display:none!important}
header.pad{display:block!important;padding:0!important;margin:0 0 26px!important}
header h1{display:flex!important;align-items:center;gap:0;margin:0!important;font-size:134px!important;line-height:1!important;letter-spacing:-.012em;white-space:nowrap}
header h1 b{font-weight:800}header h1 .phi{font-style:normal;margin-right:.2em;position:relative;top:-.08em}
header h1 s{display:none!important}
header h1 span{display:block!important;margin-left:40px;font-size:57px!important;line-height:1.08!important;font-weight:700;letter-spacing:0;white-space:pre-line}
body .map.map.map{grid-template-columns:88px minmax(0,1fr) 36px 262px!important}
.map>footer{position:fixed!important;grid-area:auto!important;width:262px!important;height:auto!important;margin:0!important;padding:0!important;font-size:12.6px!important;line-height:1.33!important;display:block!important}
.map{position:relative}
:is(#map .ld,#gut) path:not(.lh){stroke:#17191f!important;stroke-opacity:.55!important}
footer .qr{display:flex!important;align-items:center;gap:12px;margin:0 0 12px;font-size:14px;line-height:1.3}footer .qr svg{flex:none;width:88px;height:88px;margin:-9px}footer .qr p{margin:0}
footer .more{margin:0 0 8px!important}footer .more ul{margin:2px 0 0!important}footer p{margin:0 0 7px!important}
footer .u{display:inline!important}footer .w{display:none!important}footer a{text-decoration:none!important}
"""
SETTLE = r"""()=>{
  const q=s=>document.querySelector(s),r=e=>e.getBoundingClientRect();
  q('header h1 span').textContent='philosophical traditions\nfrom 600 BCE to 1990 CE';
  const mail=q('footer a[href^=mailto]'),say=mail.closest('p'),b=document.createElement('b');   // a printed page has no links to press
  b.textContent=mail.href.slice(7);b.style.color='#17191f';let n=[...say.childNodes].findIndex(e=>/Questions/.test(e.textContent)&&e.nodeType===3);
  [...say.childNodes].slice(n+1).forEach(e=>e.remove());say.append(b);
  // on screen each line fades into the next one; a PDF can't draw that, so they simply meet at the map's edge
  document.querySelectorAll('#gut path:not(.lh)').forEach(e=>e.setAttribute('d',e.getAttribute('d').replace(/^M[-\d.]+ ([-\d.]+)H0/,'M0 $1')));
  const m=q('.map'),f=q('footer'),map=q('#map');f.prepend(q('.qr'));
  f.style.cssText+=';bottom:auto;right:auto;left:'+r(q('#notes')).left+'px';f.style.top=(r(map).bottom-f.offsetHeight)+'px';   // its foot is level with the map's
  const last=Math.max(...[...document.querySelectorAll('#notes li')].map(e=>r(e).bottom));
  return{room:Math.round(r(f).top-last),wide:Math.round(r(q('header h1')).right),spill:Math.round(Math.max(...[...q('header h1').children].map(e=>r(e).right))),bottom:r(map).bottom,top:r(q('header h1')).top}}"""

def fonts(folder):
    folder = pathlib.Path(folder).resolve(); css = ''
    for name in folder.glob('alegreya-sans-*-*-*.woff2'):
        m = re.match(r'alegreya-sans-(latin-ext|latin|vietnamese)-(\d+)-(\w+)', name.name)
        if not m: continue
        sub, w, st = m.groups()
        rng = (folder.parent / f'{w}{"-italic" if st == "italic" else ""}.css').read_text()
        rng = re.search(rf'alegreya-sans-{sub}-{w}-{st}\.woff2.*?unicode-range:\s*([^;}}]+)', rng, re.S).group(1)
        css += f"@font-face{{font-family:'Alegreya Sans';font-weight:{w};font-style:{st};src:url({name.as_uri()}) format('woff2');unicode-range:{rng}}}"
    return css

def page(browser, height):
    g = browser.new_page(viewport={'width': W, 'height': height}, device_scale_factor=3, color_scheme='light', reduced_motion='reduce')
    errors = []; g.on('pageerror', lambda e: errors.append(str(e)))
    if a.fonts:
        css = fonts(a.fonts); g.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(body=css, content_type='text/css'))
    g.add_init_script("addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent=%r;document.head.append(s)})" % CSS)
    g.emulate_media(media='screen'); g.goto(pathlib.Path(a.map).resolve().as_uri() + '?poster')
    g.evaluate('document.fonts.ready'); g.wait_for_timeout(2500)
    loaded = g.evaluate("document.fonts.check('700 20px \"Alegreya Sans\"','Confucius')&&[...document.fonts].some(f=>f.family.includes('Alegreya')&&f.status==='loaded')")
    if not loaded: raise SystemExit("The font didn't load, so names would land in the wrong places. Go online, or pass --fonts.")
    m = g.evaluate(SETTLE)
    if m['room'] < 6: raise SystemExit(f"The credits run into the list of moments by {6 - m['room']} px.")
    if m['spill'] > W - 40: raise SystemExit('The title is too wide.')
    pad = (height - (m['bottom'] - m['top'])) / 2 - m['top']
    if pad < 0: raise SystemExit(f'The poster is {-pad:.0f} px too tall for this paper.')
    g.evaluate("p=>{document.body.style.setProperty('padding-top',p+'px','important');const f=document.querySelector('footer');f.style.top=parseFloat(f.style.top)+p+'px'}", pad); g.wait_for_timeout(300)
    if errors: raise SystemExit('The map reported errors: ' + '; '.join(errors))
    print(f'height {height}: {m}, margins above and below {pad + m["top"]:.0f} px')
    # freeze it: the same page with its scripts gone, because the map rearranges itself when it's told that it's being printed.
    # Lines that keep their width at any zoom come out broken in a PDF, so they get an ordinary width first
    html = g.evaluate("()=>{const L=[...document.querySelectorAll('svg *')].filter(e=>e.getScreenCTM&&getComputedStyle(e).vectorEffect==='non-scaling-stroke').map(e=>{const m=e.getScreenCTM();return[e,parseFloat(getComputedStyle(e).strokeWidth)/Math.sqrt(Math.abs(m.a*m.d-m.b*m.c))]});L.forEach(([e,w])=>{e.style.setProperty('vector-effect','none','important');e.style.setProperty('stroke-width',w+'px','important')});document.querySelectorAll('script').forEach(e=>e.remove());return '<!DOCTYPE html>'+document.documentElement.outerHTML}")
    if a.fonts: html = re.sub(r'<link[^>]*fonts\.googleapis[^>]*>', lambda _: f'<style>{css}</style>', html)
    g.close(); still = OUT / '_still.html'; still.write_text(html, encoding='utf-8')
    f = browser.new_context(java_script_enabled=False, viewport={'width': W, 'height': height}, device_scale_factor=3, color_scheme='light', reduced_motion='reduce').new_page()
    f.emulate_media(media='screen'); f.goto(still.resolve().as_uri()); f.wait_for_timeout(2500); still.unlink(); return f

def main():
    from pypdf import PdfReader, PdfWriter, Transformation
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--allow-file-access-from-files'])
        for size, (w, h) in PAPER.items():
            H = round(W * h / w); g = page(b, H)
            if size == 'letter': g.screenshot(path=str(OUT / 'Philosomap poster.png'))
            raw = OUT / '_raw.pdf'; g.pdf(path=str(raw), width=f'{W}px', height=f'{H + 1}px', print_background=True, page_ranges='1')
            pg = PdfReader(raw).pages[0]; k = w * 72 / float(pg.mediabox.width); out = PdfWriter()
            new = out.add_blank_page(w * 72, h * 72); new.merge_transformed_page(pg, Transformation().scale(k).translate(0, h * 72 - float(pg.mediabox.height) * k)); new.compress_content_streams()
            out.write(OUT / f'Philosomap poster {size}.pdf'); raw.unlink(); g.close()
        b.close()
main()
