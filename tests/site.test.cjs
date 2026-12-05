// Browser tests for the TSIS #01 site (real Chromium via Playwright).
// Local:    node tools/serve.cjs &  node tests/site.test.cjs
// Deployed: node tests/site.test.cjs --url https://YOUR-SUBDOMAIN.freedev.app [--prefix D]
// Writes tests/results.json and screenshots to docs/evidence/.
const fs = require('fs');
const path = require('path');
const { chromium, firefox, webkit } = require('playwright');
// Browser engine: BROWSER=chromium (default) | firefox | webkit
const ENGINE = { chromium, firefox, webkit }[process.env.BROWSER || 'chromium'];
if (!ENGINE) throw new Error('BROWSER must be chromium, firefox or webkit');

const args = process.argv.slice(2);
const argVal = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const BASE = (argVal('--url', 'http://127.0.0.1:8099')).replace(/\/$/, '');
const PREFIX = argVal('--prefix', BASE.startsWith('https://') && !BASE.includes('127.0.0.1') ? 'D' : 'T');
const OWNER_EMAIL = 'taco.2006@mail.ru'; // public contact email chosen by the owner
const EVID = path.join(__dirname, '..', 'docs', 'evidence');
const SRC = path.join(__dirname, '..', 'src');
fs.mkdirSync(EVID, { recursive: true });

const LANGS = ['kk', 'ru', 'en'];
const PAGES = ['index.html', 'learning.html', 'contact.html'];
const SECTIONS = ['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact', 'privacy'];
const H1 = { kk: /[әіңғүұқөһ]/i, ru: /олимпиадных задач|Учёба|Предметы|Контакты/, en: /olympiad problems|Subjects|Contact/ };

const tests = [];
const test = (ac, category, steps, expected, fn) => tests.push({ ac, category, steps, expected, fn });

