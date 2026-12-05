# Design

## Sitemap and wireframes
Sitemap source: `diagrams/sitemap.mmd` (image `diagrams/sitemap.png`).

```mermaid
flowchart TD
    H[Home index.html<br/>intro, education, plans]
    L[Learning learning.html<br/>subjects, activities, projects]
    C[Contact contact.html<br/>contact, privacy]
    N[404.html]
    H --> L
    H --> C
    L --> H
    L --> C
    C --> H
    C --> L
    H -.->|unknown address| N
    H --- G1[GitHub profile]
    L --- G2[Public project repositories]
    C --- G1
```

Wireframes (editable SVG): `diagrams/wireframe-desktop-home.svg`, `wireframe-desktop-learning.svg`, `wireframe-mobile-home.svg`, `wireframe-mobile-learning.svg` (375 px reference width). The Contact page uses the same two-block layout as Home.

## UML diagrams
- Use-case diagram: `diagrams/usecase.mmd`
- Sequence diagram (language switching): `diagrams/sequence-language-switch.mmd`
- Component diagram: `diagrams/components.mmd`

```mermaid
sequenceDiagram
    actor V as Visitor
    participant B as Browser
    participant A as app.js
    participant D as i18n.js (dictionaries)
    participant S as localStorage
    V->>B: Open index.html (optional ?lang=)
    B->>A: DOMContentLoaded
    A->>S: read "lang" (try/catch)
    S-->>A: kk | ru | en | blocked
    A->>D: look up text for chosen language
    D-->>A: strings
    A->>B: set html lang, textContent, alt, aria-label, title, meta description
    V->>B: Click lang-ru button
    B->>A: click event
    A->>S: write "lang"=ru (ignored if blocked)
    A->>B: re-apply strings and add ?lang=ru to internal links
    V->>B: Click "Learning" link
    B->>A: new page loads with ?lang=ru
    A->>B: page opens in Russian
```

```mermaid
flowchart LR
    subgraph Browser
      P1[index.html]:::page
      P2[learning.html]:::page
      P3[contact.html]:::page
      P4[404.html]:::page
      CSS[style.css]
      APP[app.js<br/>language switch + menu]
      I18N[i18n.js<br/>kk / ru / en dictionaries]
      IMG[monogram.svg<br/>own drawing]
    end
    P1 & P2 & P3 & P4 --> CSS
    P1 & P2 & P3 & P4 --> APP
    APP -->|reads text| I18N
    P1 --> IMG
    APP <-->|language only| LS[(localStorage)]
    subgraph Hosting[InfinityFree htdocs over HTTPS]
      HT[.htaccess<br/>404 page, no directory listing]
    end
    Browser -. HTTPS .-> Hosting
    classDef page fill:#fffdf8,stroke:#a63f24
```

## Architecture and page structure
Static multi-page site. Each page has the same header (brand, nav, language buttons), a `<main>` with sections marked by `data-section`, and a footer. Presentation is in `style.css`; all text is in `i18n.js`; behaviour is in `app.js`. No build step: `src/` is uploaded as is.

| Page | Sections |
| --- | --- |
| `index.html` | intro, education, plans |
| `learning.html` | subjects, activities, projects |
| `contact.html` | contact, privacy |
| `404.html` | friendly error with link home (root-relative paths because Apache serves it from any URL) |

## Navigation
Plain links in a `<nav>` (Home, Learning, Contact) with `aria-current="page"` on the current one. On screens up to 760 px the nav is hidden behind a Menu button (`data-testid="menu"`, `aria-expanded`, Escape closes). The language buttons stay visible outside the menu. A skip link jumps to `<main>`.

## Language switching
The HTML contains English text as a fallback. `app.js` picks the language from `?lang=` (highest priority), then `localStorage`, then English. On a click it sets `<html lang>`, replaces text from `window.I18N[lang]`, updates `alt`, `aria-label`, the page title and meta description, marks the pressed button, updates the address bar with `history.replaceState`, and adds `?lang=xx` to internal links. Missing keys fall back to English; an empty string hides an optional item.

