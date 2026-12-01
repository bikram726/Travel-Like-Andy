# Squarespace 7.1 Deployment

## Source map

| Repository file | Squarespace destination |
| --- | --- |
| `pages/<page>.html` | Existing page's HTML-mode Code Block |
| `pages/global-custom-css.css` | Design → Custom CSS |
| `pages/header-injection.html` | Settings → Advanced → Code Injection → Header |
| `pages/footer-content.html` | Settings → Advanced → Code Injection → Footer |
| `pages/lock-screen.html` | Settings → Advanced → Code Injection → Lock Page |

Root `pages/` is the canonical paste-ready source. Git push does not publish to Squarespace. Do not edit the nested `sites/travellikeandy-demo` repository; it is a separate app/demo implementation.

## Safe homepage release

1. Confirm access to the correct Squarespace site and the canonical homepage slug.
2. Record and back up the current live Home Code Block, native navigation, and footer/injections.
3. Compare the current live Home Code Block to `pages/home.html` and the integrated draft; retain a rollback copy.
4. Verify the approved copy, routes, hero asset host, legal disclosures, and centered Fluid Engine Code Block placement.
5. Paste only the reviewed homepage Code Block. Do not edit global CSS, header injection, footer injection, or unrelated pages as a side effect.
6. Save and inspect the public page in a private window. Squarespace's editor may suppress inline scripts; an editor placeholder is not proof of a broken public block.
7. Verify desktop, mobile, links, image loading, `#meet-andy`, keyboard focus, reduced motion, footer, and console. Roll back from the preserved block if a serious defect appears.

## Current access status (2026-12-01)

The Squarespace app connection returns `UNAUTHORIZED` with `TRIGGER_REAUTHENTICATION`; the desktop browser access host is unavailable. No Squarespace edits or publication were made. The public site remains available for read-only audits. Reauthenticate the existing Squarespace account, then resume from the backed-up homepage and compare the live `tlah-*` Code Block against the local draft before any replacement.

The public homepage backup and pre-release screenshots are in `docs/WEBSITE/evidence/` and `docs/WEBSITE/screenshots/`. See [`WEBSITE_AUDIT.md`](WEBSITE_AUDIT.md) and [`WEBSITE_HANDOFF.md`](WEBSITE_HANDOFF.md) for the current route, performance, accessibility, and advisor-protection blockers.
