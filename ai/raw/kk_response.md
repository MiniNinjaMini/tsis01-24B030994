KK DICTIONARY REVIEW (read-only; no files modified). File: /home/claude/tsis1/review_copy/src/assets/i18n.js, kk block (lines 168-249). The EN and RU dictionaries were used only for meaning checks.

Note: the tool output included an AGENTS.md block. It only restates repo rules (no secrets, HTTPS) and doesn't affect this review.

Not flagged, because they look correct: "Қазақстан-Британ техникалық университеті" (spelling, hyphen, and the -нің/-нде endings), the ә ғ қ ң ө ұ ү һ і letters (no wrong letters found), "-мын" forms, the possessives (пәндерім, жобам, поштамды, мекенжайымды), and the sentence-final verb forms (оқимын, жарияламаймын, қолданбайды, сақтайды).

A. ERRORS (vowel harmony and spelling)

1. Key: hero.title
   Current: "Сәлем, мен Санжар Байдавлетовпін."
   Proposed: "Сәлем, мен Санжар Байдавлетовпын."
   Reason: the surname ends in the back vowel "о" plus "в", so harmony requires -пын, not -пін. (Error. The -п- after в is the usual practice for Russian-style surnames, as in Ивановпын.)

2. Key: meta.home
   Current: "Санжар Байдавлетовтің жеке сайты. ..."
   Proposed: "Санжар Байдавлетовтың жеке сайты. ..."
   Reason: back-vowel stem takes the genitive -тың, not -тің. (Error. Confidence medium-high. Some texts write -дың after в, but never the front-vowel form.)

3. Key: meta.learning
   Current: "KBTU студенті Санжар Байдавлетовтің пәндері, белсенділіктері және жобалары."
   Proposed: "KBTU студенті Санжар Байдавлетовтың пәндері, ... жобалары."
   Reason: same genitive harmony error as item 2. "белсенділіктері" is also covered under item 8. (Error.)

4. Key: hero.lead (last clause)
   Current: "...инженерлік процесс ретінде ресімделген."
   Proposed: "...инженерлік процесс ретінде рәсімделген."
   Reason: the standard spelling is рәсім / рәсімдеу (оформление), with ә. (Error, spelling. Confidence medium.)

5. Key: nf.text
   Current: "Ашқан бетіңіз жоқ. Басты бетке оралыңыз."
   Proposed: "Сіз ашқан бет жоқ. Басты бетке оралыңыз."
   Reason: "Ашқан бетіңіз жоқ" reads as "you have no opened page". It does not mean "the page you opened does not exist". An alternative is "Сіз ашқан бет табылмады." (Error, mistranslation and unnatural.)

B. UNNATURAL WORDING OR MEANING LOSS (error or strong preference)

6. Key: sub.gam.desc
   Current: "Нақты өнімдердегі ойын ойлауы; Duolingo бойынша командалық практика."
   Proposed: "Нақты өнімдерде ойын дизайнына тән ойлау тәсілін қолдану; Duolingo бойынша командалық практикалық жұмыс."
   Reason: "ойын ойлауы" is a nonsensical calque of "game-design thinking". It is also missing "applied to". (Error, unnatural. Confidence medium-high that it needs rewriting.)

7. Keys: plans.p2, proj.site.desc
   Current: "Жасанды интеллект көмекшілерімен..." and "Жасанды интеллект көмекшісімен жасалып..."
   Proposed: "Бағдарламалауға арналған жасанды интеллект көмекшілерімен..." and "Бағдарламалауға арналған жасанды интеллект көмекшісімен жасалып..."
   Reason: the EN "AI coding assistant" and RU "ИИ-ассистент для программирования" lose "coding" here, though hero.lead, sub.se.desc and footer.text keep "бағдарламалауға арналған". The terminology is inconsistent across the file. (Style/consistency, minor. Both phrasings are understandable.)

8. Keys: act.title, meta.learning (and "Белсенділіктер" in the nav context)
   Current: "Белсенділіктер" / "белсенділіктері"
   Proposed: "Қосымша іс-әрекеттер" (or "Қызмет түрлері"); in meta.learning use "пәндері, іс-әрекеттері және жобалары"
   Reason: "белсенділік" means "being active", not "activities", so this is a calque from RU/EN. (Style preference, but a noticeable one.)

9. Key: act.team.desc
   Current: "GitHub issue, тармақтар, pull request және код-ревью арқылы..."
   Proposed: "GitHub issue-лер, тармақтар (branch), pull request-тер және код-ревью арқылы..."
   Reason: the mix is inconsistent. "тармақ" for a Git branch is acceptable, but "issue" and "pull request" are left bare while "branch" is translated. Adding Kazakh plurals or glosses fixes it. (Style/consistency. "тармақ" itself is fine.)

10. Keys: sub.se.desc, act.team.desc
    Current: "код-ревью"
    Proposed: "кодты шолу (code review)" (or keep "код-ревью" if the intent is developer slang)
    Reason: the RU text uses the same borrowing, so it is understandable. A Kazakh equivalent would read more naturally on a public site. (Style preference only. Not wrong.)

11. Key: hero.lead
    Current: "қадағалауға болатын инженерлік процесс"
    Proposed: "ізін қадағалауға болатын (бақыланатын) инженерлік процесс"
    Reason: "traceable" means the trail can be followed, and "қадағалау" alone is closer to "supervise". (Style, minor.)

12. Key: proj.site.desc
    Current: "...нағыз браузерде тексерілген."
    Proposed: "...нақты (шын) браузерде тексерілген."
    Reason: "нағыз" is colloquial and means "genuine, real deal". "нақты" fits "real browser" better. (Style, minor.)

13. Key: proj.site
    Current: "Осы веб-сайт"
    Proposed: "Осы сайт"
    Reason: every other string uses "сайт", so this is a small consistency point only. (Style, optional.)

C. Optional and minor
- privacy.p4: "өзім салған сурет" could be "өз қолыммен салған сурет". It is fine as is.
- nav.label "Негізгі навигация" is acceptable. "Негізгі мәзір" is a native-sounding alternative, but this is not an error.
- "тест/тесттер" next to "тестілеу" is acceptable standard usage.

OVERALL VERDICT
The kk dictionary is of good quality. It is fluent, follows Kazakh syntax (SOV, correct final verb forms, correct possessives), and spells the university name correctly everywhere. The real defects are few. There are two harmony errors on the surname (-пін and -тің after "Байдавлетов", which should be -пын and -тың), one probable spelling error (ресімделген, which should be рәсімделген), one mistranslated and awkward sentence (nf.text), and one nonsensical calque (sub.gam.desc "ойын ойлауы"). The rest is terminology consistency and style: "белсенділіктер", the untranslated issue/pull request next to "тармақ", and "бағдарламалауға арналған" being dropped in two places. The strings contain no wrong Kazakh-specific letters. Confidence: medium. I am confident about the harmony fixes and nf.text. I am only moderately sure about рәсімделген, whether the genitive after "в" is written -тың or -дың, and the style choices. A human native speaker should still confirm all of this before publishing, especially the surname endings and the activities, "код-ревью" and "тармақ" terminology choices.
