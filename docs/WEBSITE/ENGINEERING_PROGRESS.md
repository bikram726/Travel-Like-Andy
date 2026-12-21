# Website Engineering Progress

## Phase 3A · Verified live

Published and verified the Privacy Policy heading correction through the signed-in Squarespace editor. Phase 4 remains unpublished. Next compare interim Contact and Groups against fresh editor copies and coordinate policy wording before enabling the new forms.

## 19 December 2026 · Phase 1 publication update

Published and Verified live for the Collections-only signup patch through the parallel browser extension. Rechecked all configured forms with intercepted delivery. Tested locally for the native policy heading fix. Keep other changes pending the decision on deployment scope. Earlier status entries below predate the live patch.

## 19 December 2026 · Website release review

Website-only revision 4bef861 on the existing default branch claude/quirky-ritchie-z102u6 was pushed and verified by remote SHA. The working tree also contains unrelated development. Do not use a bulk add.

| Plan | State | Evidence or next step |
|---|---|---|
| 01 | Blocked | Public pages and prior local versions captured. Editor and unpublished drafts still require comparison. |
| 02–03 | Pushed to GitHub | Explicit block selection and fresh output directories. Journal preserved. No portal, auth or PDF copies in the review build. |
| 04–05 | Tested locally | Four mocked delivery paths including the temporary Collections patch. Footer comparison and contrast passed. Real receipts outstanding. |
| 06–09 | Pushed to GitHub | Home, About, Contact and Groups passed local checks. Group claims and recipient confirmation pending. |
| 10–12 | Tested locally | Hub, hotel browser, feature, PDF request and advisor request. Native menu, approvals and download pending. |
| 13 | Blocked | Native access and per-file denial unverified. No private deployment. |
| 14–16 | Tested locally | Responsive checks and preserved service pages. Gallery and guides held for review. |
| 17 | Implemented locally | Metadata and mappings proposed in deployment instructions. Native settings unchanged. |
| 18 | Pushed to GitHub | Release evidence in the accompanying reports. |
| 19 | Pending | No new unverified properties or studio credit. |

Ready for Squarespace applies to technical candidates only after review. No new work reached Published or Verified live. Existing live features are counted separately. Andy owns content clearance. Review again before any deployment or on 26 December 2026, whichever comes first.

## Earlier record

**Updated:** 2026-12-01

## Completed this cycle

- Re-read the master website mission and audited the root Squarespace source map without touching AndyGo or the nested demo repo.
- Captured the current public homepage HTML and desktop/mobile screenshots before any publication attempt.
- Verified eight live pages return HTTP 200 and crawled 20 unique internal links; found `/travel-book` and `/advisor-resources` 404.
- Ran Chromium responsive checks at 320/390/768/1280/1440 on the live homepage and integrated draft. No horizontal overflow was observed. Live mobile nav opened/closed.
- Ran Lighthouse 13.6.0 on live mobile and desktop; ran axe-core 4.14.1 on eight live pages.
- Fixed unsupported claims in the integrated draft, added a standalone-preview width correction, pinned the hero image to an immutable commit, and saved local draft screenshots.
- Created and pushed metadata-free WebP hero derivatives at 480/768/1431 px; the largest is 76 KB versus 358 KB for the source JPEG. Updated the draft with a responsive `srcset` and original JPEG fallback.
- Verified the responsive source selection at all five homepage viewports and confirmed the hero image decoded.
- Ran local axe-core 4.14.1 against 12 public-facing page sources at 390 and 1440 CSS px: 24 cases, 0 violations, 470 passes, 20 incomplete/manual checks. Evidence is `docs/WEBSITE/evidence/axe-local-source-2026-12-01.json`.
- Rendered the About triptych on mobile and desktop; confirmed all three photos decode. Fixed the phone layout from two columns with an orphaned card to a single-column stack and verified card alignment/no overflow at 390 CSS px.
- Completed source-only security review; found advisor portal content without source-level access control and kept it out of the release scope.

## Current status

**Production release: HOLD.** Squarespace OAuth reauthentication is required; the computer-use browser host is unavailable. The live `tlah-*` homepage Code Block does not match the tracked local homepage source. No live edits or publication occurred.

The website-only preparation package is pushed to `origin/claude/quirky-ritchie-z102u6`; the latest recorded commit is `7c5593a` (`Serve responsive optimized hero photography`). No app/demo paths were included in those commits. The current working tree has extensive additional uncommitted website and app changes; none were staged or pushed in this cycle.

