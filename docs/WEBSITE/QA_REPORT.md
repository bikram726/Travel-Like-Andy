# Website QA Report

**Date:** 2026-12-01
**Status:** Live baseline verified; redesigned draft not published.

## Live route and browser checks

| Check | Result |
| --- | --- |
| Sitemap pages `/`, `/about`, `/bespoke`, `/corporate`, `/collections`, `/contact`, `/journal`, `/access-and-care` | All HTTP 200 |
| Unique internal links crawled | 20 checked; `/travel-book` and `/advisor-resources` returned 404 |
| Direct additional route checks | `/advisor-portal`, `/destinations`, `/stay-edits`, `/groups` returned 404 |
| Loaded image check | 0 broken images on the live homepage at test time |
| Main headings | One `h1` on each sampled live page |
| Seller-of-travel disclosure | One CST disclosure on each sampled live page |
| Chromium responsive width | 320, 390, 768, 1280, 1440 CSS px; no document horizontal overflow observed |
| Mobile menu | Open/close worked; expected current page links were present; About still points to `/about` |
| Captured homepage JS/runtime errors | 0 |
| Form delivery | Not submitted; delivery/recipient settings remain unverified |

## Draft browser checks

The self-contained draft was rendered using Chrome DevTools Protocol device emulation (Chromium 158). A local wrapper supplied the viewport meta tag that Squarespace normally provides outside a Code Block.

The hero `picture` loaded at every tested width. At device scale 1 it selected the 480px derivative at 320/390/768 and the 768px derivative at 1280/1440; at 390px and device scale 2 it selected the 768px derivative. The original JPEG remains the fallback.

| CSS width | `innerWidth` | document `scrollWidth` | overflowing child elements |
| ---: | ---: | ---: | ---: |
| 320 | 320 | 320 | 0 |
| 390 | 390 | 390 | 0 |
| 768 | 768 | 753 | 0 |
| 1280 | 1280 | 1265 | 0 |
| 1440 | 1440 | 1425 | 0 |

The 15 px difference on desktop/tablet is the classic non-overlay scrollbar; it is not horizontal overflow. Screenshots are in [`screenshots/`](screenshots/). The first keyboard Tab on the local draft focused “Plan My Trip” and showed a solid focus outline. Under `prefers-reduced-motion: reduce`, the hero image transition resolved to `0.01ms`.

## Accessibility and performance

- axe-core 4.14.1 mobile run against the eight live pages reported serious contrast violations on all pages; individual nodes are in [`evidence/axe-live-sitemap.json`](evidence/axe-live-sitemap.json). This is an automated scan, not a WCAG conformance claim.
- axe on the isolated Code Block draft found only `document-title` and `html-has-lang`, which belong to the outer document/Squarespace page shell and are absent in a Code Block fragment. A full-page Squarespace scan is still required after integration.
- Lighthouse 13.6.0 live baseline: mobile scores Performance 57, Accessibility 96, Best Practices 100, SEO 100; desktop scores 85, 96, 100, 100. Condensed structured results are in `evidence/`.
- No manual screen-reader test, WebKit/Safari run, real-device touch test, contact form submission, or Squarespace editor preview was completed.

## Release gate

**HOLD.** Reauthenticate Squarespace, back up the current Code Block and native shell, reconcile the `tlah-*` live markup with local source, fix live contrast/performance/broken routes, configure native advisor protection, publish the approved integrated homepage, then repeat the browser and accessibility checks on the public site.
