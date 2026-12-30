#!/usr/bin/env node
// Builds the mirrored poster from the live map and layout.json.
//   node build.js            checks the layout, then writes the PNG, SVG and PDF into posters/
//   node build.js --check    only checks
//   node build.js --map other.html    uses another copy of the live map
const fs = require('fs'), path = require('path');
const { ROOT, readMap, pageCopy, launch, openMap } = require('./lib/browser');
const { measure } = require('./lib/measure');
const geo = require('./lib/geometry');
const { check } = require('./lib/check');
const { draw } = require('./lib/draw');
const { exportSvg } = require('./lib/svg');

async function load(browser, mapFile) {
  const { html, svg } = readMap(mapFile), file = pageCopy(html);
  const layout = require('./lib/layout').read();
  const page = await openMap(browser, file, 1);
  const m = await measure(page, svg, layout.textSize);
  await page.close();
  geo.readRods(svg, m);
  const streams = geo.readStreams(svg), shades = geo.readShades(svg), mountains = geo.divide(svg, streams);
  const placed = geo.place(m, layout, svg);
  return { svg, file, layout, m, streams, shades, mountains, placed, obstacles: geo.obstacles(m, placed, mountains.bands) };
}

async function main() {
  const arg = process.argv.slice(2), at = arg.indexOf('--map');
  const mapFile = path.resolve(at >= 0 ? arg[at + 1] : path.join(ROOT, '..', 'index.html'));
  const browser = await launch();
  try {
    const all = await load(browser, mapFile);
    const found = [...all.placed.problems, ...check(all)];
    if (arg.includes('--check')) return report(found);

    const poster = JSON.parse(fs.readFileSync(path.join(ROOT, 'poster.json'), 'utf8'));
    const from = all.svg.indexOf('data-t="divide"'), part = all.svg.slice(from, all.svg.indexOf('id="dvp"', from));
    const divide = [...part.matchAll(/class="m[shcl]"[^>]*? d="([^"]*)"/g)].map(x => all.mountains.slide(x[1]));
    const page = await openMap(browser, all.file, 3);
    found.push(...await draw(page, { svg: all.svg, textSize: all.layout.textSize, ...all.placed, divide, poster }));
    await page.waitForTimeout(500);

    const out = path.join(ROOT, '..', 'posters', 'philosomap-mirrored');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.screenshot({ path: out + '.png' });
    fs.writeFileSync(out + '.svg', await exportSvg(page));
    await page.pdf({ path: out + '.pdf', width: '1680px', height: '2174px', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    console.log('Wrote posters/philosomap-mirrored .png, .svg and .pdf');
    report(found);
  } finally { await browser.close(); }
}

function report(found) {
  if (!found.length) return console.log('Layout check: no problems');
  console.log(`Layout check: ${found.length} to look at\n` + found.map(f => '  - ' + f).join('\n'));
  process.exitCode = 1;
}

module.exports = { load };
if (require.main === module) main().catch(e => { console.error(process.env.DEBUG ? e : e.message); process.exitCode = 1; });
