# Squarespace 7.1 Deployment

## Phase 3A · Verified live

The earlier proposed global CSS append is superseded. The tested rule from ec74272 is installed only under Privacy Policy → Page Settings → Advanced → Page Header Code Injection. Do not duplicate it in sitewide CSS. For rollback remove only that style block, preserving any later additions. The previous injection was empty. Native layout was unchanged.

## 19 December 2026 · Phase 1 publication update

Step 4's Collections-only patch is already verified live. Do not reapply it. Capture the patched editor source before a later hub replacement. For the privacy layout change append only the final scoped Privacy Policy rule in pages/global-custom-css.css to the current native CSS after comparison and approval. Keep the native policy text unchanged pending wording confirmation. The original deployment ZIP is unchanged.

## 19 December 2026 · Current release decision

**Hold for explicit approval.** The admin connection identifies www.travellikeandy.com. The browser host could not open a signed-in editor. Public HTML captures are comparison material only. Never restore an entire response as a Code Block. No editor rollback has been verified.

1. In the authenticated Squarespace 7.1 editor choose the site whose public domain is www.travellikeandy.com. Confirm the domain in settings, compare both published and disabled versions and capture page IDs, slugs, navigation, SEO, mappings, permissions, section positions, global CSS, both injections and the original block source. Keep dated private copies and hashes. Compare with inventory/sha256.txt and current public responses. Stop on newer edits and merge them first. Verify native restore steps.
2. Review the exact local candidates in %LOCALAPPDATA%/TravelLikeAndy/2026-12-19/Squarespace against sha256.txt. Request approval for the reviewed versions. The Git versions intentionally omit form routing. Do not paste a blank routing value over a working integration.
3. Only after approval, open the existing Code Block, choose HTML, leave display-source off and replace its entire contents with one block. Scripts may not run inside the editor. Never delete an apparently blank block. Center the block horizontally within Fluid Engine at both breakpoints. Check its midpoint against the viewport within one pixel. Preview signed out after each approved save at 390, 768 and 1440 including the mobile menu, footer and sticky header.
4. First use 00-collections-priority-only.html on /collections while the older hosted offer remains. Compare against the editor because this patch was reconstructed from public markup. Verify POST, disabled-script contact fallback and retry. Compare footer-content.html against the shared footer injection, retain one legal notice, the viewport script and unrelated integrations. Leave the native header, global CSS and lock settings alone unless separately reviewed.
5. Review privacy-policy.html against the native /privacy-policy text, retaining its effective date only if approved. Preserve the native block unless a separately approved conversion is necessary. Apply contact-before-advisor.html to /contact. Verify seven Bespoke topics and hotel context. Then apply groups.html to /corporate and check #priority-list, #withai, all six inquiries, 14 days and the gallery. Confirm the intended recipient and obtain explicit approval for one synthetic receipt per workflow before any real submission.
6. Create centered, single-block pages for /stay-edit-eastin-tan and /stay-edit-destinations using their matching files. Review as disabled drafts. After clearance, publish them together with collections-before-advisor.html at /collections. Verify the reciprocal links, #fq, #eastin-tan, filters and PDF request. Keep /collections as canonical and label it Andy’s Stay Edits in native navigation. Apply home.html at the existing root and about.html at /about after the hub works. Verify /home canonicalizes to /, the film and fallback play, all three inquiry actions work and portrait frames are uncut.
7. After separate workflow approval publish advisor-resources.html at /advisor-resources. Verify access requests, then replace both temporary variants with contact.html and collections.html. Keep the library and documents offline until the security report's tests pass. Never use Not Linked as access control.
8. Keep /journal off navigation and preserve prior article routes. Keep /leisure pointing to /bespoke. Retain live Bespoke and Access & Care unless a reviewed change is needed. Hold Travel Book, general destinations and separate itinerary or duplicate hub URLs. With approval, map /fabulous-quotient to /collections#fq and /tour-withai to /corporate#withai. Verify that mappings preserve fragments in a fresh browser. Do not remove existing pages until rollback and redirect behavior are demonstrated.
9. After each change check canonical URL, one H1, sharing card, sitemap, search exclusion, consent, legal disclosures and signed-out functionality. On a regression restore incoming links first, then the original affected code and native settings from step 1. Withdraw exposed files at origin immediately. Repeat Home, Contact, Groups, FQ, Journal and disclosure checks.

