# Website Code Review Report

## Phase 3A · Verified live

Verified the single rule from ec74272 against Privacy-3A-Page-Header.html and confirmed its selector matches the native Privacy Policy body ID. The page header field was empty. Exactly one scoped rule was present on the live page after saving.

## 19 December 2026 · Phase 1 publication update

Matched the public Collections replacement to the checked ZIP and confirmed the remaining six backed-up page sources matched the preflight captures after normalization. The new CSS targets only the existing native Privacy Policy page and heading. The registered page ID and measured header variable were verified in the public layout.

## 19 December 2026 · Website release review

Reviewed the selected changes against 8f74752, the cinematic and Bespoke branches and current public content. Independent review caught a duplicate referrer tag and outdated lock navigation. Retained one tag, kept Journal off the menu and added control over the requested logo animation. Retained the exact shared seller disclosures and viewport observer. Verified the Journal and Bespoke text against public HTML. No mass export, Journal-to-gallery redirect, inline advisor library or unguarded GET form remains in the reviewed source list.

One source per public block is authoritative. Prior generator files and duplicate local drafts are excluded from publication. The previous implementation and baseline remain in the local archive. The three inquiry blocks share an exact handler verified by the check script. Only those blocks need the separately configured public delivery value. The staged list and whitespace checks passed. No mobile application files, photos of private documents, authentication data or deployment credentials were included.

Review limits include native drafts, editor serialization, actual provider configuration and human review of new facts, photography and disclosures. No editor save or production replacement was attempted.

## Earlier record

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

## Current uncommitted source review — 2026-12-01

The working tree now contains a separate, large redesign in `pages/*.html`. These uncommitted files were not part of the pushed release package described above. A read-only review found:

| Priority | Finding | Evidence / release action |
| --- | --- | --- |
| P1 | The homepage headline and Meet Andy action needed reconciliation. | Corrected locally in this cycle: `pages/home.html` now uses “Travel, conducted around you.”, Andy’s approved supporting message, a `#meet-andy` target, and “Plan My Trip.” About links in local page/footer source now target `/#meet-andy`. The Squarespace native navigation is still unchanged and must be updated in the editor. |
| P1 | The redesigned source initially used a different brand system. | Corrected locally across the current page sources, global CSS, and footer: Cormorant Garamond + Source Sans 3, midnight `#12355B`, gold `#C9A96E`, and sandstone `#F4EFE6`. Computed token-pair contrasts range from 5.51:1 to 12.46:1 for the tested foreground/background pairs. This is not a full rendered-page axe result; the live Squarespace CSS still needs the same correction and verification. |
| P1 | Several new footer and homepage destinations are not live. | Public checks returned 404 for `/travel-book`, `/destinations`, and `/advisor-resources`. Create and verify the client-facing pages before linking them publicly; do not expose advisor material until actual Squarespace page and file protection is tested. |
| P1 | Advisor-facing content still has no verified access control. | Local advisor source includes trade-facing material; no server-side gate has been verified. Keep it unpublished until unauthenticated access to both page content and files is denied. |
| P2 | The local redesign embeds many images as data URIs. | Source inspection counted 14 embedded images in `pages/collections.html` and 10 in `pages/groups.html`. This is a code-size risk, not a measured Lighthouse result; externalize/optimize approved assets before using these blocks in production. |
| P2 | About triptych left an orphaned third card on phone widths. | A 390 CSS px Chromium render showed a two-column grid and third card on a separate row. `pages/about.html` now uses one column at widths up to 680 px. Post-change DOM metrics show 335 px single-column width, aligned cards, three decoded images, and no horizontal overflow; desktop remains a three-card row. |
| P2 | Local source accessibility evidence was incomplete in earlier reports. | The 2026-12-01 axe run covers 12 local public-facing sources at 390 and 1440 CSS px: 24 cases, 0 violations, 470 passes, 20 incomplete/manual checks. The machine record is `evidence/axe-local-source-2026-12-01.json`. It predates the final About grid tweak and does not clear the live Squarespace contrast findings. |

The uncommitted redesign now has the approved homepage copy, anchor, navigation targets, fonts, and color tokens. A local Chromium DevTools Protocol wrapper test at 320, 390, 768, 1280, and 1440 CSS px found `scrollWidth` equal to the document client width at every tested width; the homepage had one `h1`, and its hero image loaded. Screenshots are `screenshots/home-current-390.png` and `screenshots/home-current-1440.png`. These checks cover the local Code Block source in a wrapper, not the native Squarespace shell. The live site was not edited; the independent source review did not submit forms or certify WCAG conformance. Production remains **HOLD** pending live source reconciliation, the 404 routes, advisor protection, and restored Squarespace access.

## Phase 4 review · 2026-12-20

The v2 patch missed one embedded handler and two Groups headings rendered white on white. Synced the handler, scoped navy to priority headings and repeated the checks.

## Phase 4 published · 2026-12-20

Public HTML contains both configured v3 blocks verbatim after line ending normalization. Native Privacy retained all five link targets and eight section headings. The three approved passages matched.

## Phase 5 published · 2026-12-20

All five live blocks matched verified files after line ending normalization. Used collections-before-advisor. Home links to /collections and About omits the broken Travel Book link.