const open = async (ctx, page, lang, file = 'index.html') => {
  await page.goto(`${BASE}/${file}?lang=${lang}`);
  await page.waitForSelector(`html[lang="${lang}"]`);
};
const hScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test('AC-01', 'language', 'Open home page, click RU', 'Russian h1 and <html lang="ru">', async ({ page }) => {
  await page.goto(`${BASE}/index.html`);
  await page.click('[data-testid=lang-ru]');
  const lang = await page.getAttribute('html', 'lang');
  const h1 = await page.textContent('h1');
  return { pass: lang === 'ru' && H1.ru.test(h1), actual: `html lang=${lang}; h1="${h1}"`, shot: true };
});
test('AC-02', 'language', 'Open home page, click KZ (lang-kk)', 'Kazakh h1 and <html lang="kk">', async ({ page }) => {
  await page.goto(`${BASE}/index.html`);
  await page.click('[data-testid=lang-kk]');
  const lang = await page.getAttribute('html', 'lang');
  const h1 = await page.textContent('h1');
  return { pass: lang === 'kk' && H1.kk.test(h1), actual: `html lang=${lang}; h1="${h1}"`, shot: true };
});
test('AC-03', 'language', 'Open home page, click RU then EN', 'English h1 and <html lang="en">', async ({ page }) => {
  await page.goto(`${BASE}/index.html`);
  await page.click('[data-testid=lang-ru]');
  await page.click('[data-testid=lang-en]');
  const lang = await page.getAttribute('html', 'lang');
  const h1 = await page.textContent('h1');
  const pressed = await page.getAttribute('[data-testid=lang-en]', 'aria-pressed');
  return { pass: lang === 'en' && H1.en.test(h1) && pressed === 'true', actual: `html lang=${lang}; h1="${h1}"; aria-pressed(EN)=${pressed}`, shot: true };
});
test('AC-04', 'responsive', 'At 375x800 open all 3 pages in all 3 languages, measure horizontal overflow', 'scrollWidth <= viewport width on all 9 combinations', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  const bad = [];
  for (const f of PAGES) for (const l of LANGS) { await open(null, page, l, f); const o = await hScroll(page); if (o > 0) bad.push(`${f}/${l}:+${o}px`); }
  await open(null, page, 'kk', 'learning.html');
  return { pass: bad.length === 0, actual: bad.length ? `overflow: ${bad.join(', ')}` : 'no horizontal overflow on 9/9 page-language combinations', shot: true };
});
test('AC-04', 'responsive', 'Repeat the overflow check at 320, 768 and 1280 px (home, 3 languages)', 'No horizontal overflow at any width', async ({ page }) => {
  const bad = [];
  for (const w of [320, 768, 1280]) { await page.setViewportSize({ width: w, height: 800 }); for (const l of LANGS) { await open(null, page, l); const o = await hScroll(page); if (o > 0) bad.push(`${w}/${l}:+${o}px`); } }
  return { pass: bad.length === 0, actual: bad.length ? bad.join(', ') : 'no overflow at 320, 768, 1280 px', shot: false };
});
test('AC-05', 'navigation', 'At 375 px: focus menu button, press Enter, then Escape', 'Nav hidden -> visible (aria-expanded=true) -> hidden again', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await open(null, page, 'en');
  const vis = () => page.isVisible('#site-nav a[href*="learning"]');
  const before = await vis();
  await page.focus('[data-testid=menu]');
  await page.keyboard.press('Enter');
  const opened = await vis();
  const exp1 = await page.getAttribute('[data-testid=menu]', 'aria-expanded');
  await page.screenshot({ path: path.join(EVID, `${PREFIX}-menu-open.png`) });
  await page.keyboard.press('Escape');
  const closed = !(await vis());
  const exp2 = await page.getAttribute('[data-testid=menu]', 'aria-expanded');
  return { pass: !before && opened && closed && exp1 === 'true' && exp2 === 'false', actual: `hidden=${!before}, opened=${opened}, expanded=${exp1}, closedAfterEsc=${closed}, expanded=${exp2}`, evidence: `docs/evidence/${PREFIX}-menu-open.png` };
});
test('AC-06', 'navigation', 'Choose KZ (lang-kk) on home, click "Learning" in nav, then "Contact"', 'Language stays kk on both pages', async ({ page }) => {
  await page.goto(`${BASE}/index.html`);
  await page.click('[data-testid=lang-kk]');
  await page.click('#site-nav a[data-nav=learning]');
  await page.waitForURL(/learning\.html/);
  const l1 = await page.getAttribute('html', 'lang');
  const h1a = await page.textContent('h1');
  await page.click('#site-nav a[data-nav=contact]');
  await page.waitForURL(/contact\.html/);
  const l2 = await page.getAttribute('html', 'lang');
  const h1b = await page.textContent('h1');
  return { pass: l1 === 'kk' && l2 === 'kk' && h1a === 'Пәндер' && h1b === 'Байланыс', actual: `learning: lang=${l1}, h1="${h1a}"; contact: lang=${l2}, h1="${h1b}"`, shot: true };
});
test('AC-06', 'navigation', 'Block localStorage (private-mode simulation), choose RU, navigate to Learning', 'Language still ru (carried by ?lang=), no script error', async ({ browser }) => {
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}/index.html`);
  await page.click('[data-testid=lang-ru]');
  await page.click('#site-nav a[data-nav=learning]');
  await page.waitForURL(/learning\.html/);
  const lang = await page.getAttribute('html', 'lang');
  const h1 = await page.textContent('h1');
  await ctx.close();
  return { pass: lang === 'ru' && h1 === 'Предметы' && errors.length === 0, actual: `lang=${lang}; h1="${h1}"; page errors=${errors.length}` };
});
test('AC-07', 'content', 'Open the 3 pages in each language and look for the 8 data-section blocks', 'Each of intro, education, subjects, activities, projects, plans, contact, privacy exists and has visible text', async ({ page }) => {
  const missing = [];
  for (const l of LANGS) {
    const found = new Set();
    for (const f of PAGES) {
      await open(null, page, l, f);
      const items = await page.$$eval('[data-section]', (els) => els.map((e) => [e.getAttribute('data-section'), e.innerText.trim().length]));
      items.forEach(([n, len]) => { if (len > 20) found.add(n); });
    }
    SECTIONS.filter((s) => !found.has(s)).forEach((s) => missing.push(`${l}:${s}`));
  }
  await open(null, page, 'en', 'learning.html');
  return { pass: missing.length === 0, actual: missing.length ? `missing/empty: ${missing.join(', ')}` : 'all 8 sections present with text in kk, ru, en', shot: true };
});
test('AC-07', 'i18n', 'Compare dictionary keys and look for untranslated strings', 'Same keys in kk, ru, en; no kk/ru string equal to its English text (except names and "GitHub"/product names)', async () => {
  global.window = {}; delete require.cache[require.resolve('../src/assets/i18n.js')]; require('../src/assets/i18n.js');
  const I = global.window.I18N; const keys = Object.keys(I.en);
  const problems = [];
  for (const l of ['kk', 'ru']) {
    keys.forEach((k) => { if (!(k in I[l])) problems.push(`${l} lacks ${k}`); });
    Object.keys(I[l]).forEach((k) => { if (!(k in I.en)) problems.push(`${l} extra ${k}`); });
    keys.forEach((k) => { const e = I.en[k]; if (e && I[l][k] === e && !/^(sub\.se|contact\.link|brand)$/.test(k)) problems.push(`${l} same as en: ${k}`); });
  }
  return { pass: problems.length === 0, actual: problems.length ? problems.join('; ') : `${keys.length} keys, kk/ru/en identical key sets, no untranslated strings` };
});
test('AC-08', 'privacy', 'Open every page in every language; search visible text and links for phone, email, street address patterns; open contact page', 'No phone or address; the only email is the owner\'s public one, only on the contact page; contact link is https://github.com/MiniNinjaMini', async ({ page }) => {
  const hits = [];
  for (const l of LANGS) for (const f of PAGES) {
    await open(null, page, l, f);
    const txt = await page.evaluate(() => document.body.innerText + ' ' + [...document.querySelectorAll('a')].map((a) => a.href).join(' '));
    const mails = (txt.match(/[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}/gi) || []).filter((m) => !(f === 'contact.html' && m.toLowerCase() === OWNER_EMAIL));
    if (mails.length) hits.push(`${l}/${f}: email ${mails.join(' ')}`);
    if (/(\+?\d[\d\s().-]{8,}\d)/.test(txt.replace(/https?:\/\/\S+/g, ''))) hits.push(`${l}/${f}: phone-like`);
    if (/\b(ул\.|улица|көшесі|street|st\.)\s*\d/i.test(txt)) hits.push(`${l}/${f}: address-like`);
  }
  await open(null, page, 'en', 'contact.html');
  const href = await page.getAttribute('a[href^="https://github.com/MiniNinjaMini"].btn', 'href');
  const mail = await page.getAttribute('a[href^="mailto:"]', 'href');
  return { pass: hits.length === 0 && href === 'https://github.com/MiniNinjaMini' && mail === 'mailto:' + OWNER_EMAIL, actual: hits.length ? hits.join(', ') : `no phone/address patterns and no other emails on 9 page views; contact link=${href}; email link=${mail}`, shot: true };
});
test('AC-09', 'accessibility', 'Check every page and language: image alt, one h1, skip link is first focusable, lang buttons have accessible names', 'All true', async ({ page }) => {
  const bad = [];
  for (const l of LANGS) for (const f of PAGES) {
    await open(null, page, l, f);
    const r = await page.evaluate(() => ({
      noAlt: [...document.images].filter((i) => !(i.getAttribute('alt') || '').trim()).length,
      h1: document.querySelectorAll('h1').length,
      skip: document.querySelector('a.skip') && document.querySelector('a.skip').getAttribute('href') === '#main' && !!document.getElementById('main'),
      names: [...document.querySelectorAll('.langs button')].every((b) => (b.getAttribute('aria-label') || '').length > 5),
    }));
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => document.activeElement.className);
    const rawHtml = fs.existsSync(path.join(SRC, f)) ? fs.readFileSync(path.join(SRC, f), 'utf8') : '';
    const rawNoAlt = (rawHtml.match(/<img\b[^>]*>/gi) || []).filter((t) => !/(?<![-\w])alt\s*=\s*"[^"]+"/i.test(t)).length;
    if (rawNoAlt) r.rawNoAlt = rawNoAlt;
    if (r.noAlt || rawNoAlt || r.h1 !== 1 || !r.skip || !r.names || first !== 'skip') bad.push(`${l}/${f}: ${JSON.stringify(r)} first=${first}`);
  }
  await open(null, page, 'ru');
  await page.keyboard.press('Tab');
  return { pass: bad.length === 0, actual: bad.length ? bad.join('; ') : '9/9 page views: images have alt, exactly one h1, skip link first in tab order, language buttons named', shot: true };
});
test('AC-09', 'accessibility', 'Compute colour contrast of body text, lead, card text, button, active language button and footer in light and dark scheme', 'Every pair >= 4.5:1', async ({ browser }) => {
  const out = []; let min = 99;
  for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ colorScheme: scheme, reducedMotion: 'reduce' }); const page = await ctx.newPage();
    await open(null, page, 'en', 'learning.html');
    const pairs = await page.evaluate(() => {
      const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number);
      const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; el = el.parentElement; } return 'rgb(255,255,255)'; };
      const q = (s) => document.querySelector(s);
      return [['body', 'main h1'], ['lead', '.lead'], ['card text', '.card p'], ['link', '.more'], ['footer', '.site-footer p'], ['pressed lang', '.langs button[aria-pressed=true]'], ['nav current', '.nav a[aria-current]'], ['kicker/alt block', '.block.alt h2']].map(([n, s]) => { const e = q(s); if (!e) return [n, null, null]; return [n, rgb(getComputedStyle(e).color), rgb(bgOf(e))]; });
    });
    for (const [n, fg, bg] of pairs) { if (!fg) continue; const r = ratio(fg, bg); min = Math.min(min, r); if (r < 4.5) out.push(`${scheme}:${n}=${r.toFixed(2)}`); }
    await ctx.close();
  }
  return { pass: out.length === 0, actual: out.length ? `below 4.5: ${out.join(', ')}` : `all checked pairs >= 4.5:1 in light and dark (lowest ${min.toFixed(2)}:1)` };
});
test('AC-10', 'metadata', 'Read <meta charset>, viewport, <title> and description in each language on each page', 'charset utf-8, viewport present, title and description non-empty and different per language', async ({ page }) => {
  const bad = [];
  for (const f of PAGES) {
    const titles = new Set();
    for (const l of LANGS) {
      await open(null, page, l, f);
      const r = await page.evaluate(() => ({
        cs: (document.querySelector('meta[charset]') || {}).getAttribute && document.querySelector('meta[charset]').getAttribute('charset').toLowerCase(),
        vp: !!document.querySelector('meta[name=viewport]'), title: document.title, desc: (document.querySelector('meta[name=description]') || {}).content || '',
      }));
      titles.add(r.title);
      if (r.cs !== 'utf-8' || !r.vp || r.title.length < 8 || r.desc.length < 20) bad.push(`${l}/${f}: ${JSON.stringify(r)}`);
    }
    if (titles.size !== 3) bad.push(`${f}: titles not distinct across languages`);
  }
  await open(null, page, 'kk', 'index.html');
  return { pass: bad.length === 0, actual: bad.length ? bad.join('; ') : 'utf-8 charset, viewport, distinct titles and descriptions on 3 pages x 3 languages', shot: false };
});
test('AC-11', 'links', 'Fetch every internal link and asset of the 4 pages; list every URL scheme used', 'All internal targets answer 200; no http:// URL anywhere; external links are https', async ({ page, request }) => {
  const bad = []; const checked = new Set(); const ext = new Set();
  for (const f of [...PAGES, '404.html']) {
    await page.goto(`${BASE}/${f}?lang=en`);
    const urls = await page.evaluate(() => [...document.querySelectorAll('a[href],link[href],script[src],img[src]')].map((e) => e.href || e.src));
    for (const u of urls) {
      if (u.startsWith('http://') && !u.startsWith('http://127.0.0.1')) bad.push(`insecure ${u}`);
      if (u.startsWith('mailto:')) { ext.add(u); continue; }
      const same = u.startsWith(BASE);
      if (!same) { ext.add(u); if (!u.startsWith('https://')) bad.push(`non-https external ${u}`); continue; }
      const clean = u.split('?')[0].split('#')[0];
      if (checked.has(clean)) continue; checked.add(clean);
      const res = await request.get(clean);
      if (res.status() !== 200) bad.push(`${res.status()} ${clean}`);
    }
  }
  for (const rel of ['assets/app.js', 'assets/style.css', 'assets/i18n.js', 'assets/monogram.svg', 'index.html', 'learning.html', 'contact.html', '404.html']) {
    const f = fs.existsSync(path.join(SRC, rel)) ? fs.readFileSync(path.join(SRC, rel), 'utf8') : '';
    if (/http:\/\/(?!www\.w3\.org)/.test(f)) bad.push(`http:// in ${rel}`);
  }
  await open(null, page, 'en', 'contact.html');
  return { pass: bad.length === 0, actual: bad.length ? bad.join('; ') : `${checked.size} internal URLs answered 200; ${ext.size} external https links (${[...ext].join(', ')}); no http:// found`, shot: false };
});
test('AC-11', 'errors', 'Open /no-such-page.html; open /404.html directly in RU', 'Server shows the friendly 404 page (not a blank error); 404 page has a link home', async ({ page }) => {
  // InfinityFree answers the first visit with an anti-bot page (200) that reloads the URL with &i=1;
  // the status that counts is the last document response for this URL.
  const statuses = [];
  page.on('response', (r) => { if (r.request().resourceType() === 'document' && r.url().includes('/no-such-page.html')) statuses.push(r.status()); });
  await page.goto(`${BASE}/no-such-page.html?lang=ru`);
  await page.waitForSelector('html[lang=ru]');
  const status = statuses[statuses.length - 1];
  const h1 = await page.textContent('h1');
  const home = await page.isVisible('a.btn[href*="index.html"]');
  return { pass: status === 404 && h1 === 'Страница не найдена' && home, actual: `status=${status}; h1="${h1}"; home link visible=${home}`, shot: true };
});
test('', 'security', 'Inspect source for inline scripts, innerHTML, eval, CSP meta, third-party hosts', 'No inline script, no innerHTML/eval/document.write, CSP meta on every page, no third-party hosts loaded', async () => {
  const bad = [];
  for (const f of [...PAGES, '404.html']) {
    const h = fs.readFileSync(path.join(SRC, f), 'utf8');
    if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(h)) bad.push(`${f}: inline script`);
    if (!/Content-Security-Policy/i.test(h)) bad.push(`${f}: no CSP`);
    if (/\son\w+\s*=/i.test(h)) bad.push(`${f}: inline event handler`);
  }
  const js = fs.readFileSync(path.join(SRC, 'assets/app.js'), 'utf8');
  if (/innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function/.test(js)) bad.push('app.js: unsafe DOM/eval API');
  return { pass: bad.length === 0, actual: bad.length ? bad.join('; ') : '4 pages: no inline scripts or handlers, CSP present; app.js uses textContent/setAttribute only' };
});
test('', 'browser', 'Load every page in each language and collect console errors, page errors and failed requests', 'Zero errors', async ({ page }) => {
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('requestfailed', (r) => errs.push('failed ' + r.url()));
  for (const l of LANGS) for (const f of PAGES) await open(null, page, l, f);
  return { pass: errs.length === 0, actual: errs.length ? errs.join('; ') : '0 console errors, 0 page errors, 0 failed requests over 9 page loads' };
});
test('', 'performance', 'Sum transferred bytes of home page with all assets; count requests', 'Under 120 KB and no third-party requests', async ({ page }) => {
  let bytes = 0; const hosts = new Set();
  page.on('response', async (r) => { try { const b = await r.body(); bytes += b.length; hosts.add(new URL(r.url()).host); } catch (e) { /* ignore */ } });
  await page.goto(`${BASE}/index.html?lang=en`, { waitUntil: 'networkidle' });
  return { pass: bytes < 120 * 1024 && hosts.size === 1, actual: `${(bytes / 1024).toFixed(1)} KB, hosts: ${[...hosts].join(', ')}` };
});

