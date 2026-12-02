---
id: 1
date: 2026-12-02
tool: Claude Code (Anthropic)
model: claude-sonnet-5-5
stage: planning
---
## Prompt summary
The owner attached the course template, the lecture PDF and the submission guide and asked the agent to give instructions for what only he can do and to do everything else.

## Exact prompt
> дай инструкции что мне нужно сделать и выполни все что от меня не зависит

(attached: tsis01-template.zip, Lesson_14_-_Software_Engineering_-_TSIS_01.pdf, TSIS_01_Submission_Guide.pdf, Teams screenshot of the assignment)

## Complete response
The agent read the PDFs and the template, created a task list (site, tests, documentation, submission files) and sent a short progress message in Russian. The agent's own plan: static HTML/CSS/JS without a framework; one markup copy translated by JavaScript from `window.I18N`; pages home / learning / contact / 404; tests in Playwright; documents written from real results only; anything that needs the owner's accounts or facts marked as not done. The complete text of the planning turn is not stored; the plan is visible in `docs/03_design.md` (decisions D1..) and `docs/01_requirements.md`.

## Output used
The overall plan, the stack choice and the list of owner-only tasks (GitHub, hosting, real facts, manual testing, teacher checkpoints, MS Forms).

## Problems found
The assignment says a vibe-coded site; the agent had no GitHub or hosting access, so deployment could not be part of the plan for the agent.

## Changes made
None to code yet. The scope was fixed in `docs/01_requirements.md`.

## Verification sources
Submission Guide and lecture PDF (requirements, folder structure, markers). Not verified by anyone else.

Note: these are working sessions of Claude Code, an agent that writes files and runs commands itself. The full chat transcript is not stored in the repository; where the complete text is not reproduced below, the section says so and points to the real artefact (commit, log or raw file).