## Next actions

1. Reconnect the Squarespace app and open the existing Travel Like Andy site in an authorized browser session.
2. Back up live Home Code Block, native navigation, footer, CSS, and injections; reconcile the live block with the integrated draft.
3. Fix unsupported live story copy, use Plan My Trip, point About to `/#meet-andy`, resolve the two 404 links, and address shared contrast issues.
4. Improve mobile hero image delivery and defer/remove unused homepage scripts where supported by Squarespace.
5. Keep advisor trade reports unpublished until native page/file protection is confirmed.
6. Publish only the reviewed website files; rerun live browser, axe, Lighthouse, forms, and route checks.

## Current uncommitted website review

- Corrected local `pages/home.html` to the approved headline and supporting message, added the `#meet-andy` anchor/action, and changed local About navigation/footer anchors to `/#meet-andy`. The Squarespace native navigation and live Code Block still require editor reconciliation.
- Updated the current local website page sources, global CSS, and footer to use the approved Cormorant Garamond + Source Sans 3 typography and midnight/gold/sandstone tokens. Token-level foreground/background contrast calculations passed at 5.51:1 or higher for six checked pairs; this is not a rendered-page accessibility certification.
- Chromium DevTools Protocol checks of the local homepage wrapper at 320/390/768/1280/1440 CSS px found no document horizontal overflow; one `h1` was present and the hero image loaded. Screenshots are `docs/WEBSITE/screenshots/home-current-{390,1440}.png`.
- About source wrapper at 390 CSS px: triptych computes to one 335 px column, all three images decoded (1430/720/1431 px natural width), and document `scrollWidth` is 390 px. At 1440 px, the three cards render in one row. The local axe scan is pre-grid-tweak; live Squarespace remains untested.
- `/travel-book`, `/destinations`, and `/advisor-resources` return 404 live. Advisor-facing pages/files remain unprotected and must not be published.
- Large data-URI image payloads remain in several local page blocks; their runtime impact has not been measured.
- Squarespace OAuth still requires reauthentication, and the browser automation host remains unavailable. No live edits or publication occurred.

## Scope guard

No files under `app/` or `sites/travellikeandy-demo/` were changed. Existing unrelated modified/untracked files remain in the working tree and must not be staged as part of the website-only release.

## 19 December 2026 execution update

In progress. Production administrator role confirmed for www.travellikeandy.com. Browser host unavailable for signed-in editor comparison. Public responses and local baseline retained outside Git. Journal text matches the tracked version. Restored the cinematic release and isolated the private portal. See FINAL_WEBSITE_RELEASE_REPORT.md for the release decision.

## Phase 4 review · 2026-12-20

Synced all embedded inquiry handlers, restored optional referral and improved Groups focus and scroll restoration.

## Phase 4 published · 2026-12-20

Published v3 to the existing Contact and Groups blocks and revised native Privacy text. Kept the original page structure and routing.

## Phase 5 published · 2026-12-20

Published two new Not Linked pages using a saved Home section and replaced their placeholder blocks before saving. Updated Collections, Home and About.
## Phase 6 preparation · 2026-12-20

Owner-reported baseline: 83% of the original 12 deployment tasks; 10 completed, 2 remaining; five approved phases published; eight pages published or updated; 56/56 Phase 4–5 responsive checks passed. The owner report explicitly leaves actual email delivery, physical-device testing, and full-site QA unverified.

Branch `feature/phase6-advisor-request` starts from repository commit `184f449be3496dcecdee64e2c2ee8987174e8c41`, the recorded Phase 5 Stay Edits/FQ release. It does not merge the earlier homepage FQ/studio-credit draft branch.

- Refactored the public advisor request page to use a dedicated form handler rather than carrying unrelated trip, group-priority, and Travel Book handlers.
- Preserved the single canonical request route `/advisor-resources`; clarified the existing advisor CTAs on Contact and Stay Edits to point to that route.
- Kept the Web3Forms key blank in Git. The existing approved routing must be restored only in the private Squarespace deployment copy; do not overwrite it with the blank repository version.
- Added regression tests and a Phase 6 release/security checklist.
- No Squarespace edits, page creation, publication, real form submissions, or email tests were performed.
- `/advisor-portal`, advisor-only content, and PDFs remain excluded. Native page and file authorization have not been demonstrated.

**Phase 6 status: implementation candidate prepared; publication and operational delivery are not verified.**
