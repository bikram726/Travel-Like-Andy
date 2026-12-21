# Travel Like Andy Website Release Report

## Phase 3A · Verified live

**Published and verified** the [Privacy Policy](https://www.travellikeandy.com/privacy-policy) spacing fix. Phases 1 and 2 remain verified. No policy copy, date, navigation, global CSS or other page changed in Phase 3A. Contact and Groups remain pending. See [QA evidence](QA_REPORT.md).

## 19 December 2026 · Phase 1 publication update

**Verified live** on [Collections](https://www.travellikeandy.com/collections#fq). The parallel browser extension published the priority form correction. A fresh signed-out fetch matched the reviewed patch after HTML and whitespace normalization. Six browser checks passed at 390, 768 and 1440 px with scripts enabled and disabled. The remaining deployment has not been published. The signup correction protects an existing feature, so the feature counts remain 13/16 local and 9/16 live. The previous report below describes the pre-publication state.

## 19 December 2026 · Current release decision

**13 of 16 local outcomes (81.25%). Nine of 16 published and verified (56.25%).** This uses the master plan’s equally weighted outcomes. The added local outcome is Journal. The native navigation portion of item 8, the approved PDF in item 10 and the protected library in item 12 remain open. Approval gates also apply to completed prototypes. No Squarespace content was saved or published.

Implementation commit 4bef861bf13034e3d9bc96fa097b675795bd19e3 was verified on origin/claude/quirky-ritchie-z102u6. All 19 current page and shared sources in the reconciliation set match GitHub. The original 20th entry was the redundant unpublished stay-edits.html draft, archived locally. The separate alternate Home draft remains untouched. See git show --stat 4bef861 for the complete implementation list.

| Surface | Reviewed work and current status |
|---|---|
| Home | Preserved cinematic release, three inquiries and keyboard Meet Andy. Linked the existing Stay Edits row and added responsive portrait sources. Live film confirmed, new link pending. |
| About | Repaired responsive frames and photography. Kept the story, planning action and hub link. No dead gallery action. |
| Bespoke, Access & Care, Journal | Preserved public copy and service paths. Seven keyboard summaries, care CTA and off-menu Journal checked. |
| Groups | Preserved gallery and six contextual actions. Added hosted priority form, proposal and itinerary at /corporate#withai. The tour alias points to the same journey. Production still hosts the signup on Collections. |
| Collections | Single hub, FQ definition, filters, priority link and advisor path. Native menu and live hosted-offer migration pending. |
| Hotel destinations and Eastin Tan | Chiang Mai browser, room notes, FQ rationale, inquiry and request for the client edition. No document download. Both routes currently 404. |
| Contact, advisor request, Privacy | Contextual prefill, guarded POST submissions, retry and smaller tab draft. Public advisor request awaits manual-review approval and recipient test. Privacy text needs owner review. |
| Travel Book and destinations | Prepared gallery, viewer and guides. The local gallery register in output/visual-review/gallery covers 31 photographs and 16 provisional selections. Rights, captions and hosting require approval. Keep both off-menu and unpublished. |
| Shared layout and lock | Preserved disclosure wording, fixed footer contrast, updated lock navigation and added a pause control. No global editor changes. |
| Builder and tests | Isolated public exports and mock preview. Current deployment candidates and prior copies stay outside Git. |

See [QA](QA_REPORT.md), [review](CODE_REVIEW_REPORT.md), [security](SECURITY_REPORT.md) and [deployment](SQUARESPACE_DEPLOYMENT.md). Open %LOCALAPPDATA%/TravelLikeAndy/2026-12-19/review.html for before and after images. Sources, screenshots and response captures are distinct from editor backups.

Andy still needs to confirm inquiry routing and test permission, privacy and retention wording, trip terms, hotel claims including the draft 93/100, photograph rights, client PDF version, advisor workflow, FQ redirect, menu and search copy. Hold the supplemental studio credit and further properties. Release requires a signed-in source comparison and explicit approval. Mobile performance remains below target. No app work.

## Earlier record

**Current release status — integrated homepage published and verified on December 1, 2026.**

The existing Home navigation link opens the redesigned public homepage at <https://www.travellikeandy.com/>. Signed-out requests to both `/` and `/home` returned HTTP 200. Their homepage markup and scoped CSS matched the saved staging copy. Each had one primary heading and one Meet Andy target.

The public title, description metadata, canonical URL, Open Graph tags, Twitter tags, and header navigation links matched the pre-release snapshot. The staging duplicate at `/home-1` returned HTTP 404 to signed-out visitors. The release changed the Home Code Block only. The original editor source is saved locally in `output/home-pr2-release/original-editor-code-block.html`.

All four destination pages returned HTTP 200. The supplied Stay Edits link still opens hosted group departures at `/collections`. The pre-release audit and historical hold decision follow.

## Pre-release record

**Audit date:** 2026-12-01
**Target:** <https://www.travellikeandy.com>

## Release summary

The approved integrated homepage has been improved locally and verified at five CSS viewport widths. The current live Squarespace website was audited and backed up before editing. It has not been changed: the Squarespace connection requires reauthentication, the browser automation host is unavailable, and the live homepage Code Block does not match the repository's existing `pages/home.html` source.

The website-only preparation package was pushed to GitHub on `claude/quirky-ritchie-z102u6`; the latest recorded commit is `7c5593a`. No app/demo files were included in those commits. This push is not a Squarespace publication. The current working tree contains substantial additional uncommitted website and app changes, which have not been staged or pushed.

## Implemented locally

- Integrated homepage draft with the approved headline, Plan My Trip action, three service routes, Meet Andy anchor, destination inspiration, and closing inquiry action.
- Replaced unsupported anecdotes in the draft with facts supported by the current About page.
- Added a local preview width override; verified no horizontal overflow at 320, 390, 768, 1280, and 1440 CSS px.
- Added three metadata-free, responsive WebP derivatives of Andy's authentic hero photo; the largest is 79% smaller than the original JPEG. WebP sources are commit-pinned, with the original JPEG as fallback.
- Added architecture, audit, code review, security, QA, asset, tool evaluation, handoff, and release documentation.

## Live baseline

- Eight sampled pages returned HTTP 200. Twenty unique same-site links were checked; `/travel-book` and `/advisor-resources` returned 404.
- The homepage already has the approved headline, but About still points to `/about`, and the primary nav CTA still says “Send an Inquiry.” The homepage copy includes details that are not corroborated by the current About source.
- Lighthouse 13.6.0 mobile: Performance 57, Accessibility 96, Best Practices 100, SEO 100; LCP 11.5 s. Desktop: 85, 96, 100, 100; LCP 2.4 s.
- axe-core 4.14.1 found contrast violations on all eight audited live pages.
- The local advisor portal has trade-facing content without source-level access control. It and its PDFs were not included in this release.

## Figma and Flow Studio

No Figma file was created: the connected account previously returned a View seat and rejected new-file creation. Implementation-ready design and motion specs remain in this repository. No Flow Studio assets were generated because the authentic existing photograph already serves the design and generated variants would require separate identity/usage approval.

## Backup and rollback

Current public homepage HTML backup: [`evidence/live-home-before-2026-12-01.html.gz`](evidence/live-home-before-2026-12-01.html.gz). SHA-256 of decompressed HTML: `7D131F2FED38CFBBE1F8E067410CD9B8846B121169DB27E1A7C84C8488DB4A5`. An uncompressed working copy is retained locally.

After Squarespace access is restored, retain copies of the current Home Code Block, navigation, footer, and injections. If publishing regresses the site, restore the saved Home Code Block and prior native settings, save, and confirm the public homepage and links.

## Required before release

1. Reauthenticate the Squarespace connector and open the existing Travel Like Andy site.
2. Compare and back up the live Code Block and native shell; reconcile it with the local draft.
3. Correct live story copy, About navigation, primary CTA label, missing routes, contrast, and mobile image delivery.
4. Configure and verify server-enforced advisor page/file access before publishing any advisor content.
5. Preview and test the integrated Code Block on the existing Squarespace site, then publish and rerun live route, image, console, keyboard, reduced-motion, axe, Lighthouse, and form checks.

## Current worktree gate

The uncommitted page sources now use the approved homepage headline/supporting copy, `#meet-andy` target, navigation targets, Cormorant Garamond + Source Sans 3, and midnight/gold/sandstone tokens. Local homepage wrapper checks at 320/390/768/1280/1440 CSS px found no document horizontal overflow, one homepage `h1`, and a loaded hero image. A 12-page local axe scan at mobile and desktop widths found 0 violations (24 cases; 470 passes; 20 incomplete checks); it does not replace live Squarespace validation. The About triptych was additionally rendered at 390/1440; all images decoded, and a mobile single-column fix removed its orphaned third card. Homepage screenshots are in `screenshots/home-current-390.png` and `screenshots/home-current-1440.png`. The Squarespace native navigation and live Code Block remain unchanged. The footer still links to live 404 routes (`/travel-book`, `/destinations`, `/advisor-resources`); advisor access is unverified. Several page files still contain base64 images, and no live performance result has been measured for this worktree.

**No publication, new Squarespace site, domain change, or app change is claimed.**

## Phase 4 review · 2026-12-20

Phase 4 passed local preview tests. No publication. Advisor resources, Stay Edit destinations, Eastin Tan, Travel Book and destinations still returned 404. Keep restricted material private.

## Phase 4 published · 2026-12-20

Phase 4 v3 published and verified on all three public pages at seven widths. Source baseline efaad07. Evidence in the local Downloads archive Travel-Like-Andy-Phase-4-v3-Live-2026-12-20.zip. Delivery to the inbox remains untested.

## Phase 5 published · 2026-12-20

All five pages published and verified. Navigation uses Andy’s Stay Edits at /collections. Evidence in Downloads/Travel-Like-Andy-Phase-5-Live.zip.