## Storage
Only the language code (`kk`, `ru` or `en`) in `localStorage`, wrapped in try/catch. If storage is blocked the `?lang=` parameter still carries the choice (tests T-08, T-20). No cookies, no server-side data.

## Design decisions and trade-offs
| ID | Decision | Alternatives | Trade-off |
| --- | --- | --- | --- |
| D1 | One HTML file per page with a JavaScript dictionary for the 3 languages | Separate HTML files per language (`/kk/`, `/ru/`, `/en/`) | + One copy of the markup, no drift between languages, easy to test and edit. - Crawlers and no-JS visitors get English only (title and meta also set by JS); the English text exists twice (HTML fallback and `i18n.en`), so test T-23 checks that they stay equal |
| D2 | Language kept in `localStorage` **and** `?lang=` on links | Cookie; server-side session; URL only | + No cookies (privacy statement stays true), works with blocked storage. - URLs carry a parameter; links are rewritten by JavaScript |
| D3 | Plain HTML, CSS and JS, no CSS framework or library | Bootstrap or Tailwind (allowed by the course) | + about 86 KB for the home page including the photo (T-19), no third-party code to license or patch, nothing external under the CSP. - More hand-written CSS to maintain |
| D4 | Strict CSP as a `<meta>` tag plus small `.htaccess` | Headers only; no CSP | + Blocks inline and third-party scripts even if the host injects them. - Meta CSP cannot set `frame-ancestors`; a host-injected script would be blocked (so deployment must be re-tested) |
| D5 | Language buttons always visible, nav in a menu on phones | Put everything in the hamburger menu | + The grader and visitors can switch language in one tap. - Slightly crowded header at 320 px (checked: no overflow) |
| D6 | Dark "developer" theme (2026-12-05, owner's request): near-black background, monospace accents, `// section` navigation with small numbers, blinking `._` cursor after the name, purple/teal accents, cards with `<li>` code tags, purple gradient monogram. Second pass the same day (owner: "too much text, nothing for the eye to catch"): shorter hero text, orbit of maths/game symbols around the monogram, a strip of four figures, a ticker of interests, a glyph per card, medal chips for olympiads, large outlined section numbers. All decoration is `aria-hidden` or CSS content with empty alt text; animations stop with `prefers-reduced-motion`. Third pass (format of a classmate's portfolio, used only as a reference for volume and structure): slogan as the home `h1` ("From olympiad problems to engineering ones", chosen by the owner), an Olympiads block of medal cards, compact subject tiles (one-line descriptions restored later the same day because the brief asks for accurate descriptions), "This website" as a featured project with real figures (23 tests, 3 languages, 0 runtime libraries, 5.7:1 lowest contrast), contact links as large tiles | Keep the warm light theme | + The owner liked this look on a public developer portfolio (tamalsen.dev); only general style ideas were taken, written as our own CSS: no code, images, text or fonts copied. System monospace fonts keep the CSP and the no-download rule. - One theme for both light and dark system settings; decorative `//`, numbers and tags are CSS content hidden from screen readers (`content: "..." / ""`) |
| D7 | Kazakh button shows "KZ" (2026-12-05, owner's request); the language code stays `kk` (`<html lang="kk">`, `data-testid="lang-kk"`, `?lang=kk`) | Use `kz` everywhere | + Familiar label for local visitors. `kz` is the country code; `kk` is the ISO 639-1 code for the Kazakh language that browsers, screen readers and the course checks expect. - Visible label and code differ |

## Reused components
None. No framework, icon set, font file, image or library is reused (see `LICENSES.md`). Design ideas were taken from the lecture's references and, for the dark theme (D6), from the look of tamalsen.dev, without copying code, images, fonts or text.