### Proposed native search fields for Andy’s review

| Path | Title | Description |
|---|---|---|
| / | Travel Like Andy · Personal travel planning | Meet Andy Eisenmann and explore private journeys, hosted departures and firsthand hotel advice. |
| /about | About Andy Eisenmann | See how a career in performance shaped Andy’s approach to travel planning. |
| /corporate | Group travel and hosted departures | Explore retreats, celebrations and the Wisconsin to Thailand itinerary. Ask about future departures. |
| /collections | Andy’s Stay Edits | Browse Andy’s firsthand hotel notes and learn how the Fabulous Quotient works. |
| /stay-edit-destinations | Stay Edits by destination | Find Andy’s hotel notes by place, beginning in Chiang Mai. |
| /stay-edit-eastin-tan | Eastin Tan Chiang Mai · Andy’s Stay Edit | Read Andy’s room notes, who the hotel suits and what to consider before booking. |
| /contact | Plan a trip with Andy | Tell Andy where you want to go and what matters most to you. |
| /advisor-resources | Travel advisor access request | Send your professional contact details to Andy for individual review. |

Use an approved page photograph for each social card. Keep unpublished pages and the advisor request out of search until approved. No index or sitemap changes have been made.

## Earlier record

## Source map

| Repository file | Squarespace destination |
| --- | --- |
| `pages/<page>.html` | Existing page's HTML-mode Code Block |
| `pages/global-custom-css.css` | Design → Custom CSS |
| `pages/header-injection.html` | Settings → Advanced → Code Injection → Header |
| `pages/footer-content.html` | Settings → Advanced → Code Injection → Footer |
| `pages/lock-screen.html` | Settings → Advanced → Code Injection → Lock Page |

Root `pages/` is the canonical paste-ready source. Git push does not publish to Squarespace. Do not edit the nested `sites/travellikeandy-demo` repository; it is a separate app/demo implementation.

## Safe homepage release

1. Confirm access to the correct Squarespace site and the canonical homepage slug.
2. Record and back up the current live Home Code Block, native navigation, and footer/injections.
3. Compare the current live Home Code Block to `pages/home.html` and the integrated draft; retain a rollback copy.
4. Verify the approved copy, routes, hero asset host, legal disclosures, and centered Fluid Engine Code Block placement.
5. Paste only the reviewed homepage Code Block. Do not edit global CSS, header injection, footer injection, or unrelated pages as a side effect.
6. Save and inspect the public page in a private window. Squarespace's editor may suppress inline scripts; an editor placeholder is not proof of a broken public block.
7. Verify desktop, mobile, links, image loading, `#meet-andy`, keyboard focus, reduced motion, footer, and console. Roll back from the preserved block if a serious defect appears.

## Current access status (2026-12-01)

The Squarespace app connection returns `UNAUTHORIZED` with `TRIGGER_REAUTHENTICATION`; the desktop browser access host is unavailable. No Squarespace edits or publication were made. The public site remains available for read-only audits. Reauthenticate the existing Squarespace account, then resume from the backed-up homepage and compare the live `tlah-*` Code Block against the local draft before any replacement.

The public homepage backup and pre-release screenshots are in `docs/WEBSITE/evidence/` and `docs/WEBSITE/screenshots/`. See [`WEBSITE_AUDIT.md`](WEBSITE_AUDIT.md) and [`WEBSITE_HANDOFF.md`](WEBSITE_HANDOFF.md) for the current route, performance, accessibility, and advisor-protection blockers.

## Phase 4 review · 2026-12-20

Use private v3 interim Contact and Groups blocks. Confirm policy wording and effective date and take fresh editor backups before activation. Repository templates have empty routing and future advisor content.

## Phase 4 published · 2026-12-20

Published private v3 interim Contact at /contact and Groups at /corporate after updating /privacy-policy in the classic text block. The effective date is December 20, 2026. Rollback HTML is under %LOCALAPPDATA%/TravelLikeAndy/phase4-20261220. Keep configured files private.

## Phase 5 published · 2026-12-20

Backups under %LOCALAPPDATA%/TravelLikeAndy/phase5-20261220 (.before.html is Home). New pages /stay-edit-eastin-tan and /stay-edit-destinations. Original page and menu titles were Collections. Disabled the empty FQ page and added /fabulous-quotient -> https://www.travellikeandy.com/collections#fq 301. Preserved /leisure -> /bespoke 301.
