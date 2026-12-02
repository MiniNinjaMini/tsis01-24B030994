# Reflection (400-600 words)

> DRAFT written by the AI assistant from the real project record. The owner must read it, change it into his own words, and add the launch paragraph after deployment. Anything the owner did not do must be deleted.

## From first prompt to launch
I started from the course template and the submission guide and asked Claude Code to build a personal website that works in Kazakh, Russian and English. I wrote down requirements first (`01_requirements.md`), then chose the simplest stack that could meet them: plain HTML, CSS and one small JavaScript file, because the site has no forms and no private data, so a framework would only add risk. The agent generated the site in one pass, I ran it locally and then tried to break it. A browser test suite (23 tests) checks the language switch, the 375 px layout, links, contrast, privacy rules and the console. I also asked a second AI agent, in read-only mode, to review the code and a third pass to review the Kazakh text. The launch to InfinityFree is **not done yet**: [owner: add what happened here, with the date and the real URL].

## What I verified
- All 23 automated tests pass in Chromium on a local server.
- I checked that the tests can fail: six deliberate breakages were tried and five were caught immediately. The sixth (a missing image description) was missed, so I improved the test until it was caught.
- Three claims from the code reviewer were true and each was reproduced with a failing test before I fixed it: the 404 page lost the language, choosing a language did not update the address, and the language buttons had a name that did not match their visible label.
- Some advice I rejected on purpose, for example adding a blind http-to-https redirect that I could not test on the host.
- A scan of all files and commits found no passwords, tokens or personal contact data.
- [owner: add manual testing with another person, if it happened.]

## Remaining limitations
The text of the pages is English in the raw HTML and is translated by JavaScript, so a visitor without JavaScript sees English and a message. The Kazakh text was written and reviewed by AI only; a native speaker has not confirmed it. Tests ran in one browser engine. Personal details such as major, school and hobbies are hidden until I supply real information, because the AI must not invent them. Contact is only through my public GitHub profile. Hosting behaviour (headers, redirects, the custom 404 page) is unverified until the site is online. Teacher checkpoints are recorded only if they actually took place.

## Next improvement
First, publish and run the same test suite against the real address. Second, have a Kazakh speaker correct the text. Third, add a short, real description of one project I have actually built, with a screenshot, since the page currently describes my learning rather than finished work. Finally, I would test in Firefox and Safari and on a real phone.

## What I learned about working with AI
The most useful habit was not trusting a fluent answer: both the generated code and the reviewer's report contained confident statements, and only running a test showed which were true. The agent was fast at producing structure and documents, but it cannot give me facts about myself, take a hosting account, or attend a meeting, so those parts are mine.
