// Runs one step-by-step thought experiment inside a picture's box: stepsFor('pond') gives an element to append, or null.
// Needs STEPS (words.js), stepScene (scenes.js) and SV, the survey rows. Answers are kept until the page is closed.
const stepsTold = new Map(), stepsAt = new Map();
const stepsFor = k => { const Q = STEPS[k]; if (!Q) return null;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e }, btn = (c, x, f) => { const b = el('button', c, x); b.type = 'button'; b.onclick = f; return b };
  const root = el('section', 'steps'), T = stepsTold.get(k) || []; stepsTold.set(k, T); const N = Q.steps.length; let scene;
  const go = (n, quiet) => { stepsAt.set(k, n); draw(n); if (!quiet) { const p = root.closest('#info') || root.parentElement; if (p) p.scrollTop += root.getBoundingClientRect().top - p.getBoundingClientRect().top - 12; root.querySelector('.ask')?.focus({ preventScroll: true }) } };
  const poll = (row, box, B) => { const [, many, other, asked, opts] = row; B.forEach((o, i) => { if (!opts[i]) return; o.style.setProperty('--p', opts[i][0] + '%'); o.append(el('span', 'op-n', opts[i][0] + '%')) }); const p = el('p', 'src'), l = el('a', '', 'PhilPapers Survey of 2020'); l.href = 'https://survey2020.philpeople.org/survey/results/all'; p.append(`${many.toLocaleString('en')} philosophers answered this in the `, l, `, where it was called “${asked}” Another ${other}% gave some other answer or weren’t sure.`); return p };
  const draw = n => { scene?.stop(); scene = null; root.textContent = '';
    const top = el('div', 'sh'); top.append(el('b', '', n < N ? Q.steps[n].n : Q.end.h)); const dots = el('span', 'dots'); for (let i = 0; i <= N; i++) { const d = btn(i === n ? 'dot now' : T[i] !== undefined ? 'dot did' : 'dot', '', () => go(i)); d.setAttribute('aria-label', i < N ? `Step ${i + 1} of ${N}: ${Q.steps[i].n}` : 'What it’s about'); if (i === n) d.setAttribute('aria-current', 'step'); dots.append(d) } top.append(dots); root.append(top);
    if (n === N) return end();
    const s = Q.steps[n]; scene = s.sc && stepScene(s.sc); if (scene) root.append(scene.el);
    const q = el('p', 'ask', s.q); q.tabIndex = -1; const box = el('div', 'poll2'), after = el('div', 'after'); after.setAttribute('aria-live', 'polite'); const row = s.survey || (s.sv !== undefined && SV[s.sv]);
    const B = s.o.map((x, i) => { const b = btn('op', '', () => { T[n] = i; show(); scene?.answer(i) }); b.append(el('span', 'ot', x)); b.setAttribute('aria-pressed', false); return b }); box.append(...B); const src = row && poll(row, box, B);
    const show = () => { const a = T[n]; box.classList.add('told'); box.classList.toggle('shown', !!row); B.forEach((o, i) => o.setAttribute('aria-pressed', i === a)); after.textContent = ''; let r = typeof s.r === 'function' ? (a ? s.r1 : s.r(T)) : s.r?.[a]; if (typeof r === 'function') r = r(T); if (!r && row) r = row[4][a] && `You’re with ${row[4][a][0]}% of philosophers.`; if (r) after.append(el('p', 'mine2', r)); after.append(el('p', 'say2', s.say)); if (src) after.append(src);
      after.append(btn('see', n + 1 < N ? 'Next: ' + Q.steps[n + 1].n.replace(/^(The|A|Two) /, m => m.toLowerCase()) : Q.end.h, () => go(n + 1))) };
    root.append(q, box, after); if (T[n] !== undefined) { show(); scene?.answer(T[n], true) } };
  const end = () => { for (const p of Q.end.p) root.append(el('p', 'para', p)); root.append(el('p', 'src2', 'Read it: ' + Q.end.src + '.'));
    const did = Q.steps.map((s, i) => [s, i]).filter(([, i]) => T[i] !== undefined); if (did.length) { const y = el('div', 'yours'); y.append(el('b', '', 'What you said')); for (const [s, i] of did) { const b = btn('yr', '', () => go(i)); b.append(el('span', '', s.n), el('span', '', s.o[T[i]])); y.append(b) } root.append(y) }
    root.append(btn('again', 'Start again', () => { T.length = 0; go(0) })) };
  go(stepsAt.get(k) || 0, true); return root };
