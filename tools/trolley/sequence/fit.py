# python3 fit.py in.html out.html : every step-by-step sequence gets a full-height sheet, each step starts at its top,
# and Next stays in reach at the foot without scrolling. Every edit must match once.
import sys
s=open(sys.argv[1],encoding='utf8').read()
def once(a,b):
    global s
    n=s.count(a);assert n==1,(n,a[:90]);s=s.replace(a,b)
# the sheet: all the way up on a phone, with room below the sequence so that any step can sit at the top
once("  const go = (n, quiet) => { stepsAt.set(k, n); draw(n); if (!quiet) { const p = root.closest('#info') || root.parentElement; if (p) p.scrollTop += root.getBoundingClientRect().top - p.getBoundingClientRect().top - 12; root.querySelector('.ask')?.focus({ preventScroll: true }) } };\n",
"""  const room = () => { const p = root.closest('#info'); if (!p || !root.isConnected) return; const up = PH() && !(innerHeight <= 500 && innerWidth > innerHeight); if (up) p.classList.add('full'); const H = up ? innerHeight - 64 : p.clientHeight, pad = up ? 28 : 12; root.style.minHeight = Math.max(0, H - pad) + 'px'; return { p, H, pad, y: e => e.getBoundingClientRect().top - p.getBoundingClientRect().top + p.scrollTop } };
  const go = (n, quiet) => { stepsAt.set(k, n); draw(n); if (!quiet) { const r = room(); if (r) r.p.scrollTop = r.y(root) - r.pad; root.querySelector('.ask')?.focus({ preventScroll: true }) } };
  // when an answered step is too tall for the sheet, fold away the other answers; tapping the chosen one brings them back
  const tidy = () => { const r = room(), box = root.querySelector('.poll2'), after = root.querySelector('.after'); if (!r || !box) return; box.classList.remove('tight'); if (box.classList.contains('told') && r.y(after) + after.offsetHeight - r.y(root) + r.pad > r.H - 8) box.classList.add('tight') };
  // on opening, the sequence starts at the top of the sheet
  setTimeout(() => { const r = room(); if (!r) return; tidy(); r.p.scrollTop = r.y(root) - r.pad });
""")
once("() => { T[n] = i; show(); scene?.answer(i)","() => { if (box.classList.contains('tight') && T[n] === i) { box.classList.remove('tight'); return } T[n] = i; show(); tidy(); scene?.answer(i)")
once("root.append(q, box, after); if (T[n] !== undefined) { show(); scene?.answer(T[n], true) } };","root.append(q, box, after); if (T[n] !== undefined) { show(); tidy(); scene?.answer(T[n], true) } };")
# Next stays at the foot of the sheet while there's more to read above it
once('#con .steps button:focus-visible{','#info #con .steps .tight .op[aria-pressed=false]{display:none}#info #con .steps .tight .op[aria-pressed=true]::after{content:"Change";margin-left:auto;font-size:13px;opacity:.75;text-decoration:underline}#con .steps .told~.after .src{font-size:12.5px;line-height:1.35}#info #con .steps .after>.see{position:sticky;bottom:-12px;z-index:2;box-shadow:0 0 0 7px light-dark(#17191f,#242932)}#con .steps button:focus-visible{')
open(sys.argv[2],'w',encoding='utf8').write(s);print('ok')
