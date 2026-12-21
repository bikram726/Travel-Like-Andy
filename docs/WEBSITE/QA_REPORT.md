# Website QA Report

## Phase 3A · Verified live

Signed-out Chrome showed title clearance of 41, 41, 25, 23, 22, 21 and 18 px respectively at 320, 390, 768, 1024, 1280, 1440 and 1920 px after publication. The effective date was visible, the block centered, and overflow zero at all widths. Keyboard focus moved between links and scrolling passed. Text and links matched the before capture, including eight section headings. Rechecked one matching footer and absence of unintended style injection on Home, About, Groups, Collections and Contact. Collections retained POST and its fallback. Local evidence is in Downloads/Travel-Like-Andy-Phase-3A-Live.zip.

## 19 December 2026 · Phase 1 publication update

A fresh audit matched the original Collections block against the supplied rollback before the extension saved the patch. The replacement then matched the reviewed candidate after DOM normalization. Live desktop, tablet and phone checks passed with JavaScript on and off. The Contact fallback appeared only with scripts off. The published HTML passed a separate isolated rejection, duplicate, retry and success test. No real inquiry was sent. The reported Brave chunk error did not recur during the clean Chrome check.

Rechecked both package manifests, rollback checksums, all 14 local pages and shared blocks. Eight deployment candidates were temporarily rendered in public page layouts at 390, 768 and 1440. All 24 checks passed for centering, overflow, H1, image loading, footer count and applicable visible POST forms. Exercised 17 unique inquiry URLs. Live policy H1 text overlapped the fixed header. With the scoped CSS correction, clearance at 320, 390, 768, 1024, 1280, 1440 and 1920 px was 41, 41, 25, 23, 22, 21 and 18 px. Zero overflow. Evidence is local in the publication subdirectory.

## 19 December 2026 · Website release review

Chrome tested 14 page bodies and the lock component at 320, 390, 768, 1024, 1280, 1440 and 1920 CSS pixels. All 105 checks passed for horizontal overflow and image decoding. No page exceptions or console errors in the isolated harness. Each page had one H1. The lock component belongs within the native screen. scripts/audit_browser.js ran at all sizes. Axe WCAG A/AA checks at 390, 768 and 1440 yielded zero violations in 45 layouts. The isolated test intercepts external requests. Screen readers, real devices and post-save behavior remain unverified.

Public Fluid Engine HTML with temporary in-browser block substitutions was checked at 390, 768 and 1440. New unpublished bodies used the Collections shell. Measured centers were within one pixel. A mobile screenshot exposed header overlap despite correct horizontal measurements. After correction, Stay Edits and the About and Contact breadcrumbs clear the header. Privacy is a native HTML text block, so it needs separate editor comparison. This exercise did not test an editor save.

- Keyboard Meet Andy, deferred source, playback, end and replay passed. Film duration measured 17.83 s. Seven Bespoke summaries, Stay Edits filters, Groups gallery navigation, Escape and focus return passed. Travel Book displayed 31 cards with category counts 8, 6, 4, 5, 4 and 4. Swipe and keyboard dismissal passed.
- Mocked browser submissions covered required fields, invalid email, rapid double submit, rejection, accelerated timeout, retry, success, draft minimization, clearing and disabled scripts. No observed URL changes. The configured candidates and temporary hosted-interest patch also passed mocked rejection, retry and duplicate checks. Inbox receipt untested.
- python replacement/check.py ran two clean builds and exports with identical bytes and unchanged inputs. Internal routes, fragments, duplicate IDs, image attributes, JSON-LD, inline Node syntax and handler parity passed. html5lib fragment and tinycss2 parsing found no remaining reported errors. Loopback route tests included denial of portal and download paths. scripts/audit_site.py recorded 15 public responses.
- Live Home Lighthouse medians from three runs each. Mobile performance 71, desktop 91, accessibility 96, best practices 100 and SEO 100. Mobile LCP 2.97 s, CLS 0, 1.75 MB. Desktop LCP 1.43 s, CLS 0.001, 1.74 MB. Mobile missed 90. The existing portrait cost 509 KB. The verified local responsive source offers a 66 KB 500-pixel version and 199 KB 1000-pixel version. Remeasure after publication.
- Evidence lives outside Git under %LOCALAPPDATA%/TravelLikeAndy/2026-12-19. Open review.html for 45 before and 45 after images plus Fluid Engine captures. Journal baseline uses the tracked original. See public.json, inventory/http-inventory.json, after-qa, fluid*.json and Lighthouse JSON. The live Groups empty lightbox image is counted in the live check and corrected locally.

