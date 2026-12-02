// Usage: node tools/set-site-url.cjs https://name.freedev.app 2026-12-05
// Replaces {{SITE_URL}} and {{LAUNCH_DATE}} in docs, submission files and submission.json.
const fs = require('fs'), path = require('path');
const [url, date] = process.argv.slice(2);
if (!/^https:\/\/[a-z0-9.-]+(\/\S*)?$/i.test(url || '') || !/^\d{4}-\d{2}-\d{2}$/.test(date || '')) {
  console.error('usage: node tools/set-site-url.cjs https://host YYYY-MM-DD'); process.exit(1);
}
const files = ['submission.json', 'submission/04_Demo.txt', 'docs/06_deployment.md', 'README.md', 'docs/07_reflection.md'];
let n = 0;
for (const f of files) {
  const p = path.join(__dirname, '..', f);
  if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, 'utf8');
  const r = s.replaceAll('{{SITE_URL}}', url).replaceAll('{{LAUNCH_DATE}}', date);
  if (r !== s) { fs.writeFileSync(p, r); n++; console.log('updated', f); }
}
console.log(n + ' file(s) updated');
