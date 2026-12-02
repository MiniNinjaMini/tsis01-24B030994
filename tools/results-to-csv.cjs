// Merge tests/results-*.json into docs/tests.csv (same columns as the course template).
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'tests');
const files = fs.readdirSync(dir).filter((f) => /^results-.*\.json$/.test(f)).sort();
const esc = (v) => { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
const cols = ['test_id', 'ac_id', 'category', 'steps', 'expected', 'actual', 'result', 'date', 'evidence', 'fix'];
const notes = fs.existsSync(path.join(dir, 'fix-notes.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'fix-notes.json'), 'utf8')) : {};
const rows = [cols.join(',')];
for (const f of files) for (const r of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).results) rows.push(cols.map((c) => esc(c === 'fix' ? (notes[r.test_id] || '') : r[c])).join(','));
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'tests.csv'), rows.join('\n') + '\n', 'utf8');
console.log(`wrote docs/tests.csv with ${rows.length - 1} rows from ${files.join(', ')}`);
