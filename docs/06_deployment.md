# Deployment and launch

**Status on 2026-12-02: NOT DEPLOYED.** Creating the InfinityFree account, the subdomain and the upload must be done by the owner (sign-up, email confirmation and captcha cannot be done by the AI assistant). Nothing below is claimed as done until the owner fills it in.

## Hosting platforms (all must use HTTPS)
- Hosting: InfinityFree (free plan), subdomain `*.freedev.app` (planned: `24b030994.freedev.app`, to be confirmed).
- Source: GitHub public repository `MiniNinjaMini/Software-Engineering`.
- No other service, CDN or font host is used.

## Public URL
{{SITE_URL}}

## Release tag
`v1.0` (create after the last commit: `git tag v1.0 && git push origin v1.0`; the 40-character SHA from `git rev-parse v1.0` goes into the MS Form).

## Launch date
{{LAUNCH_DATE}}

## Screenshots
After deployment run `npm run test:deployed -- https://YOUR-SUBDOMAIN.freedev.app` (creates `D-xx.png` in `docs/evidence/` and `tests/results-D.json`), then `node tools/results-to-csv.cjs`. Add browser screenshots of the three languages on a laptop and on a phone here.

## Steps (InfinityFree)
1. Create a hosting account and a free subdomain; do not buy anything. Wait until the account is active.
2. Open File Manager > `htdocs` and upload the **contents** of `src/` (`index.html`, `learning.html`, `contact.html`, `404.html`, `.htaccess`, `assets/`). Remove the default `index2.html`/placeholder files if the host created them.
3. Make sure an SSL certificate is active for the subdomain and open the **https://** address.
4. Run the deployed test suite and fix anything that fails.
5. Test by hand on a phone in `kk`, `ru`, `en` (Kazakh letters ә ғ қ ң ө ұ ү һ і must display correctly).
6. Fill in the URL and launch date: `node tools/set-site-url.cjs https://YOUR-SUBDOMAIN.freedev.app 2026-12-0X`, rebuild the PDFs, commit, tag `v1.0`, push.

## Checks on hosted site
Not yet run. To record here: HTTP status of `/`, `/learning.html`, `/contact.html`, `/nope.html` (expect 404 with the friendly page); `curl -sI http://SITE/` (does it redirect to https?); response headers (`x-content-type-options`, `x-frame-options`, `referrer-policy`); whether the host injects any script, ad, banner or cookie (this would conflict with the CSP and with the privacy statement); mixed content in the browser console.

## Hosting limitations
Unverified expectations, from general knowledge of free hosting, to be confirmed or deleted after deployment: an anti-bot JavaScript challenge may appear for non-browser clients (automated checks use a real browser); `.htaccess` header directives may be ignored; `ErrorDocument 404 /404.html` needs the site at the web root; free accounts can be suspended by the host.
