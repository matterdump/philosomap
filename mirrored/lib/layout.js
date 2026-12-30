// Reads and writes layout.json, always with one entry on a line so that changes are easy to read on GitHub.
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '..', 'layout.json');

const inline = v => Array.isArray(v) ? `[${v.map(inline).join(', ')}]`
  : v && typeof v === 'object' ? `{${Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${inline(x)}`).join(', ')}}`
  : JSON.stringify(v);

function save(layout) {
  const part = ([name, v]) => Array.isArray(v)
    ? `  ${JSON.stringify(name)}: [\n${v.map(x => '    ' + inline(x)).join(',\n')}\n  ]`
    : `  ${JSON.stringify(name)}: {\n${Object.entries(v).map(([k, x]) => `    ${JSON.stringify(k)}: ${inline(x)}`).join(',\n')}\n  }`;
  fs.writeFileSync(FILE, `{\n${Object.entries(layout).map(part).join(',\n')}\n}\n`);
}
module.exports = { read: () => JSON.parse(fs.readFileSync(FILE, 'utf8')), save };
