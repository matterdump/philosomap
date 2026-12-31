  // how much empty sky to leave out
  const TOP = { pond: 84, crowd: 84, car: 22, far: 26, arm: 14, spectrum: 18 };
  // the moment that somebody who asks for less motion sees before they answer, where it isn't one second in
  const STILL = { add1: 5, add2: 5, add3: 18 };
  return name => { const f = S[name], top = TOP[name] || 0, H1 = H - top; if (!f) return null;
    const el = document.createElement('canvas'), c = el.getContext('2d'), k = kit(c), still = matchMedia('(prefers-reduced-motion:reduce)'); el.className = 'tscene'; el.style.cssText = `display:block;width:100%;aspect-ratio:${W}/${H1}`; el.setAttribute('role', 'img'); el.setAttribute('aria-hidden', 'true');
    let a = -1, t = 0, u = 0, raf = 0, last = 0, seen = false;
    const draw = () => { const w = el.clientWidth; if (!w) return; const d = min(3, (devicePixelRatio || 1) * (el.currentCSSZoom || 1)), pw = Math.round(w * d), ph = Math.round(pw * H1 / W); if (el.width !== pw || el.height !== ph) { el.width = pw; el.height = ph } c.setTransform(pw / W, 0, 0, pw / W, 0, -top * pw / W); c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round'; k.pen('k'); f(k, t, a, a < 0 ? 0 : u) };
    const tick = n => { raf = 0; if (!el.isConnected) return io.disconnect(); if (!seen) return; const dt = max(0, min(.05, (n - last) / 1000)); /* the first frame can be stamped a little before last */ last = n; t += dt; u += dt; draw(); raf = requestAnimationFrame(tick) };
    const go = () => { if (still.matches) { t = STILL[name] || 1; draw(); return } if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(tick) } };
    const io = new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (seen) { draw(); go() } }); io.observe(el);
    return { el, answer(i, now) { a = i; u = now || still.matches ? 99 : 0; draw(); go() }, reset() { a = -1; u = 0; draw(); go() }, stop() { cancelAnimationFrame(raf); io.disconnect() }, at(T, A, U) { t = T; a = A; u = U; seen = false; draw() } } };
})();
