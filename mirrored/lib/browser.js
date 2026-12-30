// Opens the live map in a headless Chrome, with its font loaded from node_modules
// so that every computer measures and draws the text in the same way.
const fs = require('fs'), path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..');
const BUILD = path.join(ROOT, 'build');
const FONT = path.join(ROOT, 'node_modules', '@fontsource', 'alegreya-sans');

// The page as stored, and the map drawing cut out of it. The drawing is used as it is
// stored, before the page's own scripts animate or resize anything.
function readMap(file) {
  const html = fs.readFileSync(file, 'utf8');
  const start = html.indexOf('<svg id="map"');
  if (start < 0) throw Error(`No <svg id="map"> in ${file}`);
  let depth = 0;
  for (const m of html.slice(start).matchAll(/<svg\b|<\/svg>/g)) {
    depth += m[0] === '</svg>' ? -1 : 1;
    if (!depth) return { html, svg: html.slice(start, start + m.index + m[0].length) };
  }
  throw Error('The map drawing is not closed');
}

function pageCopy(html) {
  if (!fs.existsSync(FONT)) throw Error('Run "npm install" in this folder first');
  let css = '';
  for (const w of [400, 500, 700, 800])
    css += fs.readFileSync(path.join(FONT, `${w}.css`), 'utf8')
      .replaceAll('url(./files/', `url(${pathToFileURL(FONT)}/files/`);
  const out = html.replace(/<link[^>]*fonts\.g[^>]*>/g, '')
    .replace('</title>', () => `</title><style>${css}</style>`);
  fs.mkdirSync(BUILD, { recursive: true });
  const file = path.join(BUILD, 'page.html');
  fs.writeFileSync(file, out);
  return file;
}

async function launch() {
  const { chromium } = require('playwright');
  const args = process.getuid?.() === 0 ? ['--no-sandbox'] : [];
  const tries = [{}, { channel: 'chrome' }, { channel: 'msedge' }];
  if (process.env.CHROME_PATH) tries.unshift({ executablePath: process.env.CHROME_PATH });
  for (const t of tries) {
    try { return await chromium.launch({ ...t, args }); } catch { /* try the next one */ }
  }
  throw Error('No Chrome found. Run "npx playwright install chromium", or set CHROME_PATH to your Chrome.');
}

// The live map in its print layout, which is what the poster is based on
async function openMap(browser, file, scale) {
  const page = await browser.newPage({ viewport: { width: 1680, height: 2174 }, deviceScaleFactor: scale });
  await page.emulateMedia({ media: 'print' });
  await page.goto(pathToFileURL(file) + '?poster');
  await page.waitForTimeout(2500);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

module.exports = { ROOT, BUILD, readMap, pageCopy, launch, openMap };
