# Agent instructions

## Scope
Static personal website for TSIS #01 in `src/` (HTML, CSS, vanilla JavaScript). Three languages: Kazakh (kk), Russian (ru), English (en). No framework, no runtime dependency, no external request, no backend, no login.

## Commands
- `node tools/version-assets.cjs` after changing `style.css`, `i18n.js` or `app.js` (adds `?v=<hash>` so browsers do not keep an old cached copy; the host caches for 30 days).
- `node tools/serve.cjs 8099`: serve `src/` locally.
- `npm test`: run the Playwright browser tests against the local server (`--url <https-url>` for the deployed site).
- `node tools/results-to-csv.cjs`: rebuild `docs/tests.csv` from `tests/results-*.json`.
- `node tools/check-content.cjs`: list optional personal items that are still empty.
- `python3 tools/build_submission.py`: rebuild `submission/01_Report.pdf`, `03_AI_Evidence.pdf`, `05_presentation.pptx` from the Markdown and CSV sources.

## Conventions
- Text lives only in `src/assets/i18n.js`. Every translatable element has `data-i18n="key"`; the English text inside the HTML must equal `i18n.en` (test T-23 enforces this). All three languages must have the same keys.
- An empty string in the dictionary hides an optional item. Do not put placeholder text in the site.
- Required markers: `data-testid="lang-kk|lang-ru|lang-en"` on every main page, `data-testid="menu"` on the menu button, `data-section` = intro, education, subjects, activities, projects, plans, contact, privacy.
- Use `textContent` and `setAttribute` only. No `innerHTML`, `eval`, inline scripts or inline event handlers. Keep the Content-Security-Policy meta tag on every page.
- Every image needs real `alt` text (also translated). No `http://` URLs; external links use https and `rel="noopener"`.
- Do not publish phone, home address, grades, documents, private photos or credentials. The only email allowed is the owner's public one (taco.2006@mail.ru) on the contact page. Never commit secrets (the repository is public).
- Commit often with a meaningful message; one logical change per commit.
- Record only real tests, real AI exchanges and real checkpoints. If something did not happen, say so.

## Acceptance criteria
Defined in `docs/requirements.csv` (AC-01 to AC-11) and traced to tests in `docs/tests.csv`:
- AC-01..03 language buttons switch text and `<html lang>` for ru, kk, en.
- AC-04 no horizontal scrolling at 320, 375, 768, 1280 px.
- AC-05 menu works with keyboard and Escape on narrow screens.
- AC-06 language is kept across pages, also with blocked storage, and also from the 404 page.
- AC-07 all 8 `data-section` blocks exist with text; translations are complete.
- AC-08 no phone or address; no email except the owner's public one on the contact page; GitHub profile link as contact method.
- AC-09 alt text, one h1, skip link, contrast >= 4.5:1, accessible names that contain the visible label.
- AC-10 charset, viewport, distinct titles and descriptions per language.
- AC-11 all internal links and assets answer 200, no insecure URLs, friendly 404.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
