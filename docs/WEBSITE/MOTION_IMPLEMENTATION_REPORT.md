# Travel Like Andy Website Motion and Release Report

**Date:** 2026-12-01
**Scope:** Squarespace homepage redesign preparation and release audit. Website only; AndyGo and the mobile app are out of scope.

## Status summary

| Area | Status | Evidence |
| --- | --- | --- |
| Audit and architecture | Completed locally | Root `pages/` contains Squarespace Code Block and injection sources. The nested `sites/travellikeandy-demo` is a separate Git repository with its own dirty demo/app tree. |
| Integrated homepage design | Draft exists; production review not complete | `pages/home-integrated-draft.html` and `notes/HOME_INTEGRATED_DESIGN_CONTRACT.md`. |
| Motion | Draft-level CSS only | Scoped transitions and reduced-motion override in the integrated draft; no JS/library added. |
| Source route corrections | Present in current working files | About/Bespoke link to `/collections`; Groups contains `id="withai"`; integrated draft links to `/bespoke`, `/corporate`, `/collections`, `/contact`, and `#meet-andy`. |
| Figma | Blocked | Existing team folder showed no suitable design file. Figma file creation was rejected with `INVALID_ARGUMENT` for the only returned plan; account seat is View. No Figma URL is available. |
| Squarespace publishing | Blocked | Browser returned “No Permissions” for the supplied config URL; logged-in Squarespace account lacks site access. Connector listed no accessible websites. No production changes were made. |
| Live QA / Lighthouse / axe | Not tested for the new draft | No production preview of the draft was available. Do not treat previous audits as verification of this draft. |
| Dependency changes | None | No website motion/testing package added. |

## Design and motion decisions

The draft follows the approved headline “Travel, conducted around you.”, the approved established palette/type, one integrated Meet Andy story, three service paths, restrained destination inspiration, and a clear Plan My Trip action. Motion remains limited to small hover/focus/image feedback with a reduced-motion override. No autoplay, scroll-jacking, scroll reveal, or animation library was added.

## Repository research

Reviewed official repositories and licensing/release metadata for Motion for React, GSAP, Playwright, PR-Agent, Semgrep, axe-core, and Lighthouse CI. The architecture-fit decision and links are in [OPEN_SOURCE_RESEARCH.md](OPEN_SOURCE_RESEARCH.md). CSS was selected for motion; no dependency was introduced.

## Local files and source state

- Draft: `pages/home-integrated-draft.html`
- Design contract: `notes/HOME_INTEGRATED_DESIGN_CONTRACT.md`
- Architecture: `docs/WEBSITE/MOTION_ARCHITECTURE.md`
- Production Home (`pages/home.html`) and About (`pages/about.html`) are pre-existing modified files and were not replaced by the draft.
- The project already contains extensive unrelated dirty work. Do not clean/reset it or stage unrelated files.
- Canonical Squarespace sources stay in root `pages/`; no files under `app/` or `sites/travellikeandy-demo/` were changed.

## Code review and verification (updated 2026-12-01)

The draft was rendered with Chromium 158 device emulation at 320, 390, 768, 1280, and 1440 CSS px; no horizontal overflow was detected. The first Tab focused the Plan My Trip CTA with a visible outline. With reduced motion enabled, the hero-image transition resolved to `0.01ms`. Draft screenshots are under `screenshots/`.

The live website, not the unpublished draft, was measured by Lighthouse 13.6.0: mobile scores are Performance 57, Accessibility 96, Best Practices 100, SEO 100; desktop scores are 85, 96, 100, 100. Mobile LCP was 11.5 s; desktop LCP 2.4 s. axe-core 4.14.1 reported live contrast violations on the eight audited public pages. Raw results are under `evidence/` and consolidated findings are in [`QA_REPORT.md`](QA_REPORT.md). The draft was also run through axe in an isolated Code Block wrapper; only document title/lang checks failed because those belong to the Squarespace page shell.

The hero-image URL is pinned to commit `3a6bb26cc4a11840acdcef8429e235f32134d2aa`. Its immutable URL returned HTTP 200. These local checks are not proof of rendering or performance inside Squarespace.

## Squarespace and live URL

Target: <https://www.travellikeandy.com>. Squarespace publication and live verification are **blocked** by account permissions, not completed. Before release, gain access through the correct existing account; back up the current live Home Code Block, native navigation, and footer; compare the source; publish the reviewed block; then complete the checklist in [`../ENGINEERING/QA_CHECKLIST.md`](../ENGINEERING/QA_CHECKLIST.md).

## Outstanding

1. Reauthenticate the existing Squarespace account and open the current site in an authorized browser session.
2. Reconcile the integrated draft with the live Home Code Block and native shell before replacement; the current live markup is not source-matched to local `pages/home.html`.
3. Fix live contrast, mobile image delivery, unsupported story copy, About nav target, and 404 links, then verify the Contact path and forms.
4. Confirm server-enforced advisor page/file protection before any advisor resource is published.
5. Preview and test the integrated Code Block on the existing Squarespace site, publish approved homepage changes, and rerun live browser, accessibility, and Lighthouse checks.