test('AC-06', 'navigation', 'Block localStorage, open the 404 page in RU, read the href of its "Home" button and brand link', 'Both links carry ?lang=ru', async ({ browser }) => {
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/no-such-page.html?lang=ru`);
  await page.waitForSelector('html[lang=ru]');
  const hrefs = await page.$$eval('a.btn, a.brand', (a) => a.map((x) => x.getAttribute('href')));
  await ctx.close();
  return { pass: hrefs.length >= 2 && hrefs.every((h) => /lang=ru/.test(h)), actual: `hrefs: ${hrefs.join(' | ')}` };
});
test('AC-06', 'language', 'Open index.html?lang=ru, click KZ (lang-kk), read the address bar, reload', 'URL shows lang=kk and the page stays Kazakh after reload', async ({ page }) => {
  await page.goto(`${BASE}/index.html?lang=ru`);
  await page.click('[data-testid=lang-kk]');
  const url = page.url();
  await page.reload();
  await page.waitForSelector('html[lang]');
  const lang = await page.getAttribute('html', 'lang');
  return { pass: /lang=kk/.test(url) && lang === 'kk', actual: `url=${url.replace(BASE, '')}; after reload lang=${lang}` };
});
test('AC-09', 'accessibility', 'Read the accessible name of each language button in each language', 'Name contains the visible text (KK/RU/EN) and the button has no conflicting lang attribute', async ({ page }) => {
  const bad = [];
  for (const l of LANGS) {
    await open(null, page, l);
    const r = await page.$$eval('.langs button', (bs) => bs.map((b) => ({ vis: b.textContent.trim(), name: b.getAttribute('aria-label'), lang: b.getAttribute('lang') })));
    r.forEach((b) => { if (!b.name.toLowerCase().includes(b.vis.toLowerCase()) || b.lang) bad.push(`${l}: ${JSON.stringify(b)}`); });
  }
  return { pass: bad.length === 0, actual: bad.length ? bad.join('; ') : 'accessible names contain the visible label in 3 languages; no lang attribute on buttons' };
});
test('AC-07', 'i18n', 'Compare the static English text inside the HTML files with the English dictionary', 'Every data-i18n element in the HTML has the same text as i18n.en (no-JS fallback is not stale)', async () => {
  global.window = {}; delete require.cache[require.resolve('../src/assets/i18n.js')]; require('../src/assets/i18n.js');
  const EN = global.window.I18N.en; const bad = [];
  for (const f of [...PAGES, '404.html']) {
    const h = fs.readFileSync(path.join(SRC, f), 'utf8');
    for (const m of h.matchAll(/<(\w+)[^>]*\sdata-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
      const unescape = (x) => x.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
      if (!(m[2] in EN)) bad.push(`${f}: unknown key ${m[2]}`); else if (unescape(m[3].trim()) !== EN[m[2]]) bad.push(`${f}: ${m[2]} differs`);
    }
  }
  return { pass: bad.length === 0, actual: bad.length ? bad.slice(0, 6).join('; ') : 'static English text equals i18n.en for every data-i18n element on 4 pages' };
});

(async () => {
  const browser = await ENGINE.launch();
  const browserVersion = ENGINE.name() + ' ' + browser.version();
  const results = [];
  const counters = {};
  for (const t of tests) {
    const n = (counters.n = (counters.n || 0) + 1);
    const id = `${PREFIX}-${String(n).padStart(2, '0')}`;
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    let r;
    try { r = await t.fn({ browser, page, request: ctx.request }); } catch (e) { r = { pass: false, actual: 'exception: ' + e.message }; }
    let evidence = r.evidence || '';
    if (r.shot) { evidence = `docs/evidence/${id}.png`; await page.screenshot({ path: path.join(__dirname, '..', evidence), fullPage: false }); }
    await ctx.close();
    results.push({ test_id: id, ac_id: t.ac, category: t.category, steps: t.steps, expected: t.expected, actual: r.actual, result: r.pass ? 'PASS' : 'FAIL', date: new Date().toISOString().slice(0, 10), evidence });
    console.log(`${id} ${r.pass ? 'PASS' : 'FAIL'} [${t.ac || '-'}] ${t.category}: ${r.actual}`);
  }
  await browser.close();
  fs.writeFileSync(path.join(__dirname, `results-${PREFIX}.json`), JSON.stringify({ base: BASE, browser: browserVersion, run_at: new Date().toISOString(), results }, null, 2));
  const failed = results.filter((x) => x.result === 'FAIL').length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})();
