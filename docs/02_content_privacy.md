# Content, privacy and ethics

## Content inventory (kk, ru, en)
Every text is in `src/assets/i18n.js` (80 keys, identical in kk, ru, en; test T-10).

| Section (`data-section`) | Page | Content | kk | ru | en | Source of the facts |
| --- | --- | --- | --- | --- | --- | --- |
| intro | Home | Greeting, KBTU, course project statement, two buttons, monogram picture | yes | yes | yes | Owner, course brief |
| education | Home | KBTU, Almaty. Optional: major, high school | KBTU only | KBTU only | KBTU only | Owner. Major and school: **not provided yet, hidden** |
| plans | Home | Two goals (software engineering skills; responsible AI use) | yes | yes | yes | Draft by the AI from the course context; **owner must confirm** |
| subjects | Learning | Six current-semester subjects with one-line descriptions | yes | yes | yes | Subjects named by the owner in the course workspace; descriptions are generic |
| activities | Learning | Team workflow practice; Philosophy short film. Optional: hobbies, achievements | 2 items | 2 items | 2 items | Owner's coursework; hobbies and achievements **not provided yet, hidden** |
| projects | Learning | Smart Campus Room Availability Checker; Event Registration Service; this site | yes | yes | yes | Owner's course work; first link is a public repository |
| contact | Contact | GitHub profile link; no phone, address, email | yes | yes | yes | Owner's public GitHub username |
| privacy | Contact | What the site stores and publishes | yes | yes | yes | This document |
| (all) | all | Navigation labels, buttons, skip link, `alt` text, `aria-label`, page titles, meta descriptions, 404 text | yes | yes | yes | Authored with AI |

External items: **none**. No photograph, certificate, icon, font file, CDN script or embedded service. The only picture is `monogram.svg`, own drawing (see `LICENSES.md`).

## Public / private / omitted
| Detail | Class | Why |
| --- | --- | --- |
| Name (Sanzhar Baidavletov) | public | Needed on a personal site; owner's choice |
| University (KBTU), city | public | Course brief asks for it |
| Current subject names | public | Not sensitive; descriptions are generic and contain no grades |
| Course projects, public repository link | public | Already public; links only when safe |
| GitHub username | public | The contact method |
| Major, high school | public if the owner chooses to add them | Course asks for them; not added without the owner's input |
| Student ID, group | omitted from the site | Private identifier; used only in the submission form (the course-mandated repository name contains the ID) |
| Phone, home address, email | omitted | Course rule and privacy |
| Grades, transcripts, certificates, documents | omitted | Course rule |
| Photos of the owner or other people | omitted | Course rule; no permission scenario needed |
| Test logins, tokens, hosting credentials | omitted | Public repository |

## Permissions
No information or photograph about another person is published. The Philosophy film and the team practice are described as team activities without naming teammates. If a teammate's name is ever added, written permission is needed first.

## Risk assessment: oversharing, copyright, false claims, bias, account security
| Risk | Assessment | Control |
| --- | --- | --- |
| Oversharing | Medium before review: a hobby or school detail may be added casually | Classification above; test T-11 scans all pages in all languages for phone, email and address patterns; privacy text says what is excluded |
| Copyright | Low: no third-party images, fonts or code | `LICENSES.md` lists every item; own SVG; system fonts |
| False claims | High for AI-written profile text | Only facts supplied by the owner or recorded in his coursework; generic descriptions; achievements left hidden until the owner supplies real ones; owner must check every sentence (he is responsible for it) |
| Bias in generated text | Medium: the AI could stereotype or favour English | Neutral, factual sentences; the same structure in all three languages; Kazakh reviewed by a second reviewer (`ai/exchange-07.md`); human native check still pending |
| Account security | Medium: GitHub and InfinityFree accounts hold the source and the site | Strong unique passwords and 2FA on GitHub (owner's task), no credentials in the repository (secret scan: `docs/evidence/secret_scan.txt`), no login on the site itself (`has_auth: false`) |

## Contact method
A button to the public GitHub profile (`https://github.com/baiz170`). The page states that phone, home address and email are not published. This avoids spam and exposes no personal data beyond a username the owner already uses publicly.
