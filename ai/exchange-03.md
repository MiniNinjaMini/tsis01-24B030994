---
id: 3
date: 2026-12-02
tool: Claude Code (Anthropic)
model: claude-sonnet-5-5
stage: testing
---
## Prompt summary
The agent wrote a browser test suite and ran it, then deliberately broke the site to check whether the tests can fail.

## Exact prompt
(Agent-internal step.)

## Complete response
Test files: `tests/site.test.cjs`; raw results `tests/results-T.json`; table `docs/tests.csv`. First suite run: 19 tests. Mutation checks (real output summarised in `docs/evidence/mutation_checks.txt`):
```
Mutation checks (2026-12-02): the site was deliberately broken in a throw-away copy and the suite was run to see whether it notices.
Copy served on port 8098; suite = tests/site.test.cjs (19 tests at that time).

M1 remove alt attribute from the monogram image in index.html
   first run : 19/19 passed  -> NOT detected (test only read the DOM after JavaScript had set alt)
   fix       : test AC-09 now also parses the raw HTML for <img> without alt
   second run: T-12 FAIL, 18/19  -> detected
M2 add ".hero-grid{min-width:600px}" to style.css
   T-04 FAIL (overflow +225px on index.html kk/ru/en), T-05 FAIL (+280px at 320px)  -> 17/19, detected
M3 add <link rel=stylesheet href="http://example.com/x.css"> to contact.html
   T-15 FAIL (insecure http URL), T-18 FAIL (CSP blocked + failed request)  -> 17/19, detected
M4 stop persisting the language (no localStorage write, no ?lang= on links)
   T-07 FAIL, T-08 FAIL (language falls back to en after navigation)  -> 17/19, detected
M5 add a phone number "+7 701 123 4567" to contact.html
   T-11 FAIL (phone-like pattern in kk/ru/en contact pages)  -> 18/19, detected
M6 replace the Kazakh "skip" string with its English text
   T-10 FAIL ("kk same as en: skip")  -> 18/19, detected
```

## Output used
The test suite and the finding that mutation M1 was not detected at first.

## Problems found
M1 (missing alt) went undetected because the test read alt only after JavaScript set it.

## Changes made
AC-09 test now also parses raw HTML.

## Verification sources
`docs/evidence/mutation_checks.txt`, `tests/results-T.json`.

Note: these are working sessions of Claude Code, an agent that writes files and runs commands itself. The full chat transcript is not stored in the repository; where the complete text is not reproduced below, the section says so and points to the real artefact (commit, log or raw file).
