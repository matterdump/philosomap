// Runs in the page: lays out the poster sheet (1680 by 2174 px) with the mirrored map on it.
const CSS_TEXT = `
html,body{margin:0!important;padding:0!important;background:#fff!important;overflow:hidden!important;height:2174px!important}
body>*:not(#sheet):not(style):not(script){display:none!important}
#sheet{position:absolute;left:0;top:0;width:1680px;height:2174px;background:#fff;overflow:hidden;color:#17191f;font-family:'Alegreya Sans',sans-serif}
#sheet #map{position:absolute!important;left:128px!important;top:203.1px!important;width:1214px!important;height:1880px!important;margin:0!important;max-width:none!important;overflow:hidden!important;transform:none!important;display:block!important;visibility:visible!important;opacity:1!important}
#sheet #map *{transition:none!important;animation:none!important}
#sheet .over{position:absolute;left:0;top:0;width:1680px;height:2174px;overflow:visible}
#sheet .line path{fill:none;stroke:#17191f;stroke-opacity:.55;stroke-width:.94px;vector-effect:non-scaling-stroke}
#sheet .t{position:absolute;white-space:nowrap}
#sheet h1{position:absolute;left:74.09px;top:114px;width:max-content;text-align:left;margin:0;white-space:nowrap;font-size:62px;font-weight:800;line-height:65.1px;color:#17191f}
#sheet h1 span{font-size:38.44px;font-weight:700}
#sheet h1 i{font-style:normal;margin-right:17.36px;position:relative;top:-5.27px}
#sheet .date{font-size:13px;line-height:13px;font-weight:500}
#sheet .date.big{font-size:16px;line-height:16px;font-weight:800}
#sheet .step{font-size:13px;line-height:14.3px;font-weight:500;color:#565b66;writing-mode:vertical-rl;transform:rotate(180deg)}
#sheet .moment{position:absolute;box-sizing:border-box;left:1384px;width:247px;font-size:13px;line-height:15.6px}
#sheet .moment b{font-size:14px;font-weight:800;line-height:16.1px;margin-right:4px}
#sheet .moment span{font-weight:700;color:#565b66;white-space:nowrap}
#sheet .foot{font-size:12.5px;line-height:16.5px;color:#565b66}
#sheet .foot.small{font-size:12px}
#sheet .foot.dark,#sheet .foot b{color:#17191f}
#sheet .foot b{font-weight:800}`;

