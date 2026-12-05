# TSIS #01 personal website

## Student
Baidavletov Sanzhar, ID 24B030994, practice group Tue, 13 - 16. Course: AI-Driven Software Engineering (CSCI2208), Kazakh-British Technical University (KBTU), Almaty.

## Links
- Website (HTTPS): https://minininja.infinityfree.me
- Repository: https://github.com/MiniNinjaMini/tsis01-24B030994 (renamed on 2026-12-05 from `MiniNinjaMini/Software-Engineering` to match the Submission Guide; the old address redirects)
- Release tag: `v1.0`
- Vibe-coding tool: Claude Code (Anthropic), model claude-sonnet-5-5
- Note: on 2026-12-05 the commit author of the first ten commits was corrected from a wrong GitHub identity (`baiz170`, not the owner) to the owner's account; file contents did not change, commit hashes did (references in `docs/` and `ai/` were updated).

## Scope
A small personal website in **Kazakh, Russian and English** with three pages (Home, Learning, Contact) and a 404 page. It presents education, current subjects, activities, projects, plans, a contact method and a privacy statement. It has no login, no forms, no cookies and no analytics. Out of scope: user accounts, a CMS, a database, a contact form.

The site was produced with an AI coding assistant and documented as a traceable process: requirements (`docs/requirements.csv`) -> design (`docs/03_design.md`, `docs/diagrams/`) -> code (`src/`) -> tests (`tests/`, `docs/tests.csv`) -> agentic review (`docs/05_ai_review.md`) -> deployment (`docs/06_deployment.md`).

## How to run
```bash
# open the site locally (no build step, no dependencies)
node tools/serve.cjs 8099        # then visit http://127.0.0.1:8099/

# browser tests (needs Playwright with Chromium)
npm install
npx playwright install chromium
node tools/serve.cjs 8099 &
npm test                         # writes tests/results-T.json and docs/evidence/*.png
node tools/results-to-csv.cjs    # regenerates docs/tests.csv

# tests against the deployed site (prefix D)
npm run test:deployed -- https://YOUR-SUBDOMAIN.freedev.app

# list optional personal items that are still empty
npm run check:content
```
To publish: upload the **contents** of `src/` (including `.htaccess`) into `htdocs/` on InfinityFree (File Manager or FTP). See `docs/06_deployment.md`.

## Repository map
| Path | What it is |
| --- | --- |
| `src/` | The website exactly as uploaded to `htdocs/` |
| `src/assets/i18n.js` | All text in kk / ru / en (content, separate from markup) |
| `src/assets/app.js` | Language switching, menu, link language carry-over |
| `src/assets/style.css` | Styles (light and dark, responsive) |
| `tests/` | Playwright browser tests and their JSON results |
| `tools/` | Local server, CSV generator, content check, submission builders |
| `docs/` | Requirements, design, testing, AI review, deployment, reflection, checkpoints, CSV files, diagrams, evidence |
| `ai/` | Recorded AI exchanges (`exchange-NN.md`) and raw reviewer output in `ai/raw/` |
| `submission/` | The five files handed in with the form |

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
