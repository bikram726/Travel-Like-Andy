# Travel Like Andy — Motion and Squarespace Architecture

**Reviewed:** 2026-12-01
**Scope:** Homepage and About page, Squarespace 7.1, current local source and published route evidence.

## Architecture decision

Keep the site on Squarespace 7.1. Each custom page is delivered as one HTML-mode Code Block containing its markup, page-scoped CSS, and any page behavior. Use CSS for the homepage’s small interaction motions. Do not add a JavaScript animation framework, React app, or a second host for these effects.

Keep motion styles inside the homepage Code Block, under a unique page prefix such as `.tla-home-draft`. Keep site chrome in the existing Squarespace Custom CSS and footer/header injections. The homepage does not need motion JavaScript: image hover scale, button feedback, and arrow movement can be expressed as CSS transitions, with a reduced-motion override. Keep content visible by default; avoid scroll-reveal code that can leave a blank page when scripts do not run.

## Request-to-render path

```mermaid
flowchart TD
  Visitor --> Squarespace[Squarespace 7.1 page and Fluid Engine]
  Squarespace --> NativeNav[Squarespace-managed navigation]
  Squarespace --> CodeBlock[Centered HTML Code Block]
  CodeBlock --> Markup[Approved Home page source in pages/]
  CodeBlock --> PageCSS[Page-scoped CSS and motion]
  CodeBlock --> PageJS[Existing page behavior, only when needed]
  CustomCSS[Design > Custom CSS] --> Chrome[Header, menu, page chrome]
  HeaderInjection[Header Code Injection] --> StructuredData[Referrer metadata and JSON-LD]
  FooterInjection[Footer Code Injection] --> Footer[Shared footer and legal disclosures]
  FooterInjection --> Measurements[Viewport and header measurements]
  Assets[Squarespace CDN or approved image URL] --> CodeBlock
```

## Current architecture findings

| Concern | Current implementation | Release implication |
|---|---|---|
| Production renderer | Squarespace 7.1 pages and Fluid Engine; the repository holds paste-ready source, not a deployed web app. | A GitHub push alone does not update the public site. |
| Homepage source | `pages/home.html` is a self-contained page block with its own `.tla-ed-wrap tla-home-wrap`, CSS, image sources, and one inline script. It is a substantially modified working file. | Preserve it during reconciliation. Compare its contents with the live Home Code Block before replacing anything. |
| Integrated draft | `pages/home-integrated-draft.html` is a separate self-contained block using `.tla-home-draft`. It has inline CSS and no JavaScript. | It is a review draft, not proof of live Squarespace rendering and not yet the approved production source. |
| About source | `pages/about.html` is a separate self-contained block with `.tla-ed-wrap tla-about-wrap`, its own CSS and an inline script. It includes first-person story content and several Andy photographs. | The About content can be integrated into Home, but the existing About source and route should be preserved until the navigation and redirect decision is resolved. |
| Global CSS | `pages/global-custom-css.css` is intended for **Design → Custom CSS**. It styles Squarespace’s native header, menu, page-section spacing, focus ring, and global smooth scrolling/reduced-motion behavior. | Keep homepage-only animation rules out of this file. This global file currently includes older teal/coral/ivory and Inter tokens. |
| Header injection | `pages/header-injection.html` is for **Settings → Advanced → Code Injection → Header**. It currently contains referrer metadata and JSON-LD for the Travel Agency and Andy. It does not generate the site navigation. | Navigation labels, order, and destinations are controlled in Squarespace; its appearance is styled by Custom CSS. |
| Footer injection | `pages/footer-content.html` is for **Settings → Advanced → Code Injection → Footer**. It renders the shared footer, required seller-of-travel disclosures, and a small script that measures viewport/header dimensions. | Keep the legal text intact. The footer script sets `--tla-viewport-width` and `--tla-header-height`; full-width page blocks use the viewport variable to avoid scrollbar-width drift. |
| Existing page JavaScript | Home and About each contain an inline script block with local-preview route handling and shared page behaviors, including form/email handling. Footer injection separately owns viewport/header measurements. | Do not mix motion behavior into form code or the global measurement script. Do not copy keys or credentials into new documentation or code. |
| Fonts | The existing `pages/home.html` and global CSS import Cormorant Garamond and Inter. The integrated draft imports Cormorant Garamond and Source Sans 3, matching the repository’s stated web brand rules. | Resolve this current/local mismatch before release. The font imports are external Google Fonts requests, not self-hosted assets. |
| Images | The draft’s hero uses the tracked `assets/photos/leisure-koh-yao-noi-longtail-boat.jpg` through a mutable GitHub branch URL. The file is a 1,431 × 1,073 JPEG, 358,072 bytes. Existing page sources also use Squarespace CDN images and embedded WebP data URLs. | The hero file is a moderate-size JPEG with intrinsic dimensions, but the draft has no responsive `srcset`; the GitHub branch URL is not an ideal long-term production asset URL. Prefer an approved Squarespace CDN URL or a stable, pinned public asset, and confirm the crop on-device. |
| Framework/build | No website React application or website build pipeline is used for these pages. | CSS transitions are the smallest compatible motion implementation; add no runtime dependency. |

