# Website Engineering Progress

**Updated:** 2026-12-01

## Completed this cycle

- Re-read the master website mission and audited the root Squarespace source map without touching AndyGo or the nested demo repo.
- Captured the current public homepage HTML and desktop/mobile screenshots before any publication attempt.
- Verified eight live pages return HTTP 200 and crawled 20 unique internal links; found `/travel-book` and `/advisor-resources` 404.
- Ran Chromium responsive checks at 320/390/768/1280/1440 on the live homepage and integrated draft. No horizontal overflow was observed. Live mobile nav opened/closed.
- Ran Lighthouse 13.6.0 on live mobile and desktop; ran axe-core 4.14.1 on eight live pages.
- Fixed unsupported claims in the integrated draft, added a standalone-preview width correction, pinned the hero image to an immutable commit, and saved local draft screenshots.
- Created and pushed metadata-free WebP hero derivatives at 480/768/1431 px; the largest is 76 KB versus 358 KB for the source JPEG. Updated the draft with a responsive `srcset` and original JPEG fallback.
- Verified the responsive source selection at all five viewports, confirmed the hero image decoded, and reran axe-core on the local Code Block fragment. The only local fragment findings remain the outer page's title/lang.
- Completed source-only security review; found advisor portal content without source-level access control and kept it out of the release scope.

## Current status

**Production release: HOLD.** Squarespace OAuth reauthentication is required; the computer-use browser host is unavailable. The live `tlah-*` homepage Code Block does not match the tracked local homepage source. No live edits or publication occurred.

The website-only preparation package was committed and pushed to `origin/claude/quirky-ritchie-z102u6` as `7d1a06f` (`Prepare Travel Like Andy homepage release`). Optimized hero derivatives were pushed in `7b8290b`; no app/demo files were included. The latest draft `srcset` and its verification are being committed separately.

## Next actions

1. Reconnect the Squarespace app and open the existing Travel Like Andy site in an authorized browser session.
2. Back up live Home Code Block, native navigation, footer, CSS, and injections; reconcile the live block with the integrated draft.
3. Fix unsupported live story copy, use Plan My Trip, point About to `/#meet-andy`, resolve the two 404 links, and address shared contrast issues.
4. Improve mobile hero image delivery and defer/remove unused homepage scripts where supported by Squarespace.
5. Keep advisor trade reports unpublished until native page/file protection is confirmed.
6. Publish only the reviewed website files; rerun live browser, axe, Lighthouse, forms, and route checks.

## Scope guard

No files under `app/` or `sites/travellikeandy-demo/` were changed. Existing unrelated modified/untracked files remain in the working tree and must not be staged as part of the website-only release.
