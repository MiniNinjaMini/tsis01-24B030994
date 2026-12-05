// Adds ?v=<hash> to style.css, i18n.js and app.js references in src/*.html, so that a browser
// that cached an old copy (the host sends max-age=30 days) downloads the new file after an upload.
// Run after every change to these files: node tools/version-assets.cjs
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const src = path.join(__dirname, '..', 'src');
const assets = ['style.css', 'i18n.js', 'app.js'];
const hash = {};
for (const a of assets) hash[a] = crypto.createHash('sha256').update(fs.readFileSync(path.join(src, 'assets', a))).digest('hex').slice(0, 8);
for (const f of fs.readdirSync(src).filter((x) => x.endsWith('.html'))) {
  const p = path.join(src, f);
  let s = fs.readFileSync(p, 'utf8');
  for (const a of assets) s = s.replace(new RegExp(`(assets/${a.replace('.', '\\.')})(\\?v=[0-9a-f]+)?"`, 'g'), `$1?v=${hash[a]}"`);
  fs.writeFileSync(p, s);
}
console.log('asset versions:', hash);