## Motion implementation plan

| Effect | Where it belongs | Implementation |
|---|---|---|
| Hero photo movement | Homepage Code Block `<style>` | Gentle hover transform for pointer users; image remains static and visible at first render. |
| Primary CTA feedback | Homepage Code Block `<style>` | Short color/border/position transition with a visible focus outline. |
| Service-row arrow feedback | Homepage Code Block `<style>` | Small horizontal transform on hover and keyboard focus. |
| Anchor navigation | Existing global behavior plus homepage `#meet-andy` link | Use the existing smooth-scroll rule; global Custom CSS already switches it off under `prefers-reduced-motion`. Check the fixed header offset on the published page. |
| Scroll reveal, carousel, parallax, or auto-play | Not planned | These add complexity, hide content during Squarespace/editor hydration, and are not needed for the editorial brief. |

The draft currently keeps all content visible, scopes motion to `.tla-home-draft`, and suppresses transitions for `prefers-reduced-motion: reduce`. If later evidence requires JavaScript motion, keep it small and page-scoped in the homepage block, initialize only after a feature check, preserve a visible no-script state, and do not reuse the form script for animation.

## Squarespace-controlled vs repository-controlled

- **Squarespace controls:** live page creation and slugs; native header/navigation labels and ordering; Fluid Engine section and Code Block placement; Code Block save/publish; site settings and Code Injection storage.
- **Repository controls:** proposed full-block page content under `pages/`; the Custom CSS source file; header/footer injection source files; tracked photo assets; architecture/design notes.
- **Not synchronized automatically:** editing or pushing repository files does not sync them to Squarespace. The current live Code Block must be inspected before a complete block replacement.

Per the approved homepage direction, the native **About Andy** navigation item should target `/#meet-andy`. Preserve the existing `/about` route or set a Squarespace redirect to the integrated story. This navigation and redirect work must be done in Squarespace; the page Code Block cannot change the native navigation. Keep Travel Advisor Resources genuinely protected and outside this homepage integration.

## Routes and source inconsistencies

The public sitemap was fetched on 2026-12-01. It lists `/home`, `/corporate`, `/bespoke`, `/about`, `/contact`, `/access-and-care`, `/journal`, `/collections`, and `/privacy-policy`. Direct requests to `/`, `/home`, `/corporate`, `/bespoke`, `/collections`, `/about`, and `/contact` returned HTTP 200. The README still labels some paths as absent or tentative, so its route table is historical in places.

The draft’s links use the verified `/contact`, `/bespoke`, `/corporate`, and `/collections` paths. `/travel-book`, `/destinations`, and `/advisor-resources` did not return successful responses during this check and were not added to the draft. The sitemap still lists `/journal`, although Andy’s current website brief says to remove Journal; this route discrepancy must be handled in Squarespace, not by assuming that the local deletion removed the published page.

Both `/` and `/home` respond successfully, but that alone does not prove they are canonical aliases or that they render identical content. Confirm the Squarespace Home page’s assigned slug and canonical behavior before final release.

## Brand and source mismatches to resolve

`PROJECT_RULES.md` specifies Midnight `#05070B`, Gold `#D4AF37`, Sandstone `#F5F2EB`, Source Sans 3, and Cormorant Garamond. `pages/global-custom-css.css` and the older page blocks still define/use teal, coral, ivory, and Inter. The integrated draft follows the project-rule palette and font pairing locally, but global header styling will retain its current colors until deliberately reconciled. Do not silently change all site chrome as part of a homepage motion pass.

The live site and modified local page files are separate states. The current Home Code Block and navigation have not been compared to the proposed integrated draft in Squarespace, and the existing About route remains in the live sitemap.

## Publication and verification procedure

1. Inspect the current published Home Code Block and preserve the working copy before making changes.
2. Resolve the canonical Home slug, About navigation behavior, global color/font mismatch, and hero image host.
3. Replace only the intended Home Code Block with the reviewed full-block source, with the block horizontally centered in Fluid Engine.
4. Save through Squarespace. Do not diagnose a blank editor block as a broken page: embedded scripts may be disabled in the editor.
5. Inspect the public page in a private browser window at desktop and mobile widths. Verify actual image loading/crop, heading and CTA position, no horizontal overflow, fixed-header anchor position, focus states, reduced motion, and all routes.
6. Recheck the public page after publishing and compare it with the approved source. Preserve the legal footer disclosures.

The repository contains extensive unrelated uncommitted changes, including app files. Do not reset, clean, or stage unrelated work during a website release.
