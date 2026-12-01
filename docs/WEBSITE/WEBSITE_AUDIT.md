# Travel Like Andy Website Audit

**Audit date:** 2026-12-01
**Scope:** Existing Squarespace website and root-repository website source. AndyGo and the nested `sites/travellikeandy-demo/` repo are excluded.

## Architecture and source map

The live site is Squarespace 7.1. Squarespace renders the page shell, navigation, and Fluid Engine layout; page content is embedded in Code Blocks, with custom CSS and header/footer injection managed separately. The root `pages/` directory is the intended paste-ready source map. GitHub changes do not publish to Squarespace. The current live homepage markup does not match the local `pages/home.html` classes, so the live block must be backed up and reconciled in the authenticated editor before replacement.

The user requested a combined homepage and Meet Andy story, native Squarespace navigation, the existing routes `/bespoke`, `/corporate`, `/collections`, and `/contact`, preserved legal footer disclosures, and no AndyGo changes. `pages/home-integrated-draft.html` is the reviewable Code Block draft; it has not been inserted into Squarespace.

## Live route and content findings

Eight current sitemap pages returned HTTP 200: `/`, `/about`, `/bespoke`, `/corporate`, `/collections`, `/contact`, `/journal`, and `/access-and-care`. Each returned one `h1`, with zero missing image `alt` attributes, mixed-content image/script URLs, or unsafe `_blank` links in the fetched HTML. Twenty unique same-site links were checked from those pages; two returned 404: `/advisor-resources` and `/travel-book`. Direct checks also found `/advisor-portal`, `/destinations`, `/stay-edits`, and `/groups` return 404; use the current route names `/collections` and `/corporate`.

The live homepage already uses the approved headline, but its current nav points About to `/about` and its primary button says “Send an Inquiry.” Its live Meet Andy copy contains “circled the globe many times,” a Mexico City chef anecdote, and a Taj Palace sunrise-room anecdote. Those details are not corroborated by the current About source. The integrated draft now uses the verified travel details from `pages/about.html` and includes the approved “No call centers. No templates. Just great planning.” line.

The live internal route `/corporate#withai` is valid; the live Group Travel page contains the `withai` anchor. Stay Edits is currently `/collections`; `/stay-edits` is not published.

## Live quality baseline

- Chromium 158 responsive run: document width matched the 320, 390, 768, 1280, and 1440 CSS-pixel viewports; no horizontal overflow was observed. The live mobile menu opened and closed; its links include `/about`, `/bespoke`, `/corporate`, `/collections`, and `/contact`.
- Loaded image checks found zero broken images. The CST disclosure appeared once on each sampled page. Captured live homepage console/runtime errors: zero.
- Lighthouse 13.6.0 mobile: Performance 57, Accessibility 96, Best Practices 100, SEO 100; LCP 11.5 s, FCP 2.9 s, TBT 460 ms, CLS 0.04. The LCP image is served from a mutable raw GitHub URL; Lighthouse estimated 795 KiB of image-delivery savings and 323 KiB of unused JavaScript.
- Lighthouse 13.6.0 desktop: Performance 85, Accessibility 96, Best Practices 100, SEO 100; LCP 2.4 s, FCP 1.0 s, TBT 50 ms, CLS 0.006. Image-delivery estimated savings: 839 KiB; unused JavaScript: 313 KiB.
- axe-core 4.14.1 on eight live pages at 390 CSS px found serious color-contrast violations on all eight pages. Homepage findings include the hero/service text and multiple controls; the shared footer cue fails at 4.09:1. Contact and Collections also have privacy-link distinction/contrast findings. See the machine-readable evidence files.

## Release blockers

1. The Squarespace app connector now returns `UNAUTHORIZED` / `TRIGGER_REAUTHENTICATION`; the browser access host is unavailable. No Squarespace writes or publication have occurred.
2. The existing live homepage Code Block is not source-matched to root `pages/home.html`; do not paste a whole-file replacement until the live block and native shell are reconciled.
3. Travel Book and advisor request routes are not live. The local trade-facing advisor portal has no source-level access control; do not publish it or its PDFs until Squarespace native page/file protection is configured and unauthenticated access is tested.
4. The live mobile performance and contrast findings remain unresolved because their live Code Block source could not be safely mapped from the working tree.

## Evidence locations

- Current public homepage HTML backup: [`evidence/live-home-before-2026-12-01.html.gz`](evidence/live-home-before-2026-12-01.html.gz), SHA-256 of decompressed HTML `7D131F2F…8488DB4A5`. An uncompressed working copy is retained locally.
- Before-change live screenshots and draft screenshots: [`screenshots/`](screenshots/).
- Condensed Lighthouse summaries, axe, and internal-link evidence: [`evidence/`](evidence/).
- Product/design decisions: [`WEBSITE_MASTER_BRIEF.md`](WEBSITE_MASTER_BRIEF.md), [`HOMEPAGE_REDESIGN.md`](HOMEPAGE_REDESIGN.md), and [`../notes/HOME_INTEGRATED_DESIGN_CONTRACT.md`](../../notes/HOME_INTEGRATED_DESIGN_CONTRACT.md).
