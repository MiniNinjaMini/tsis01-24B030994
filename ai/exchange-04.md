---
id: 4
date: 2026-12-02
tool: Claude Code (Anthropic)
model: claude-sonnet-5-5
stage: debugging
---
## Prompt summary
Failures that appeared while running the suite and how the agent fixed them.

## Exact prompt
(Agent-internal step.)

## Complete response
Real problems met, each fixed and re-run: (1) the M1 regex `\balt` also matched `data-i18n-alt`, fixed with a lookbehind; (2) the contrast test T-13 returned a false FAIL (ratio 1.00) while a CSS transition ran, fixed with `reducedMotion: reduce`; (3) the T-16 selector for the 404 page was wrong; (4) screenshot of the open mobile menu had a wrong file name; (5) a Python string-replace assertion failed while editing and the Edit tool was used instead. The complete console logs of these runs are not stored; the final result is `tests/results-T.json` (23 tests).

## Output used
All fixes above.

## Problems found
These were defects of the test code, not of the site (except where noted in `docs/04_testing.md`, DF-05/DF-06).

## Changes made
See `docs/04_testing.md` table DF-05, DF-06.

## Verification sources
Final run: 23/23 PASS on 2026-12-02.

Note: these are working sessions of Claude Code, an agent that writes files and runs commands itself. The full chat transcript is not stored in the repository; where the complete text is not reproduced below, the section says so and points to the real artefact (commit, log or raw file).
