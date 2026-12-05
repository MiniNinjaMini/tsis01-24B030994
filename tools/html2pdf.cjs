// Print an HTML file to an A4 PDF with Playwright (Chromium). Used by tools/build_submission.py.
// Usage: node tools/html2pdf.cjs <input.html> <output.pdf>
const { chromium } = require('playwright');
const { pathToFileURL } = require('url');
(async () => {
  const [input, output] = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(pathToFileURL(input).href, { waitUntil: 'load' });
  await page.pdf({ path: output, format: 'A4', margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' }, printBackground: true });
  await browser.close();
})();
