// Measures everything on the live map, in map units (2840 across, 4398 down).
//
// Each element comes back as
//   { key, stream, box, text, shape, captions }
// box      [left, right, top, bottom] of the ink; its centre is the position kept in layout.json
// text     one box for each line of a name or label
// shape    the outline, as a stack of thin horizontal strips
// captions the words inside a picture
const KINDS = { p: 'name', name: 'label', ic: 'picture', vc: 'circle', way: 'sign', trn: 'turn', axl: 'bar' };

// ---- runs in the page
function measureInPage({ svg, textSize, KINDS }) {
  const holder = document.createElement('div');
  holder.innerHTML = svg;
  const map = holder.firstElementChild;
  document.getElementById('map').replaceWith(map);
  map.style.cssText = 'position:absolute;left:0;top:0;width:2840px;height:4398px;max-width:none';
  for (const [n, px] of Object.entries(textSize))
    map.querySelector(`.p[data-n="${CSS.escape(n)}"]`).style.fontSize = px + 'px';

  const zero = map.getBoundingClientRect(), K = zero.width / 2840;
  const cv = document.createElement('canvas');
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const none = v => v === 'none' || v === 'transparent' || /, 0\)$/.test(v);

  // outline of one line of text, traced at 3 pixels a unit
  const traceText = (s, words, left, base, width) => {
    const z = 3, size = parseFloat(s.fontSize), up = Math.ceil(size * 1.1), h = Math.ceil(size * 1.6);
    cv.width = Math.ceil((width + 8) * z); cv.height = h * z;
    cx.setTransform(z, 0, 0, z, 0, 0);
    cx.font = `${s.fontWeight} ${s.fontSize} 'Alegreya Sans'`;
    cx.fillText(words, 4, up);
    const d = cx.getImageData(0, 0, cv.width, cv.height).data, out = [], step = 4 * z;
    for (let y0 = 0; y0 < cv.height; y0 += step) {
      let a = 1e9, b = -1, t = 1e9, u = -1;
      for (let y = y0; y < Math.min(cv.height, y0 + step); y++) for (let x = 0; x < cv.width; x++)
        if (d[(y * cv.width + x) * 4 + 3] > 110) { a = Math.min(a, x); b = Math.max(b, x); t = Math.min(t, y); u = Math.max(u, y); }
      if (b >= 0) out.push([left + a / z - 4, left + (b + 1) / z - 4, base + t / z - up, base + (u + 1) / z - up]);
    }
    return out;
  };

  const elements = [], dots = {};
  for (const g of map.children) {
    if (getComputedStyle(g).display === 'none') continue;
    if (g.classList.contains('ld')) {
      const q = g.querySelector('circle');
      dots[g.dataset.m] = [+q.getAttribute('cx'), +q.getAttribute('cy')];
      continue;
    }
    const cls = Object.keys(KINDS).find(n => g.classList.contains(n));
    if (!cls) continue;
    const kind = KINDS[cls], text = [], captions = [], shape = [];
    let a = 1e9, b = -1e9, t = 1e9, u = -1e9, title;
    for (const e of g.querySelectorAll('path,rect,circle,ellipse,text')) {
      if (e.closest('defs,clipPath')) continue;
      const s = getComputedStyle(e), isText = e.tagName === 'text', onPath = isText && e.querySelector('textPath');
      if (s.display === 'none' || s.visibility === 'hidden' || (!isText && none(s.fill) && none(s.stroke))) continue;
      const r = e.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      let A = (r.left - zero.left) / K, B = (r.right - zero.left) / K, T = (r.top - zero.top) / K, U = (r.bottom - zero.top) / K;
      if (isText && !onPath && kind !== 'picture') {      // the ink, not the line box
        cx.setTransform(1, 0, 0, 1, 0, 0);
        cx.font = `${s.fontWeight} ${s.fontSize} 'Alegreya Sans'`;
        const m = cx.measureText(e.textContent), full = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
        const base = (T + U) / 2 - full / 2 + m.fontBoundingBoxAscent;
        T = base - m.actualBoundingBoxAscent; U = base + m.actualBoundingBoxDescent;
        if (kind === 'bar') { title = { half: (B - A) / 2, up: +e.getAttribute('y') - T, down: U - e.getAttribute('y') }; continue; }
        text.push([A, B, T, U]);
        if (kind === 'name') shape.push(...traceText(s, e.textContent, A, base, B - A));
      } else if (isText && !onPath) {
        const H = U - T, z = T + .75 * H;
        captions.push([A, B, z - .55 * H, z + .17 * H]);
      }
      a = Math.min(a, A); b = Math.max(b, B); t = Math.min(t, T); u = Math.max(u, U);
    }
    if (b > a) elements.push({ key: `${kind}:${g.dataset.t || g.dataset.n || g.dataset.l}`, stream: g.dataset.s || null, box: [a, b, t, u], text, captions, shape, title });
  }
  return { elements, dots };
}