## Earlier record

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

The About page source was also rendered locally at 390 CSS px. All three triptych photos decoded successfully (natural widths 1430, 720, and 1431 px), and the document had no horizontal overflow. This check exposed a two-column mobile layout with an orphaned third card; `pages/about.html` now switches the cards to one column at 680 px. The final CSS grid computed to one 335 px column and the cards aligned at the same x position. Desktop About rendering at 1440 px showed all three photos in one row. These are source-wrapper checks, not live Squarespace checks.

## Accessibility and performance

- axe-core 4.14.1 mobile run against the eight live pages reported serious contrast violations on all pages; individual nodes are in [`evidence/axe-live-sitemap.json`](evidence/axe-live-sitemap.json). This is an automated scan, not a WCAG conformance claim.
- A separate local-source axe-core 4.14.1 run covered 12 public-facing page sources at 390 and 1440 CSS px (24 cases): 0 automated violations, 470 passes, and 20 incomplete/manual review items. Evidence: [`evidence/axe-local-source-2026-12-01.json`](evidence/axe-local-source-2026-12-01.json). It predates the final About-only grid breakpoint tweak below and is not a full-page Squarespace scan or WCAG conformance claim.
- Lighthouse 13.6.0 live baseline: mobile scores Performance 57, Accessibility 96, Best Practices 100, SEO 100; desktop scores 85, 96, 100, 100. Condensed structured results are in `evidence/`.
- No manual screen-reader test, WebKit/Safari run, real-device touch test, contact form submission, or Squarespace editor preview was completed.

## Release gate

**HOLD.** Reauthenticate Squarespace, back up the current Code Block and native shell, reconcile the `tlah-*` live markup with local source, fix live contrast/performance/broken routes, configure native advisor protection, publish the approved integrated homepage, then repeat the browser and accessibility checks on the public site.

## Current uncommitted homepage source check

After updating the page source to the approved color and font tokens, the local homepage was rendered in Chromium 158 with DevTools Protocol viewport emulation and a wrapper supplying the viewport metadata Squarespace normally provides.

| CSS width | `innerWidth` | document `scrollWidth` | `h1` count | hero image |
| ---: | ---: | ---: | ---: | --- |
| 320 | 320 | 320 | 1 | Loaded |
| 390 | 390 | 390 | 1 | Loaded |
| 768 | 768 | 753 | 1 | Loaded |
| 1280 | 1280 | 1265 | 1 | Loaded |
| 1440 | 1440 | 1425 | 1 | Loaded |

The 15 px desktop/tablet difference is the classic scrollbar: `scrollWidth` equaled `clientWidth` at each tested size. Local screenshots are [`home-current-390.png`](screenshots/home-current-390.png) and [`home-current-1440.png`](screenshots/home-current-1440.png). This local wrapper result does not verify the Squarespace page shell, native navigation, forms, or full-page accessibility.

## Phase 4 review · 2026-12-20

All 14 interim Contact and Groups previews passed the project contrast, overflow and image checks in Chrome at 320, 390, 768, 1024, 1280, 1440 and 1920 px. Mobile menu checked at 390. Mocked submission tests passed.

## Phase 4 published · 2026-12-20

Checked all three live pages at 320, 390, 768, 1024, 1280, 1440 and 1920 px. No horizontal overflow. Settled Privacy heading clearance was 18 to 41 px. Contact and Groups each had one visible POST form and one legal footer. Mobile navigation, both Groups anchors and keyboard gallery checks passed. Outbound submissions were blocked.

## Phase 5 published · 2026-12-20

Verified five live routes at 320, 390, 768, 1024, 1280, 1440 and 1920 px. One H1 and legal footer each, no horizontal overflow, images loaded. At 390 and 1440 the FQ redirect cleared the header, filters returned 1, 3 and 4 cards and film playback started by keyboard. Mobile navigation opened.
