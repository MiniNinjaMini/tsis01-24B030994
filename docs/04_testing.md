# Testing, security and quality

All results below come from real runs (first on 2026-12-02, last re-run on 2026-12-05) against a local server (`node tools/serve.cjs 8099`) with Chromium driven by Playwright (`tests/site.test.cjs`). Raw results: `tests/results-T.json`; table with steps, expected and actual values: `tests.csv`; screenshots: `evidence/`. **Also done on 2026-12-05:** the same suite against the deployed site (`tests/results-D.json`, 23/23, see `06_deployment.md`) and manual testing with another person on iPhone/Safari (below). **Not done:** automated runs in Firefox and WebKit (the browser download did not finish on this machine).

## Automated checks
23 tests, 23 PASS, 0 FAIL in the final run. Every acceptance criterion AC-01..AC-11 has at least one test.

| Test | AC | Category | Result | Date |
| --- | --- | --- | --- | --- |
| T-01 | AC-01 | language | PASS | 2026-12-02 |
| T-02 | AC-02 | language | PASS | 2026-12-02 |
| T-03 | AC-03 | language | PASS | 2026-12-02 |
| T-04 | AC-04 | responsive | PASS | 2026-12-02 |
| T-05 | AC-04 | responsive | PASS | 2026-12-02 |
| T-06 | AC-05 | navigation | PASS | 2026-12-02 |
| T-07 | AC-06 | navigation | PASS | 2026-12-02 |
| T-08 | AC-06 | navigation | PASS | 2026-12-02 |
| T-09 | AC-07 | content | PASS | 2026-12-02 |
| T-10 | AC-07 | i18n | PASS | 2026-12-02 |
| T-11 | AC-08 | privacy | PASS | 2026-12-02 |
| T-12 | AC-09 | accessibility | PASS | 2026-12-02 |
| T-13 | AC-09 | accessibility | PASS | 2026-12-02 |
| T-14 | AC-10 | metadata | PASS | 2026-12-02 |
| T-15 | AC-11 | links | PASS | 2026-12-02 |
| T-16 | AC-11 | errors | PASS | 2026-12-02 |
| T-17 | - | security | PASS | 2026-12-02 |
| T-18 | - | browser | PASS | 2026-12-02 |
| T-19 | - | performance | PASS | 2026-12-02 |
| T-20 | AC-06 | navigation | PASS | 2026-12-02 |
| T-21 | AC-06 | language | PASS | 2026-12-02 |
| T-22 | AC-09 | accessibility | PASS | 2026-12-02 |
| T-23 | AC-07 | i18n | PASS | 2026-12-02 |

Coverage by area: navigation (T-06..T-08, T-20), three-language switching (T-01..T-03, T-21), responsive layouts at 320/375/768/1280 px (T-04, T-05), links and assets (T-15), error handling/404 (T-16), accessibility and contrast in light and dark (T-12, T-13, T-22), forms (none exist, so no form tests), browser compatibility (automated: Chromium; manual: Safari on iOS, iPhone 15 Pro Max, 2026-12-05; Firefox not tested), security and privacy (T-11, T-17), console errors (T-18), performance (T-19), translations (T-10, T-23).

Are the tests able to fail? Six deliberate breakages were tried (`evidence/mutation_checks.txt`): five were caught at once; one (image without alt) was **missed** and the test was improved until it was caught.

## Manual user testing
Held on **2026-12-05** with one other person, on the deployed site https://minininja.infinityfree.me. Protocol: the tester got only the link and these tasks, without hints: (1) switch to KZ, RU and EN and move between pages, (2) find where the owner studies and his major, (3) find the completed subjects, (4) find the olympiad medals, (5) find how to contact the owner, (6) open and close the phone menu, (7) rotate the phone, (8) say what was unclear, inconvenient or ugly. The result was reported to the owner and written down by the agent from his message.

| Date | Tester (role) | Device / browser | Tasks | Findings | Correction |
| --- | --- | --- | --- | --- | --- |
| 2026-12-05 | Classmate from the Software Engineering course | iPhone 15 Pro Max, Safari (iOS) | 1-8 above | All tasks completed. Tester's words: "сайт свой функционал выполняет, значит жаловаться не на что. объекты при поворотах не едут" (the site does what it should, nothing to complain about; nothing shifts when the phone is rotated) | None needed |

## Defects and corrections
| # | Defect | How found | Correction | Evidence |
| --- | --- | --- | --- | --- |
| DF-01 | 404 page links did not carry `?lang=`; language lost when storage is blocked | AI reviewer F-02, reproduced by new test T-20 (FAIL) | `app.js` link regex accepts a leading slash | `evidence/review_verification_before_fix.txt`, T-20 PASS |
| DF-02 | Choosing a language did not update the address bar; a reload went back to the old language | AI reviewer F-03, reproduced by T-21 (FAIL) | `history.replaceState` in `setLang` | T-21 PASS |
| DF-03 | Language buttons: accessible name did not contain the visible "KK/RU/EN", conflicting `lang` attribute | AI reviewer F-07, reproduced by T-22 (FAIL) | `aria-label` starts with the code; `lang` removed from buttons | T-22 PASS |
| DF-04 | Test T-16 accepted HTTP 200 for a missing page ("soft 404") | AI reviewer F-13 | Test requires status 404 | T-16 PASS |
| DF-05 | Alt-text test could not see a missing `alt` because JavaScript sets it | Mutation check M1 | Test also parses raw HTML | mutation_checks.txt |
| DF-06 | Contrast test gave a false FAIL (ratio 1.00) while a CSS transition was running | First run of the extended suite | Test uses `reducedMotion: reduce` | T-13 PASS |
| DF-07 | Kazakh text problems (nf.text mistranslation, "ойын ойлауы", "белсенділіктер", spelling of "рәсімделген", surname endings) | Second AI reviewer (Kazakh) | Strings changed (see `05_ai_review.md`) | `ai/raw/kk_response.md` |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS:** every external link is `https://`; no `http://` asset anywhere (T-15, T-17). The site makes no request outside its own host (T-19). On the hosted site (2026-12-05) the first check showed that `http://` was **not** redirected; a `mod_rewrite` rule that checks both `%{HTTPS}` and `X-Forwarded-Proto` was added to `.htaccess`, and after re-upload `http://` answers **301** to `https://` with no loop (`06_deployment.md`).
- **Input validation:** the site has no input fields, forms or server code, so there is no user input to validate. The only input is the `?lang=` value, accepted only if it is exactly `kk`, `ru` or `en` (regex in `app.js`). Text is written with `textContent`, never `innerHTML` (T-17).
- **Secrets:** none in the repository. Scan of the working tree and of all commits for passwords, tokens, keys and email addresses: `evidence/secret_scan.txt` (no findings). `.htaccess` contains no credentials. The owner must never commit InfinityFree or GitHub passwords.
- **Authentication:** none (`has_auth: false`). Nothing private is stored on the site.
- **Graceful failure:** `<noscript>` message, English fallback text, missing dictionary keys fall back to English or hide an optional item, blocked `localStorage` is caught (T-08), friendly 404 page (T-16), CSP blocks injected scripts.
- **Backup of source files:** full history in Git (local repository), public copy on GitHub, tag `v1.0` for the submitted release, and the deployable folder `src/` is a plain copy of the files uploaded to InfinityFree. Owner: keep one extra copy outside GitHub (for example a local archive).