// shows only some kinds of drawing, in black on white, ready for a picture of them
function isolate(classes) {
  const map = document.getElementById('map');
  document.body.innerHTML = '';
  document.body.append(map);
  document.body.style.cssText = 'margin:0;padding:0;background:#fff';
  document.documentElement.style.background = '#fff';
  map.style.cssText = 'position:absolute;left:0;top:0;width:2840px;height:4398px;max-width:none;display:block;background:#fff';
  if (!document.getElementById('plain')) {
    const st = document.createElement('style');
    st.id = 'plain'; st.textContent = 'svg *{opacity:1!important}'; document.head.append(st);
  }
  for (const e of map.children) if (e.tagName !== 'defs') {
    e.dataset.was ??= getComputedStyle(e).display;
    const on = e.dataset.was !== 'none' && classes.some(c => e.classList.contains(c));
    e.style.display = on ? e.dataset.was : 'none';
    e.style.setProperty('--h', '#fff');
  }
}

// cuts each box of a picture into strips about 6 to 14 units high, and splits a strip at wide gaps
async function trace({ png, boxes }) {
  const img = new Image();
  img.src = png; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const out = {};
  for (const [key, b] of Object.entries(boxes)) {
    const l = Math.max(0, Math.floor(b[0]) - 1), t = Math.max(0, Math.floor(b[2]) - 1), w = Math.ceil(b[1]) + 2 - l, h = Math.ceil(b[3]) + 2 - t;
    const d = x.getImageData(l, t, w, h).data, step = Math.round(Math.max(6, Math.min(14, (b[3] - b[2]) / 9))), strips = [];
    for (let y0 = 0; y0 < h; y0 += step) {
      let run = null, runs = [];
      for (let i = 0; i < w; i++) {
        let top = -1, bot = -1;
        for (let y = y0; y < Math.min(h, y0 + step); y++) if (d[(y * w + i) * 4] < 205) { if (top < 0) top = y; bot = y; }
        if (top < 0) continue;
        if (run && i - run[1] <= 22) { run[1] = i; run[2] = Math.min(run[2], top); run[3] = Math.max(run[3], bot); }
        else runs.push(run = [i, i, top, bot]);
      }
      strips.push(...runs.map(r => [l + r[0], l + r[1] + 1, t + r[2], t + r[3] + 1]));
    }
    out[key] = strips;
  }
  return out;
}

// ---- runs in node
async function measure(page, svg, textSize) {
  const m = await page.evaluate(measureInPage, { svg, textSize, KINDS });
  await page.setViewportSize({ width: 2840, height: 2200 });
  const by = Object.fromEntries(m.elements.map(e => [e.key, e]));
  for (const classes of [['ic'], ['way', 'trn', 'axl', 'vc']]) {
    await page.evaluate(isolate, classes);
    if (classes.includes('axl')) await page.addStyleTag({ content: '.axl text{display:none!important}' });
    const png = await page.screenshot({ clip: { x: 0, y: 0, width: 2840, height: 4398 }, fullPage: true });
    const boxes = Object.fromEntries(m.elements.filter(e => classes.some(c => e.key.startsWith(KINDS[c] + ':'))).map(e => [e.key, e.box]));
    const shapes = await page.evaluate(trace, { png: 'data:image/png;base64,' + png.toString('base64'), boxes });
    for (const [k, s] of Object.entries(shapes)) by[k].shape = s;
  }
  for (const e of m.elements) if (!e.shape.length) e.shape = e.text.length ? e.text : [e.box];
  return m;
}

module.exports = { measure };
