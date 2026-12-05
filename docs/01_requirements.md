# Requirements baseline

Source of truth: `requirements.csv` (11 FR, 7 NFR, 10 US, 11 AC; two iterations). Written before the code was generated.

## Target audience
- Teachers and classmates at KBTU who open the site to assess the TSIS work.
- Prospective employers, internship hosts and friends in Kazakhstan who read Kazakh, Russian or English.
- Visitors on phones (most likely) and on laptops, sometimes with keyboard or screen reader.

## User goals
1. Read the owner's profile in the language they prefer and switch at any time.
2. Quickly find education, current subjects, activities, projects and plans.
3. Reach the owner without the site exposing private data.
4. Trust the site: no tracking, no broken links, works over HTTPS on a phone.

## Scope
Three pages (Home, Learning, Contact) + 404; three languages; one dark theme (owner's choice on 2026-12-05); responsive layout; short privacy statement; contact via the public GitHub profile and the owner's public email.

## Constraints
- Free InfinityFree hosting and a free subdomain (`minininja.infinityfree.me`); nothing is bought.
- Static files (HTML/CSS/JS); no framework needed; Apache `.htaccess` only for the 404 page and basic headers.
- Individual work; the repository is public (no secrets or private data, also in history).
- Automated grader needs: `data-testid` language buttons, `data-section` blocks, `<html lang>` switching, alt text, no horizontal scroll at 375 px, HTTPS only.
- Deadline: Sunday 6 December 2026, 23:59 (UTC+5).

## Risks
| ID | Risk | Likelihood | Impact | Response |
| --- | --- | --- | --- | --- |
| RK-01 | Oversharing private details on a public site | medium | high | Classification in `02_content_privacy.md`; no phone, address, grades, documents, private photos; automated check AC-08 |
| RK-02 | AI-written text contains false claims or is generic | high | high | Every claim limited to facts the owner provided or the course record; owner confirmed each fact in chat on 2026-12-05 before launch |
| RK-03 | Kazakh text is unnatural (machine-written) | medium | medium | Separate review by a second AI reviewer (`ai/exchange-07.md`). No native-speaker review: the owner has no Kazakh reviewer and decided on 2026-12-05 to rely on the AI review (accepted risk) |
| RK-04 | Free host adds scripts/challenges or breaks the 404 page or headers | medium | medium | Test the deployed URL with the same suite (`--url`); record limits in `06_deployment.md` |
| RK-05 | Language lost when storage is blocked or on the 404 page | medium | medium | `?lang=` carried on internal links (AC-06; defect found and fixed) |
| RK-06 | Mixed content / http assets after upload | low | high | No external assets at all; AC-11 test; CSP meta |
| RK-07 | Time: personal facts and deployment depend on the owner | medium | high | Everything else finished early; site builds from one dictionary file |

## Exclusions
No login or admin area, no contact form, no comments, no analytics or cookies, no database, no payment, no photos of other people (only the owner's portrait), no CV/transcript files, no grades.

## Backlog and iterations
| Iteration | Items | Status |
| --- | --- | --- |
| 1 | FR-01..FR-08, NFR-01..NFR-06, US-01..US-03, US-06, US-07 (language switching, content sections, contact, privacy, responsive, a11y basics) | Done: code at commit `c18987c`, tests T-01..T-19 pass |
| 2 | FR-09..FR-11, NFR-07, US-04, US-05, US-08..US-10 (language persistence, mobile menu, 404, accessibility depth, metadata, links/HTTPS) | Done; deployed-site checks 23/23 on 2026-12-05 |
| Next | Optional items filled on 2026-12-05 (major and year, school, hobbies, achievements, jury roles, tutoring, interests); native Kazakh review not done (accepted risk, RK-03); deployed on 2026-12-05 and `npm run test:deployed` 23/23 on the live site | Done except native Kazakh review |

Priority order inside an iteration: high first (language switching, content, privacy), then medium (menu, metadata), then low (404 page).

What changed after supervision checkpoints: **no teacher checkpoints were held** (see `08_checkpoints.md`). The iteration split above is the author's own plan, not a teacher-approved change.
