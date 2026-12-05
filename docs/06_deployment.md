# Deployment and launch

**Status on 2026-12-05: DEPLOYED** at https://minininja.infinityfree.me. The owner created the InfinityFree account and the subdomain (sign-up, e-mail confirmation and captcha were done by the owner) and uploaded the files with the InfinityFree File Manager. All checks below were run by the AI assistant (Claude Code) against the live site on 2026-12-05 and are recorded as observed.

## Hosting platforms (all must use HTTPS)
- Hosting: InfinityFree (free plan), free subdomain `minininja.infinityfree.me`. Nothing was bought.
- Source: GitHub public repository `MiniNinjaMini/tsis01-24B030994`.
- No other service, CDN or font host is used.

## Public URL
https://minininja.infinityfree.me

## Release tag
`v1.0` (the 40-character SHA from `git rev-parse v1.0` goes into the MS Form).

## Launch date
2026-12-05

## Steps that were done (InfinityFree)
1. The owner created a free hosting account and the subdomain `minininja.infinityfree.me` (created 2026-12-05, directory `htdocs`).
2. The owner opened File Manager > `htdocs`, removed the placeholder page and uploaded the contents of `src/` (`index.html`, `learning.html`, `contact.html`, `404.html`, `.htaccess`, `assets/`). File sizes in the File Manager matched the local files.
3. The site answers on https:// with a valid certificate for `*.infinityfree.me` (no browser warning in Chromium).
4. Deployed test suite: `npm run test:deployed -- https://minininja.infinityfree.me`.

## Checks on hosted site (observed 2026-12-05)
| Check | Result |
| --- | --- |
| `GET /` | 200 (after the host's anti-bot reload, see below) |
| `GET /learning.html`, `/contact.html`, `/assets/i18n.js` | 200 |
| `GET /nope.html` | **404** with the site's own "Page not found" page (`ErrorDocument` works) |
| Response headers on `/index.html` | `server: openresty`; `content-type: text/html; charset=UTF-8`; `x-content-type-options: nosniff`; `referrer-policy: strict-origin-when-cross-origin`; `x-frame-options: DENY` (all three from our `.htaccess`); `cache-control: max-age=2592000, public` (set by the host); no `strict-transport-security` |
| Host-injected scripts, ads, banners | None. The page loads only `assets/i18n.js` and `assets/app.js`; `<body>` contains only our elements. 0 console errors, 0 failed requests (D-18) |
| Mixed content | None: no `http://` URL on any page (D-15) |
| `http://` → `https://` | **First check: no redirect** (`http://minininja.infinityfree.me/` answered 200 over plain HTTP). Fixed by a `mod_rewrite` rule in `src/.htaccess` (checks both `%{HTTPS}` and `X-Forwarded-Proto` to avoid a loop behind the host's proxy). Result after re-upload: see the line below |
| `http://` after the fix | **301** redirect to `https://` (observed 2026-12-05 after the owner re-uploaded `.htaccess`: `http://minininja.infinityfree.me/?i=1` → 301 → `https://minininja.infinityfree.me/?i=1` → 200) |

### Host behaviour that affected testing
- **Anti-bot challenge.** On the first visit from a new browser InfinityFree returns its own JavaScript page with status 200, sets a cookie and reloads the same URL with `?i=1`; only that second response is ours. `curl` gets an empty reply because it cannot run the script. Test T-16/D-16 first failed for this reason (status 200 on the challenge page instead of 404); the test now reads the status of the last document response for the URL. The real 404 was confirmed in a second request.
- **Image re-encoding.** After the second upload (2026-12-05) `assets/portrait.jpg` on the host was 56.6 KB instead of the uploaded 35.0 KB (same picture, re-encoded as baseline JPEG, no metadata). Together with the anti-bot page this made D-19 fail (135.8 KB > 120 KB budget, NFR performance). Fix: the portrait is now a 20.4 KB WebP (`assets/portrait.webp`); local T-19 is 86.3 KB. Result on the host: D-19 passes (100.8 KB), see "Automated tests on the deployed site".
- **Stale cache seen by the owner (2026-12-05).** After an upload the owner's browser showed the new `learning.html` with an old cached `i18n.js`, so the new Fake project card was empty (missing keys were blanked and hidden). The server had the correct files. Fixes: `?v=<hash>` on CSS/JS references (`tools/version-assets.cjs`) and `app.js` now keeps the static English text when a key is missing from the dictionary (checked by serving a stale `i18n.js` in Playwright).
- **Caching.** The host sends `cache-control: max-age=2592000` (30 days). After uploading a new version, visitors may need a hard reload to see it.

## Automated tests on the deployed site
`tests/results-D.json`: **23/23 PASS** (Chromium, final upload of 2026-12-05). History of runs on the host:
1. first upload: 22/23, D-16 failed because of the host's anti-bot page; the test was corrected to read the last document status;
2. second upload: 22/23, D-19 failed (135.8 KB) because the host re-encoded `portrait.jpg` to 56.6 KB; the portrait became a 20.4 KB WebP;
3. final upload: 23/23; home page 100.8 KB including the anti-bot page; every file on the host byte-identical to `src/` (compared with a fresh browser session; `.htaccess` itself is not served); `portrait.webp` served unchanged; `http://` → 301 → `https://`; Kazakh text and the new Fake card render in kk/ru/en.

Evidence: `docs/evidence/D-*.png`.

## Screenshots (deployed site, 2026-12-05)
| Language | Laptop (1366×800) | Phone (375×812) |
| --- | --- | --- |
| kk | `evidence/deploy-laptop-kk.png` | `evidence/deploy-phone-kk.png` |
| ru | `evidence/deploy-laptop-ru.png` | `evidence/deploy-phone-ru.png` |
| en | `evidence/deploy-laptop-en.png` | `evidence/deploy-phone-en.png` |

The screenshots were taken with Playwright (Chromium) at these viewport sizes, not on a physical phone. Manual testing on a real device (iPhone 15 Pro Max, Safari) is recorded in `04_testing.md`.

## Hosting limitations
- Free accounts can be suspended by the host; there is no uptime guarantee.
- The anti-bot page means non-browser clients (curl, some link checkers, search crawlers without JavaScript) may not see the site.
- No HSTS header (the free plan's proxy did not add one; not added by us to avoid locking the subdomain to HTTPS rules we cannot control).
