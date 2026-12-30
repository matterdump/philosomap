// Saves the drawn sheet as one plain SVG for Illustrator, Inkscape or Figma.
// Styles are written onto each shape, and every name, label and picture is a group with its own name.
function exportInPage() {
  const NS = 'http://www.w3.org/2000/svg', sheet = document.getElementById('sheet'), map = document.getElementById('map');
  const LEFT = 128, TOP = 203.1, K = 1214 / 2840;
  const root = document.createElementNS(NS, 'svg');
  root.setAttribute('viewBox', '0 0 1680 2174'); root.setAttribute('width', 1680); root.setAttribute('height', 2174);
  root.setAttribute('font-family', 'Alegreya Sans');
  const add = (tag, attrs, to) => { const e = document.createElementNS(NS, tag); for (const a in attrs) if (attrs[a] != null) e.setAttribute(a, attrs[a]); to.append(e); return e; };
  add('rect', { width: 1680, height: 2174, fill: '#fff' }, root);

  const PROPS = { fill: 'rgb(0, 0, 0)', 'fill-opacity': '1', 'fill-rule': 'nonzero', stroke: 'none', 'stroke-width': '1px', 'stroke-opacity': '1', 'stroke-linejoin': 'miter', 'stroke-linecap': 'butt', 'stroke-dasharray': 'none', 'stop-color': 'rgb(0, 0, 0)', 'stop-opacity': '1' };
  const TEXT = { 'font-size': '', 'font-weight': '400', 'font-style': 'normal', 'letter-spacing': 'normal', 'text-anchor': 'start' };
  const cv = document.createElement('canvas').getContext('2d');
  const colour = v => { const m = v.match(/^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/); return m ? ['#' + [1, 2, 3].map(i => (+m[i]).toString(16).padStart(2, '0')).join(''), m[4]] : [v]; };

  // a copy of one element of the map with its look written onto it
  const copy = (e, to, scaleNow) => {
    if (e.nodeType === 3) { if (e.data.trim()) to.append(e.data); return; }
    if (e.nodeType !== 1) return;
    const s = getComputedStyle(e), tag = e.tagName;
    if (tag !== 'defs' && !e.closest('defs') && (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0')) return;
    const o = document.createElementNS(NS, tag);
    for (const a of e.attributes) if (!/^(class|style|tabindex|role|aria-|data-|fill|stroke|font|opacity|paint-order|letter|text-anchor|dominant)/.test(a.name)) o.setAttribute(a.name, a.value);
    const leaf = !['g', 'defs', 'clipPath', 'linearGradient', 'radialGradient', 'mask', 'pattern', 'marker', 'svg', 'symbol'].includes(tag);
    if (s.opacity !== '1') o.setAttribute('opacity', s.opacity);
    if (s.clipPath && s.clipPath !== 'none') o.setAttribute('clip-path', s.clipPath.replace(/"/g, ''));
    if (s.transform !== 'none' && !e.hasAttribute('transform')) o.setAttribute('transform', s.transform);
    if (leaf) {
      for (const p in PROPS) {
        let v = s.getPropertyValue(p);
        if (!v || v === PROPS[p]) continue;
        if (p === 'stroke-width') {
          if (s.stroke === 'none') continue;
          v = parseFloat(v);
          if (s.vectorEffect === 'non-scaling-stroke') v = v / scaleNow(e);
          v = +v.toFixed(3);
        } else if (p.startsWith('stroke') && s.stroke === 'none') continue;
        else if (/^(fill|stroke|stop-color)$/.test(p)) {
          const [c, alpha] = colour(v.replace(/"/g, ''));
          v = c; if (alpha === '0') v = 'none'; else if (alpha) o.setAttribute(p + '-opacity', alpha);
        }
        o.setAttribute(p, v);
      }
      if (/^(text|tspan|textPath)$/.test(tag)) {
        for (const p in TEXT) { const v = s.getPropertyValue(p); if (v !== TEXT[p] && (tag === 'text' || v !== getComputedStyle(e.parentElement).getPropertyValue(p))) o.setAttribute(p, v.replace(/px$/, '')); }
        // other programs ignore dominant-baseline, so the shift is written into y
        const base = getComputedStyle(e.querySelector('textPath') || e).dominantBaseline;
        if (tag === 'text' && base !== 'auto' && base !== 'alphabetic') {
          cv.font = `${s.fontWeight} ${s.fontSize} 'Alegreya Sans'`;
          const m = cv.measureText('x'), drop = (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2, box = e.getBBox();
          if (e.querySelector('textPath')) o.setAttribute('dy', +(base === 'middle' ? m.actualBoundingBoxAscent / 2 : drop).toFixed(2));
          else if (e.hasAttribute('y')) o.setAttribute('y', +(box.y + box.height / 2 + drop).toFixed(2));
        }
      }
    }
    for (const c of e.childNodes) copy(c, o, scaleNow);
    // an outline that sits behind its letters needs two copies: not every program knows paint-order
    if (tag === 'text' && /^stroke/.test(s.paintOrder) && s.stroke !== 'none' && parseFloat(s.strokeWidth) > 0) {
      const back = o.cloneNode(true), front = o;
      back.setAttribute('fill', back.getAttribute('stroke'));
      for (const a of [...front.attributes]) if (a.name.startsWith('stroke')) front.removeAttribute(a.name);
      to.append(back);
    }
    to.append(o);
  };
  const scaleNow = e => { const m = e.getScreenCTM(); return Math.hypot(m.a, m.b); };

  const defs = add('defs', {}, root), clip = add('clipPath', { id: 'mapframe' }, defs);
  add('rect', { width: 2840, height: 4398 }, clip);
  const body = add('g', { id: 'Map', transform: `translate(${LEFT} ${TOP}) scale(${K.toFixed(8)})`, 'clip-path': 'url(#mapframe)' }, root);
  const WHAT = { p: 'name', name: 'label', ic: 'picture', vc: 'circle', way: 'sign', axl: 'period', an: 'arrow', line: 'moment', s: 'stream' };
  for (const e of map.children) {
    if (e.tagName === 'defs') { for (const d of e.children) copy(d, defs, scaleNow); continue; }
    const before = body.childElementCount;
    copy(e, body, scaleNow);
    const kind = Object.keys(WHAT).find(c => e.classList.contains(c)), id = e.dataset.n || e.dataset.l || e.dataset.t || e.dataset.i || e.dataset.m || e.dataset.w;
    if (body.childElementCount > before && kind && id) { const g = body.lastElementChild; g.id = `${WHAT[kind]}-${id}`.replace(/\s+/g, '_'); g.setAttribute('data-name', kind === 'line' ? `moment ${id}` : id); }
  }

  const around = add('g', { id: 'Around_the_map' }, root);
  for (const e of sheet.querySelector('.over').children) around.append(e.cloneNode(true));
  // the words beside the map are web text: each line becomes one piece of SVG text
  const walk = document.createTreeWalker(sheet, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) {
    if (n.parentElement.closest('svg') || !n.data.trim()) continue;
    const s = getComputedStyle(n.parentElement), r = document.createRange(), lines = [];
    if (s.writingMode.startsWith('vertical')) {
      const b = n.parentElement.getBoundingClientRect(), size = parseFloat(s.fontSize);
      const t = add('text', { transform: `translate(${(b.left + b.width / 2 + size * .3).toFixed(2)} ${((b.top + b.bottom) / 2).toFixed(2)}) rotate(-90)`, 'text-anchor': 'middle', 'font-size': size, 'font-weight': s.fontWeight, fill: colour(s.color)[0] }, around);
      t.textContent = n.data; continue;
    }
    for (const w of n.data.matchAll(/\S+\s*/g)) {
      r.setStart(n, w.index); r.setEnd(n, w.index + w[0].trimEnd().length);
      const b = r.getBoundingClientRect(), last = lines.at(-1);
      if (last && Math.abs(last.b.top - b.top) < 3) last.words += w[0]; else lines.push({ b, words: w[0] });
    }
    cv.font = `${s.fontWeight} ${s.fontSize} 'Alegreya Sans'`;
    const m = cv.measureText('x'), drop = m.fontBoundingBoxAscent - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent) / 2;
    for (const l of lines) add('text', { x: +l.b.left.toFixed(2), y: +((l.b.top + l.b.bottom) / 2 + drop).toFixed(2), 'font-size': +parseFloat(s.fontSize).toFixed(2), 'font-weight': s.fontWeight, fill: colour(s.color)[0] }, around).textContent = l.words.trimEnd();
  }
  return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(root).replace(/(<g id="|<path id="stream)/g, '\n$1') + '\n';
}
// The font goes into the file, so that a browser shows it correctly without installing anything.
// Drawing programs ignore this and need the font installed: see the README.
const fs = require('fs'), path = require('path');
function fontCss() {
  const dir = path.join(__dirname, '..', 'node_modules', '@fontsource', 'alegreya-sans');
  let out = '';
  for (const w of [400, 500, 700, 800])
    for (const [face, file] of fs.readFileSync(path.join(dir, `${w}.css`), 'utf8').matchAll(/@font-face \{[^}]*?url\(\.\/(files\/[^)]*?-(?:latin|latin-ext|vietnamese|greek)-\d+-normal\.woff2)\)[^}]*\}/g))
      out += face.replace(/src:[^;]*;/, `src: url(data:font/woff2;base64,${fs.readFileSync(path.join(dir, file)).toString('base64')}) format('woff2');`).replace(/\s+/g, ' ') + '\n';
  return out;
}
async function exportSvg(page) {
  const svg = await page.evaluate(exportInPage);
  return svg.replace('<defs>', () => `<defs><style>${fontCss()}</style>`);
}
module.exports = { exportSvg };
