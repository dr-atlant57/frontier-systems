# RFS publication review — 2026-12-13

Base: bc61f907849e14bc2f007d9c5981113033e61558. PR #15 is a historical design reference, not the publication base.

## OpenSEO baseline (2026-12-10)
Audit 26e33fd5-91c4-4d80-8fcb-9e85afb8c50f: 50 crawled URLs, 374 discovered but not crawled; two duplicate-title warnings for the Atlas gateway and EN index, one thin-content warning for the gateway, one crawl-page-limit warning. No JS rendering or Lighthouse. The existing main already differentiates the titles. This branch adds useful gateway guidance in all 12 languages, retains existing canonical links and prevents the old EN/RU generator from replacing multilingual routes.

## Inventory
At the base: 390 HTML files, 364 unique sitemap URLs, all mapped to existing files; 240 Atlas dossier files. 26 HTML files are not in the sitemap. Do not automatically index verification files, templates, special project or partner pages. The new read-only QA script reports the inventory for review.

## Acceptance
Run node scripts/audit-publication.mjs. Review warnings and classify unlisted routes. Run a new full crawl with a page limit covering the actual inventory and browser rendering where useful. Verify desktop/mobile, RTL, twelve languages, case links, prices, inquiry delivery (no unsolicited test submissions), keyboard interaction and Lighthouse. Do not merge until the release candidate passes these checks. Transfer useful PR #15 ideas selectively; never replace the current sitemap or language runtime with the older EN/RU versions.

No browser QA or live publication is claimed by this change.
