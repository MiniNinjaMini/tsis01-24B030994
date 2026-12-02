# Review of /home/claude/tsis1/review_copy

I read every file under src/, tests/site.test.cjs, tools/check-content.cjs, docs/requirements.csv, AGENTS.md, README.md, submission.json and the docs/*.md stubs. I also ran read-only node scripts for i18n key parity, HTML-versus-dictionary drift, and colour contrast. I did not run the Playwright tests or open a browser.

Checks that came out clean:
- All 8 `data-section` values exist across the pages.
- Every main page has `data-testid` buttons `lang-kk`, `lang-ru` and `lang-en`.
- Every page has `<meta charset="utf-8">`, a viewport meta and a title.
- Every `<img>` has alt text, and there is exactly one h1 per page.
- The only `http://` string in `src/` is the SVG xmlns in `monogram.svg`, which is not a request.
- The kk, ru and en dictionaries have identical key sets, with no unused or undefined keys.
- All contrast pairs I computed are at least 4.94:1 in light and dark mode.
- Total `src/` size is about 51 KB.

## Findings

**F-01 | Requirements + privacy | medium**
- File: `src/index.html:68`, `src/contact.html:57`, `src/404.html:45`, `src/learning.html:101,110`. `docs/tests.csv:16` also repeats it.
- Code: `<a href="https://github.com/baiz170/tsis01-24B030994" rel="noopener" ...>`
- Problem: the repo name embeds what looks like the KBTU student ID (24B030994). It is a link target on every page, in the page source and in the footer of every page. NFR-03, `privacy.p3` ("no private identifiers") and the grader rule "no private data" forbid private identifiers. The rendered text does not show it, but the DOM, `.href` and the test evidence do. The site's own privacy statement is then inaccurate.
- Verify: `grep -rn "24B030994" src docs`. Then decide whether the ID counts as private. If the course mandates this repo name, the site could link to a non-ID name or to the profile only.

**F-02 | Requirements (FR-09, FR-11) | medium**
- File: `src/404.html:18,21-23,38`, `src/assets/app.js:67`
- Code: `<a href="/index.html" ...>` and `if (/^[a-z0-9_-]+\.html(\?.*)?$/i.test(href))`
- Problem: the regex only matches relative `name.html` hrefs. The 404 page's brand, nav and "Home" links start with `/`, so they never get `?lang=`. With blocked storage, the language is lost when leaving the 404 page. FR-09 says the language is kept "even if browser storage is blocked". The AC-06 test only covers index to learning to contact, so it does not catch this.
- Verify: block localStorage, open `/x.html?lang=ru` (the 404 page), then inspect `a.btn` and see its href stays `/index.html`.

**F-03 | Requirements / usability | low-medium**
- File: `src/assets/app.js:19-21, 79-82`
- Code: `var l = fromUrl() || readStored();` while `setLang` only calls `writeStored(lang); apply(lang);`
- Problem: clicking a language button never updates the address bar. Open `index.html?lang=ru` (a link from another page always carries `?lang`), click KK, then reload. The URL parameter beats storage, so the page returns to RU. A copied URL also shows the stale language.
- Fix: use `history.replaceState` in `setLang`.
- Verify: browser steps above.

**F-04 | Requirements (FR-11) | low-medium**
- File: `src/.htaccess:2` and `src/404.html:9-12`
- Code: `ErrorDocument 404 /404.html`
- Problem: the 404 page works only if the site is served from the host's web root, because it uses absolute `/assets/...` paths. The README and `docs/06_deployment.md` are empty, so this is not documented. Also, InfinityFree may inject its own scripts or an anti-bot challenge. The page-wide CSP (`script-src 'self'`) would block those, and the deployed test (`--url`) could behave differently from local. This is an unverified host quirk.
- Verify: `curl -sI https://<site>/nope.html` and view the source of the body returned.

**F-05 | Security / requirements (NFR-04) | medium**
- File: `src/.htaccess:1-8`
- Problem: nothing forces HTTPS. There is no `RewriteRule` redirecting http to https and no HSTS header. NFR-04 says "HTTPS only". A visitor who opens `http://site` stays on http. The Header lines are also wrapped in `<IfModule mod_headers.c>`, so if the module is missing they are silently skipped. The CSP exists only as a `<meta>`, which cannot carry `frame-ancestors`. Clickjacking protection depends only on `X-Frame-Options`, which may not be applied.
- Verify: `curl -sI http://<site>/` (expect a 301 to https) and `curl -sI https://<site>/ | grep -i -E "x-frame|nosniff|referrer|strict-transport"`.

**F-06 | Requirements (NFR-06) | medium**
- File: `AGENTS.md:1-13`, `README.md:1-28`, `submission.json:2-5`, `docs/01_requirements.md` through `docs/08_checkpoints.md`
- Problem: NFR-06 requires that "README and AGENTS.md describe commands and conventions". Both are empty templates: all headings, no content. `submission.json` has an empty student_id, full_name, group and vibe_*, and `site_url` is just `"https://"`. The docs/*.md files are each 107 to 214 bytes of headings. This is a deliverable gap, not a code bug.
- Verify: `wc -c AGENTS.md README.md docs/*.md`, `cat submission.json`.

**F-07 | Accessibility | low**
- File: `src/index.html:26-28` (same on the other 3 pages), `src/assets/i18n.js` keys `lang.kk/ru/en`
- Code: `<button ... lang="kk" aria-pressed="false" aria-label="Switch language to Kazakh" ...>KK</button>`
- Problem: visible text "KK" is not contained in the accessible name "Switch language to Kazakh". That breaks WCAG 2.5.3 (Label in Name) and hurts speech-control users who say "click KK". Also, on the RU page the aria-label becomes Russian text while the button still has `lang="kk"`. A screen reader will pronounce Russian text with Kazakh rules.
- Verify: axe or a browser accessibility tree. Or run `document.querySelector('[data-testid=lang-kk]').getAttribute('aria-label')` in the console.

**F-08 | Accessibility | low**
- File: `src/assets/app.js:94-97`, `src/assets/i18n.js` key `menu.open`
- Problem: the menu button always reads "Menu" and has no separate "Close" label. State is conveyed only by `aria-expanded`, which is acceptable. Focus is not moved into the nav on open. Language changes are not announced, because there is no live region; only the `lang` attribute and `aria-pressed` change. These are minor.
- Verify: use VoiceOver or NVDA at 375 px.

**F-09 | Accessibility / SEO | low**
- File: `src/index.html:2,7,8`, `src/assets/app.js:55-57`
- Problem: static HTML is always English (`lang="en"`, title, description). The translated title, description and `lang` are set only by JS. Crawlers, link previews and no-JS visitors always get English, even for `?lang=kk`. With JS on there is a flash of English before the swap, because scripts are `defer`. US-09 ("titles and descriptions in my language") holds only with JS.
- Verify: `curl -s "https://<site>/index.html?lang=kk" | grep -E "<title>|<html"`.

**F-10 | Maintainability | medium**
- File: all of `src/*.html` against `src/assets/i18n.js` (en block, lines 4-~165)
- Problem: all English text exists twice: once as fallback inside the HTML and once in `i18n.en`. They are currently in sync (my script found no drift), but nothing enforces it. `check-content.cjs` only lists empty optional items, and the test suite compares only kk/ru/en dictionaries with each other. A later edit to one copy gives different text with and without JS. NFR-06 says "content in dictionaries separate from markup", yet the markup carries a full copy. The header, footer and language bar (about 25 lines) are also copy-pasted into 4 pages. Changing the GitHub URL means editing 5 places in 4 files.
- Verify: `grep -c "data-i18n" src/*.html`. Edit one `en` string in `i18n.js` and see that the no-JS text differs.

**F-11 | Maintainability / robustness | low**
- File: `src/assets/app.js:23-26, 49, 53, 56-57`
- Code: `return ... : (dict.en || {})[key];` followed by `setAttribute('alt', t(...))` and `document.title = t(...)`
- Problem: for `data-i18n` text the code checks `typeof val === 'string'`, but the alt, aria-label, meta description and title paths do not. A missing key becomes the literal string "undefined" in alt text or the title. All keys exist today, so this is latent. `window.I18N` missing entirely would also silently do nothing.
- Verify: remove `hero.img` from all three dictionaries and reload.

**F-12 | Maintainability | low**
- File: `src/assets/app.js:42-46` and `src/learning.html:79-80`, `src/index.html:50-51`
- Problem: the optional-item mechanism couples `hidden` markup to emptiness of the first `[data-i18n]` child. If someone fills `edu.major` in only one language, the item appears in that language and hides in the others. `check-content.cjs` lists only items empty in all three. The `<h3>` is empty with no `<p>`, so a filled item shows a heading with no body. Design-wise, it is workable but fragile.
- Verify: set `"edu.major"` in `en` only and switch languages.

**F-13 | Tests / requirements | low**
- File: `tests/site.test.cjs` (AC-11 error test, `[404, 200].includes(status)`)
- Problem: the 404 test accepts HTTP 200. That would pass a "soft 404", which is bad for the "unknown addresses show the 404" requirement. There is no test for the F-01 student-ID pattern, none for the 404 page's `?lang` carry-over (F-02), and none for the http-to-https redirect (F-05). The test setup `ctx.addInitScript` for blocked storage is good.
- Verify: read the line `pass: [404, 200].includes(status)`.

**F-14 | Accessibility | low**
- File: `src/assets/style.css:21,16`
- Problem: the header is `position:sticky` and there is no `scroll-margin-top` or `scroll-padding-top`. A focused element scrolled into view by keyboard can sit under the sticky header (WCAG 2.4.11). On mobile the header grows to several lines when the menu is open. Impact is small because the header is short.
- Verify: Tab through the page at 375 px with the menu open.

## Lenses with no real issue
- **Security (code level):** there is no innerHTML or eval, only `textContent` and `setAttribute`. No inline scripts or handlers. The CSP meta is strict (`default-src 'self'`). There are no secrets, no external requests and no forms. External links have `rel="noopener"`. localStorage is wrapped in try/catch. The only issues are the deployment-level ones in F-05 and F-04.
- **Responsive / no horizontal scroll:** the CSS uses `min(100% - 32px, ...)`, `overflow-wrap:anywhere`, and `auto-fill minmax(min(100%,280px),1fr)`. I found nothing that would overflow at 320 or 375 px by reading. I did not measure it in a browser.
- **Contrast:** the lowest pair is accent on `--bg-alt` at 4.94:1. Everything is above 4.5:1. The non-text border colour is about 1.4:1, but that is decorative, not a control boundary the user needs to find, so I do not count it.

## Findings I am least sure about
1. **F-01 (student ID):** I am inferring that "24B030994" is a KBTU student ID from its format. If the course requires this repo name, it may be acceptable. It is not text a visitor reads.
2. **F-04 and F-05 (InfinityFree behaviour):** I did not reach the live host. Whether `Options -Indexes`, the `Header` directives and `ErrorDocument` work, and whether InfinityFree injects scripts (blocked by the CSP) or sets cookies (conflicts with "no cookies"), is from general knowledge, not observed.
3. **F-03:** the logic is clear from the code, but I did not run it in a browser.
4. **F-07:** this is a strict reading of WCAG 2.5.3. Some reviewers treat "KK" plus a descriptive label as fine.
5. **F-14 and F-08:** minor and speculative; no concrete failure demonstrated.
6. **F-06:** this may be intentional if docs are filled in at a later checkpoint (`docs/08_checkpoints.md` is also a stub), so severity depends on the submission date.
