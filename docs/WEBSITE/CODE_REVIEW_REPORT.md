# Website Code Review Report

**Date:** 2026-12-01
**Scope:** `pages/home-integrated-draft.html`, the live public site, and relevant root Squarespace sources. No mobile app files reviewed or changed.

## Decision: HOLD for production

The integrated draft is structurally reviewable, but it is not yet a verified Squarespace release. The existing live Code Block is not represented by the local `pages/home.html`; the Squarespace editor connection also requires reauthentication.

## Findings

| Priority | Finding | Evidence / action |
| --- | --- | --- |
| P1 | Live homepage contains travel anecdotes that current source does not support. | Current live screenshot shows “circled the globe many times,” a Mexico City chef, and a Taj Palace sunrise room; current `pages/about.html` supports opera for the King of Thailand, hiking in the Himalayas, Chiang Mai street food, and hotel inspections from Baja to the Andaman Sea. The local integrated draft now uses the supported source wording. |
| P1 | The existing live homepage Code Block cannot be safely patched from the current local source. | Live markup uses `tlah-*` classes absent from root `pages/*.html`; the visual backup is saved before deployment. Reconcile the live block in Squarespace before publishing. |
| P1 | Local advisor portal has no source-level authorization gate. | `pages/advisor-portal.html` contains trade-only information without server-enforced protection. Native Squarespace password protection has not been verified. Do not publish the page or advisor PDFs until unauthenticated access is denied. |
| P1 | Live mobile performance misses the stated target. | Lighthouse mobile Performance 57 and LCP 11.5 s. LCP is the longtail-boat image from a mutable GitHub URL; image delivery and unused JavaScript are the largest listed opportunities. |
| P2 | Live internal links point to two unpublished routes. | Crawl of 20 unique internal links found `/travel-book` and `/advisor-resources` return 404. |
| P2 | axe reports color-contrast failures on the live homepage and shared footer. | Eight-page axe run reported contrast violations on each page, including several homepage elements and `.tla-footer-cue`. The matching current live block styles are absent from local source, so no speculative stylesheet edit was made. |
| P2 | Draft full-width CSS needed accurate mobile viewport testing. | A direct screenshot initially used a mismatched CSS viewport. CDP device emulation with a local viewport meta wrapper verified the actual 320/390/768/1280/1440 CSS widths and found no horizontal overflow. The draft has a standalone-preview width override; Squarespace uses the existing `--tla-viewport-width` footer measurement. |
| P3 | Figma creation is unavailable in the connected account. | Prior Figma attempt reported a View seat and rejected new-file creation. The implementation-ready design contract and system docs remain the available handoff; no Figma URL is claimed. |

## Draft review

- One `h1`, unique IDs, meaningful `alt`, intrinsic image dimensions, high-priority hero image, and approved route links.
- CSS-only hover/focus feedback and `prefers-reduced-motion` override; no animation dependency or JavaScript.
- Hero photo uses WebP `srcset` derivatives pinned to commit `7b8290bec7d18a1fb8e2a3f6421b4e60f4ce3361`, with the original JPEG pinned as fallback to commit `3a6bb26cc4a11840acdcef8429e235f32134d2aa`; HTTP checks returned 200 for all four assets.
- The three metadata-free derivatives keep the original 4:3 photo composition. The 1431px WebP is 76,494 bytes versus 358,072 bytes for the source JPEG.
- The source story was corrected to align with the current About page.

## Checks not completed

No Semgrep/CodeQL run was performed on this release, no Safari/WebKit run was available, and no Squarespace native protection or live Code Block edits were verified. The current draft still needs a source-matched live preview and retest after the account is reconnected.
