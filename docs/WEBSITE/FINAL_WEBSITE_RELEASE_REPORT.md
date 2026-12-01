# Travel Like Andy Website Release Report

**Release status:** **NOT RELEASED — HOLD**
**Audit date:** 2026-12-01
**Target:** <https://www.travellikeandy.com>

## Release summary

The approved integrated homepage has been improved locally and verified at five CSS viewport widths. The current live Squarespace website was audited and backed up before editing. It has not been changed: the Squarespace connection requires reauthentication, the browser automation host is unavailable, and the live homepage Code Block does not match the repository's existing `pages/home.html` source.

The website-only preparation package was pushed to GitHub in commit `7d1a06f` on `claude/quirky-ritchie-z102u6`; optimized hero derivatives followed in `7b8290b`. No app/demo files were included. This push is not a Squarespace publication.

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

**No publication, new Squarespace site, domain change, or app change is claimed.**
