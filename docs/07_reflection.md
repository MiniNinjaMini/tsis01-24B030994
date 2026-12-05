# Reflection (400-600 words)

## From first prompt to launch
My first prompt to Claude Code was short: give me instructions and do everything that does not depend on me. In the first session (2 December) the agent wrote the requirements and design documents, then a first version of the site in plain HTML, CSS and one JavaScript file with a Kazakh, Russian and English dictionary, and a browser test suite. That version was honest but empty: my major, school, hobbies and achievements were hidden placeholders, the links pointed to a GitHub account that is not mine, and one course name was guessed wrongly.

In the second session (5 December) I gave the real facts. I added my programme (Computer Technology and Software, 3rd year), my school, the subjects from my official curriculum, my olympiad results, my work as an olympiad tutor and my public contacts. The olympiad block is based on my diplomas and the official IZhO results; I did not publish the diplomas themselves. I also changed the look three times. The first warm design felt like a template, so I asked for a dark developer style, then for less text and more visual anchors, and finally I compared the amount and format of content with a classmate's site and moved to a slogan, medal cards and one featured project. I uploaded the site to InfinityFree myself on 5 December 2026: https://minininja.infinityfree.me

## What I verified
- The automated browser suite (23 checks: language switching, 375 px layout, links, contrast, privacy rules, console errors, 404 page) passes locally and on the live HTTPS site.
- The tests can fail: in the first session six deliberate breakages were tried and the one that was missed led to a better test.
- Three findings of the AI code reviewer were reproduced with failing tests before they were fixed.
- On the live site the custom 404 page works, our security headers are sent and the host injects nothing. The first live check found that `http://` was not redirected to HTTPS; I added a redirect and checked that it returns 301 without a loop. A failing test turned out to be caused by the host's anti-bot page, not by the site, and I recorded that instead of hiding it.
- A classmate tested the live site on an iPhone 15 Pro Max in Safari without hints and completed every task.
- I checked every published fact myself. Photos from my lessons were first shown with the students blurred, and in the end I removed them, because I have no consent from the students.

## Remaining limitations
The Kazakh text was written and reviewed by AI only; I decided not to wait for a native speaker. Without JavaScript the pages show English. Teacher checkpoints did not take place. The free host shows an anti-bot page to non-browser clients and caches files for 30 days.

## Next improvement
I would add screenshots to the Fake store project, the team web application I worked on most, because the site still shows my olympiad background better than finished software. I am interested in game development and cybersecurity but have no experience yet, so that is where my next projects should come from.

## What I learned about working with AI
The agent is fast at structure, code and documents, but it cannot know facts about me, and its first guesses were wrong in small ways that would look like false claims. Running tests, looking at the live site and checking every sentence was what turned generated output into something I can defend.
