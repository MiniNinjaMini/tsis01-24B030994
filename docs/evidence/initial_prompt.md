# Initial prompt and first usable output

## Exact initial prompt (2026-12-02)
Tool: Claude Code (Anthropic), model `claude-sonnet-5-5`. Session: https://claude.ai/code/session_017hjS9HUV86fWX5oTxQVJbm

> дай инструкции что мне нужно сделать и выполни все что от меня не зависит

Attached to the prompt: `tsis01-template.zip`, `Lesson_14_-_Software_Engineering_-_TSIS_01.pdf`, `TSIS_01_Submission_Guide.pdf` and a Teams screenshot of the assignment. The requirements and design documents (`docs/01_requirements.md`, `docs/03_design.md`, diagrams) were written in the same session before the site code; see `ai/exchange-01.md` and `ai/exchange-02.md`.

## First usable output
Commit `c18987c` (2026-12-02 23:27 +05:00), "feat: trilingual static site (home, learning, contact, 404) with i18n and mobile menu". The site files exactly as generated in that commit are saved unchanged in `docs/evidence/first_output/` (`git show c18987c:src/<file>`).

What was wrong with the first output and changed later (details in `docs/05_ai_review.md`, `docs/04_testing.md` and the commit history):
- links pointed to a GitHub account `baiz170` that is not the owner's (fixed 2026-12-05);
- the 404 page lost the language without `?lang=`, the address bar did not follow the language choice, language buttons had accessible-name problems (agentic review, commit `9497b7f`);
- the content had placeholders for major, school, hobbies and achievements, and a guessed course name "Foundations of Electrical Engineering II" (filled and corrected from the owner's answers and his official curriculum on 2026-12-05);
- the warm light design was replaced by the owner's dark design in three passes on 2026-12-05 (`docs/03_design.md`, D6).
