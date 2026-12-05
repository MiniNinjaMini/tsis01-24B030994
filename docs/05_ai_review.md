# AI workflow and agentic review

## Context given to the agent
Context engineering instead of a vague "review my code": the reviewer received (full prompt in `ai/raw/review_prompt.txt`): the project purpose and course; a repository map; the grader's hard rules (test ids, `data-section` names, meta tags, alt text, 375 px, HTTPS only, no private data); the constraints (no framework, no dependencies, no external requests); four lenses (requirements, security, accessibility, maintainability); the required finding format (ID, lens, severity, file and line, quoted code, why, how to verify); an instruction not to invent problems; and **read-only** mode on a copy of the repository without `.git`. A second reviewer received only the `kk` dictionary and a list of Kazakh language checks (`ai/raw/kk_prompt.txt`). Raw, unedited answers: `ai/raw/review_response.md`, `ai/raw/kk_response.md`. Neither reviewer opened a browser; I (Claude Code, acting for the owner) re-checked each important claim myself before deciding. The owner must still read and understand every decision.

## Review findings
Findings F-xx come from the code reviewer, items "kk-n" from the Kazakh reviewer. Before/after proof: `docs/evidence/review_verification_before_fix.txt` (3 new tests FAIL on the unfixed code) and the final run (23/23 PASS).

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | F-02: 404 page links lack `?lang=`, language lost with blocked storage | accepted | Reproduced: new test T-20 FAILED on the old code | commit 9497b7f, `src/assets/app.js`, T-20 |
| R-02 | F-03: language click does not update the address bar; reload reverts | accepted | Reproduced: T-21 FAILED (url kept lang=ru, reload gave ru after choosing kk) | 9497b7f, `app.js` (replaceState), T-21 |
| R-03 | F-07: accessible name must contain visible label "KK"; `lang` attribute on buttons conflicts with translated label | accepted | Reproduced: T-22 FAILED; WCAG 2.5.3 | 9497b7f, 4 HTML files + `i18n.js` (`lang.*`), T-22 |
| R-04 | F-13: 404 test must not accept HTTP 200 | accepted | Real weakness in my own test (soft 404 would pass) | `tests/site.test.cjs`, T-16 |
| R-05 | F-14: add `scroll-padding-top` for the sticky header | accepted | Cheap, avoids focus hidden under the header; not covered by a test | `src/assets/style.css` |
| R-06 | F-11: missing key would show the text "undefined" in alt/title | accepted | Latent bug confirmed by reading `app.js`; `t()` now returns an empty string and attributes are only set when text exists | `src/assets/app.js` |
| R-07 | F-04: `/404.html` works only at the host root; document it | accepted | True; documented in `06_deployment.md` and to be verified after upload | `docs/06_deployment.md` |
| R-08 | F-06: README, AGENTS.md, docs and submission.json are empty templates | accepted | True at review time; they are the deliverables and are now written | README.md, AGENTS.md, docs/ |
| R-09 | F-10: remove the duplicate English text (HTML and `i18n.en`) | corrected | The duplicate is a deliberate no-JS fallback (decision D1), so I kept it and added a test that fails when the two copies differ | T-23, `docs/03_design.md` D1 |
| R-10 | kk-1..3: surname endings "-пін / -тің" should be "-пын / -тың" | corrected | The reviewer was itself unsure (-пын vs -мын/-бын, -тың vs -дың after "в"). I avoided the doubtful suffix by rewording (`Сәлем! Мен — Санжар Байдавлетов.`, titles without genitive) instead of guessing | `src/assets/i18n.js` keys hero.title, meta.* |
| R-11 | kk-5: nf.text "Ашқан бетіңіз жоқ" mistranslates the meaning | corrected | Agreed, but I used the reviewer's alternative "Сіз ашқан бет табылмады." rather than its first proposal | `i18n.js` nf.text |
| R-12 | kk-4, 6, 7, 8, 12: рәсімделген; gamification wording; "бағдарламалауға арналған"; "Іс-әрекеттер" for activities; "нақты браузер" | accepted | Plausible and low risk; **native speaker must still confirm** | `i18n.js` |
| R-13 | F-01: student ID in the repository name is a private identifier | rejected | The submission guide requires the repository name `tsis01-<StudentID>`, and the lecture suggests an ID-based subdomain, so the course itself publishes it. The ID is not written on any page | Submission Guide p.1; `02_content_privacy.md` |
| R-14 | F-09: static HTML is English only, so crawlers/no-JS see English | rejected | Known trade-off of decision D1 (one markup copy for three languages); the grader runs a real browser; `<noscript>` explains it | `03_design.md` D1 |
| R-15 | F-05: add http->https redirect and HSTS in `.htaccess` | rejected | A blind redirect rule can cause a loop behind the host's proxy and I cannot test InfinityFree from here; I will verify HTTP/HTTPS with `curl` after upload and add the rule only if it is needed and safe | `04_testing.md`, `06_deployment.md` Follow-up 2026-12-05: after deployment the live check showed http:// was not redirected, so a redirect that checks both `%{HTTPS}` and `X-Forwarded-Proto` was added and verified on the host (301, no loop); HSTS is still not added (`06_deployment.md`) |
| R-16 | F-08, F-12: separate "Close" label, live region, optional-item fragility | rejected | Minor and speculative; `aria-expanded` conveys the menu state, optional items are controlled by one file and `check-content.cjs` | n/a |
| R-17 | kk-9..11, 13: style preferences (issue/pull request plurals, "кодты шолу", "ізін қадағалау", "осы сайт") | rejected | Style only, not errors; I kept the established technical terms | n/a |

Counts: 11 accepted, 3 corrected, 5 rejected (R-12 groups five small items).