function drawInPage({ svg, CSS_TEXT, textSize, offset, dots, arrows, bars, divide, poster }) {
  const W = 2840, NS = 'http://www.w3.org/2000/svg', INK = '#17191f', problems = [];
  const LEFT = 128, RIGHT = 1342, TOP = 203.1, K = (RIGHT - LEFT) / W;   // where the map sits on the sheet

  // the dates and the list of moments come from the page itself
  const live = document.getElementById('map'), k = (RIGHT - LEFT) / live.getBoundingClientRect().width;
  const axis = [...document.getElementById('axis').children].map(e => ({ tag: e.tagName, big: e.classList.contains('big'), hollow: e.classList.contains('alt'), top: parseFloat(e.style.top) * k, height: parseFloat(e.style.height) * k, text: e.textContent }));
  const moments = [...document.querySelectorAll('#notes li')].map(l => [l.querySelector('b').textContent, l.querySelector('span').textContent]);

  const holder = document.createElement('div');
  holder.innerHTML = svg;
  const map = holder.firstElementChild;
  live.replaceWith(map);
  for (const [n, px] of Object.entries(textSize)) map.querySelector(`.p[data-n="${CSS.escape(n)}"]`).style.fontSize = px + 'px';

  // what the poster leaves out: everything after 1990, and the invisible tap areas
  map.querySelectorAll('.unk,.lt').forEach(e => e.remove());
  [...map.querySelectorAll('rect.nt')].filter(e => /url/.test(e.getAttribute('fill'))).forEach(e => e.remove());
  [...map.children].forEach(e => { if (e.tagName !== 'defs' && getComputedStyle(e).display === 'none') e.remove(); });
  map.querySelectorAll('.hita,.lh,.mhit,#bds,#bdhov,#lk').forEach(e => e.remove());

  const css = document.createElement('style');
  css.textContent = CSS_TEXT; document.head.append(css);
  const sheet = document.createElement('div');
  sheet.id = 'sheet'; document.body.append(sheet); sheet.append(map); map.removeAttribute('style');

  // ---- the map: shapes are flipped, words and pictures are moved
  const flipPath = d => {
    if (/[a-z]/.test(d.replace(/e-/g, ''))) throw Error('relative path: ' + d.slice(0, 60));
    let o = '';
    const f = n => +(W - n).toFixed(3);
    for (const [, c, a] of d.matchAll(/([MLHVCAZ])([^A-Za-z]*)/g)) {
      const v = (a.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
      o += c + (c === 'H' ? v.map(f) : c === 'V' ? v : c === 'A' ? [v[0], v[1], v[2], v[3], 1 - v[4], f(v[5]), v[6]] : v.map((n, i) => i % 2 ? n : f(n))).join(' ');
    }
    return o;
  };
  const flipAll = list => list.forEach(q => q.setAttribute('d', flipPath(q.getAttribute('d'))));
  const KINDS = { p: 'name', name: 'label', ic: 'picture', vc: 'circle', way: 'sign' };
  for (const e of [...map.children]) {
    const c = e.classList, id = e.dataset.t || e.dataset.n || e.dataset.l, paths = e.querySelectorAll('path');
    const kind = Object.keys(KINDS).find(n => c.contains(n));
    if (e.tagName === 'defs') continue;
    if (e.tagName === 'rect' || (e.tagName === 'path' && ['s', 'bd', 'nt'].some(n => c.contains(n)))) e.setAttribute('transform', `matrix(-1 0 0 1 ${W} 0)`);
    else if (c.contains('an')) {
      const d = arrows[e.dataset.t || e.dataset.w];
      if (d) paths.forEach(q => q.setAttribute('d', d)); else { flipAll(paths); problems.push(`arrow ${e.dataset.t || e.dataset.w} is new: it was only flipped`); }
    } else if (c.contains('ld')) {
      const [x, y] = dots[e.dataset.m], q = e.querySelector('circle');
      paths.forEach(p => p.setAttribute('d', `M${x} ${y}H${W}`));
      q.setAttribute('cx', x); q.setAttribute('cy', y);
    } else if (c.contains('axl')) {              // a period: its bar, a picture at each end, its title
      e.querySelector('rect')?.remove();
      const n = bars[e.dataset.t], [, x1, y, x2] = e.querySelector('path').getAttribute('d').match(/^M([-\d.]+) ([-\d.]+)H([-\d.]+)$/).map(Number);
      for (const q of e.querySelectorAll('g[transform]')) {
        const x = +q.getAttribute('transform').match(/^translate\(([-\d.]+)/)[1];
        q.setAttribute('transform', `translate(${x < (x1 + x2) / 2 ? x + n.x1 - x1 : x + n.x2 - x2} ${n.y})`);
      }
      for (const q of paths) if (!q.parentElement.hasAttribute('transform')) q.setAttribute('d', `M${n.x1} ${n.y}H${n.x2}`);
      const t = e.querySelector('text');
      t.setAttribute('x', n.titleX); t.setAttribute('y', n.titleY);
    } else if (c.contains('trn')) {              // the linguistic turn: arrow flipped, words re-set along it
      e.querySelector('rect')?.remove();
      const [shaft, head, track] = paths, t = e.querySelector('textPath');
      flipAll([shaft, head]);
      t.setAttribute('startOffset', track.getTotalLength() - t.getAttribute('startOffset'));
      track.setAttribute('d', 'M804 3203V2985A64 64 0 0 1 868 2921H952');
    } else if (c.contains('dv') && e.dataset.t === 'divide') {
      const m = [...e.querySelectorAll('.ms,.mh,.mc,.ml')];
      if (m.length !== divide.length) problems.push('the Continental Divide has changed: check it by eye');
      m.forEach((q, i) => q.setAttribute('d', divide[i]));
      flipAll(e.querySelectorAll('#dvp,clipPath path'));
    } else if (kind && offset[`${KINDS[kind]}:${id}`]) {
      const [dx, dy] = offset[`${KINDS[kind]}:${id}`];
      e.setAttribute('transform', `translate(${+dx.toFixed(2)} ${+dy.toFixed(2)}) ${e.getAttribute('transform') || ''}`.trim());
    } else problems.push('not drawn for the mirrored map: ' + e.outerHTML.slice(0, 120));
  }

  // ---- around the map
  const over = document.createElementNS(NS, 'svg');
  over.setAttribute('class', 'over'); over.setAttribute('viewBox', '0 0 1680 2174'); sheet.append(over);
  const add = (tag, attrs, to = over) => { const e = document.createElementNS(NS, tag); for (const a in attrs) e.setAttribute(a, attrs[a]); to.append(e); return e; };
  const rect = (x, y, width, height, fill = INK) => add('rect', { x, y, width, height, fill });
  const text = (cls, html, at) => { const d = document.createElement('div'); d.className = 't ' + cls; d.innerHTML = html; sheet.append(d); const r = d.getBoundingClientRect(), [x, y] = at(r); d.style.left = x + 'px'; d.style.top = y + 'px'; };

  for (const a of axis) {
    if (a.tag === 'I') {
      rect(122, TOP + a.top - (a.hollow ? .5 : 0), 6, a.height + (a.hollow && a.top + a.height < 1800 ? 1 : .5));
      if (a.hollow) rect(123.5, TOP + a.top + 1.5, 3, a.height - 3, '#fff');
    } else if (a.tag === 'EM') text('step', a.text, r => [44, TOP + a.top - r.height / 2]);
    else {
      rect(117, TOP + a.top - (a.big ? 1 : .75), 5, a.big ? 2 : 1.5);
      text('date' + (a.big ? ' big' : ''), a.text, r => [115 - r.width, TOP + a.top - r.height / 2]);
    }
  }

  // moments, from top to bottom, each joined to its dot
  const lines = [...map.querySelectorAll('.ld')].map(g => ({ g, n: +g.dataset.m, y: +g.querySelector('circle').getAttribute('cy') })).sort((a, b) => a.y - b.y);
  if (lines.length !== poster.momentHeights.length || moments.length !== lines.length) problems.push(`${lines.length} lines, ${moments.length} moments and ${poster.momentHeights.length} heights in poster.json: these should match`);
  lines.forEach(({ g, n, y }, i) => {
    const from = TOP + y * K, to = poster.momentHeights[i] ?? from, [title, date] = moments[n];
    add('path', { d: `M${RIGHT} ${from}C${RIGHT + 19.8} ${from} ${RIGHT + 16.2} ${to} ${RIGHT + 34} ${to}`, fill: 'none', stroke: INK, 'stroke-opacity': .55, 'stroke-width': .94 });
    const d = document.createElement('div');
    d.className = 'moment'; d.innerHTML = '<b></b> <span></span>'; d.style.top = to - 9 + 'px';
    d.children[0].textContent = title; d.children[1].textContent = date; sheet.append(d);
    g.setAttribute('class', 'line'); g.setAttribute('fill', INK);
  });

  const h = document.createElement('h1');
  h.innerHTML = '<i>φ</i><b></b> <span></span>';
  h.children[1].textContent = poster.title + ':'; h.children[1].style.fontWeight = 800; h.children[2].textContent = poster.subtitle;
  sheet.append(h);

  const q = poster.qr;
  add('path', { fill: INK, 'shape-rendering': 'crispEdges', transform: `translate(${q.x} ${q.y}) scale(${q.size / q.rows.length})`,
    d: q.rows.flatMap((r, y) => [...r].map((v, x) => v === '1' ? `M${x} ${y}h1v1h-1z` : '')).join('') });
  for (const f of poster.footer) text('foot ' + f.style, f.text, () => [f.x, f.y]);
  return problems;
}

const draw = (page, data) => page.evaluate(drawInPage, { ...data, CSS_TEXT });
module.exports = { draw };
