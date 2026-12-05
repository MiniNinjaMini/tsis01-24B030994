# Content, privacy and ethics

## Content inventory (kk, ru, en)
Every text is in `src/assets/i18n.js` (135 keys, identical in kk, ru, en; test T-10).

| Section (`data-section`) | Page | Content | kk | ru | en | Source of the facts |
| --- | --- | --- | --- | --- | --- | --- |
| intro | Home | Greeting, short lead (olympiads to software engineering, 3rd year, course project), two buttons, monogram with decorative maths symbols, four figures (3rd year; 9 = 3 participations in each of 3 international olympiads; 2nd year of tutoring; 3 site languages), decorative ticker of interests | yes | yes | yes | Owner, course brief |
| olympiads (no `data-section`, extra block) | Home | Eight school-year awards: Silk Road 2022 bronze, 2023 silver; Republican Olympiad in Mathematics 2022 silver, 2023 silver, 2024 bronze; APMO 2024 bronze; IZhO 2023 bronze, 2024 silver | yes | yes | yes | Diplomas: read by the AI from scans supplied by the owner on 2026-12-05 (degree, event, year, grade only; scans **not** in the repository or on the site; numbers, signatures and supervisor names omitted). IZhO: official public results on matol.kz pasted by the owner on 2026-12-05 (2023: bronze, 12 points; 2024: silver, 21 points) |
| education | Home | KBTU, Almaty; major and year (Computer Technology and Software, 6B06102, 3rd year, School of Information Technology and Engineering); secondary school (TAMOS Education, private) | yes | yes | yes | Owner, in chat on 2026-12-05 |
| plans | Home | Three goals (software engineering skills; responsible AI use; game development and cybersecurity, with "no practical experience yet") | yes | yes | yes | Goals 1-2: drafted by the AI from the course context and kept by the owner after reading the site on 2026-12-05; goal 3: owner on 2026-12-05 |
| subjects | Learning | Six 5th-semester courses (names only) and 17 completed 1st/2nd-year courses grouped by year (24 completed courses in total; electives not listed) | yes | yes | yes | Official curriculum of programme 6B06102 (2024 intake) in kk/ru/en, supplied by the owner on 2026-12-05; course names taken from it. "Foundations of Electrical Engineering II" corrected to "1" as in the curriculum |
| activities | Learning | Team workflow practice; Philosophy short film; school olympiad achievements (national team; three participations in each of APMO, Silk Road, IZhO with bronze and silver medals); jury and organiser (AMB, NSB, IZhO); olympiad maths tutor (NIS network, private lessons); hobbies | 6 items | 6 items | 6 items | Owner's coursework; everything else stated by the owner in chat on 2026-12-05 (not independently verified) |
| projects | Learning | This website (featured); Fake, a team clothing-store project (Angular, Django REST, JWT) with a link to the team's public repository; Smart Campus Room Availability Checker; Event Registration Service | yes | yes | yes | Owner's course work; Fake supplied by the owner on 2026-12-05 and checked against the public repository (README, contributors: 16 of 28 commits by the owner's account). Teammates are not named on the site (no permission asked) |
| contact | Contact | GitHub profile link and public email; no phone, address | yes | yes | yes | Owner's public GitHub username and email chosen by the owner on 2026-12-05 |
| privacy | Contact | What the site stores and publishes | yes | yes | yes | This document |
| (all) | all | Navigation labels, buttons, skip link, `alt` text, `aria-label`, page titles, meta descriptions, 404 text | yes | yes | yes | Authored with AI |

External items: no certificate, icon, font file, CDN script or embedded service. Pictures: `portrait.webp` (the owner) and `monogram.svg` as favicon (see `LICENSES.md`). Two lesson photos (students blurred) were published briefly on 2026-12-05 and then removed at the owner's request. Diploma scans and a quiz-event photo supplied by the owner were **not** published (the quiz photo belongs to the event photographer and shows bystanders, one of them a child).

## Public / private / omitted
| Detail | Class | Why |
| --- | --- | --- |
| Name (Sanzhar Baidavletov) | public | Needed on a personal site; owner's choice |
| University (KBTU), city | public | Course brief asks for it |
| Current subject names | public | Not sensitive; descriptions are generic and contain no grades |
| Course projects, public repository link | public | Already public; links only when safe |
| Links to AMB (Instagram post of maths.battles) and NSB (Haileybury Almaty news page) | public | Public event pages supplied by the owner on 2026-12-05; plain links, nothing embedded, no tracking on this site |
| GitHub username | public | The contact method |
| Major, year, secondary school, hobbies, olympiad achievements, jury roles, tutoring work, interests | public | Course asks for them; supplied by the owner on 2026-12-05. No students, places of lessons or prices are named |
| Email (taco.2006@mail.ru) | public | The owner chose to publish it as a second contact method on 2026-12-05 (risk: spam) |
| Student ID, group | omitted from the site | Private identifier; used only in the submission form. The owner asked not to show the group (it belongs to a single course) |
| Phone, home address | omitted | Course rule and privacy |
| Grades, transcripts, certificates, documents | omitted | Course rule |
| Photo of the owner (portrait) | public | Owner's choice on 2026-12-05; the owner states the photographer agreed |
| Lesson photos (students, many of them minors) | omitted | Removed from the site at the owner's request on 2026-12-05; earlier versions showed them with every student blurred |
| Test logins, tokens, hosting credentials | omitted | Public repository |

## Permissions
No information or photograph about another person is published. The Philosophy film and the team practice are described as team activities without naming teammates. If a teammate's name is ever added, written permission is needed first.

## Risk assessment: oversharing, copyright, false claims, bias, account security
| Risk | Assessment | Control |
| --- | --- | --- |
| Oversharing | Medium before review: a hobby or school detail may be added casually | Classification above; test T-11 scans all pages in all languages for phone and address patterns and for any email other than the owner's public one (allowed only on the contact page); privacy text says what is excluded |
| Copyright | Low: no third-party images, fonts or code | `LICENSES.md` lists every item; own SVG; system fonts |
| False claims | High for AI-written profile text | Only facts supplied by the owner or recorded in his coursework; generic descriptions; achievements filled only from the owner's answers, his diplomas and official results; the owner checked every sentence (he is responsible for it) |
| Bias in generated text | Medium: the AI could stereotype or favour English | Neutral, factual sentences; the same structure in all three languages; Kazakh reviewed by a second reviewer (`ai/exchange-07.md`); no human native check (owner's decision, accepted risk RK-03) |
| Account security | Medium: GitHub and InfinityFree accounts hold the source and the site | Strong unique passwords and 2FA on GitHub (owner's task), no credentials in the repository (secret scan: `docs/evidence/secret_scan.txt`), no login on the site itself (`has_auth: false`) |

## Contact method
A button to the public GitHub profile (`https://github.com/MiniNinjaMini`) and a `mailto:` button with the owner's public email (`taco.2006@mail.ru`), added at the owner's request on 2026-12-05. The page states that phone number and home address are not published. Publishing the email may attract spam; the owner accepted this.
