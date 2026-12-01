# Website Handoff

**Updated:** 2026-12-01
**Objective:** Finish and publish the approved homepage redesign to the existing Squarespace site.

## State

- Root `pages/` is the intended Squarespace source; Squarespace Code Blocks and native shell require manual publication.
- `pages/home-integrated-draft.html` is the reviewed one-page homepage draft. Its anecdotal copy now matches the current About source, and its responsive WebP hero image sources are commit-pinned.
- Live public baseline and current HTML backup are in `docs/WEBSITE/evidence/`; screenshots are in `docs/WEBSITE/screenshots/`.
- The actual live homepage remains unchanged. It still has a separate About nav route and unverified travel anecdotes.
- Website-only source/docs were pushed to `origin/claude/quirky-ritchie-z102u6` at commit `7d1a06f`; optimized photo derivatives followed in `7b8290b`. No app/demo files were included.

## Verification

- Live routes: eight sample pages returned 200; two broken internal routes found (`/travel-book`, `/advisor-resources`).
- Chromium viewports 320/390/768/1280/1440: no horizontal overflow observed on live homepage or local draft.
- Live mobile nav opened and closed; live images loaded; no captured runtime/console errors.
- Live Lighthouse: mobile Performance 57 / LCP 11.5 s; desktop Performance 85 / LCP 2.4 s.
- axe-core reported contrast violations across the eight audited live pages.
- No forms submitted, no screen-reader test, no Safari run, no native advisor password test, no Squarespace publication.

## Blockers

1. Squarespace tool returned `UNAUTHORIZED` with `TRIGGER_REAUTHENTICATION`.
2. Browser access host returned unavailable.
3. Live homepage Code Block differs from the local file; source-matched editor inspection is required.
4. Advisor portal source is not protected; PDFs remain untracked/unlinked.

## Files changed this cycle

- `pages/home-integrated-draft.html`
- `docs/WEBSITE/` reports, test evidence, and screenshots

No app or nested demo source changed. The working tree contains extensive pre-existing unrelated changes; use explicit website paths if staging or publishing.
