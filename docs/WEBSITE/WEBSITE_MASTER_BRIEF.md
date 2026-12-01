# Travel Like Andy Website Master Brief

## Purpose

Present Andy as a personal travel advisor, explain the services clearly, and turn interested visitors into travel inquiries. This is the website scope; AndyGo and the mobile app are out of scope.

## Brand and audience

- Audience: primarily U.S.-based travelers who value thoughtful, personal trip planning.
- Headline: **Travel, conducted around you.**
- Andy listens first and shapes each trip around the traveler's interests, pace, and people.
- Palette: Midnight `#05070B`, Gold `#D4AF37`, Sandstone `#F5F2EB`.
- Type: Cormorant Garamond headings and Source Sans 3 body.
- Tone: personal, editorial, calm, specific, and fact-based. Avoid generic luxury language and unsupported claims.

## Site architecture

The production site is Squarespace 7.1. Root `pages/*.html` are complete HTML Code Block sources; `pages/global-custom-css.css` and the header/footer injection files map to Squarespace site settings. GitHub is not a deployment pipeline. The nested `sites/travellikeandy-demo` directory is a separate repository and must remain untouched because it contains the demo/app deployment tree.

## Key routes

| Purpose | Route |
| --- | --- |
| Home | `/` |
| Private Journeys | `/bespoke` |
| Group Travel | `/corporate` |
| Andy's Stay Edits | `/collections` |
| Plan My Trip | `/contact` |
| Meet Andy story | `/#meet-andy` |

Keep `/about` available or redirect it to the integrated homepage story. Keep Travel Advisor Resources protected. Preserve native site navigation, the legal footer, existing contact behavior, and any working integrations.

## Content and design rules

- Use Andy's approved photography. Do not use generated or generic replacement travel photography when suitable real assets exist.
- Do not invent testimonials, ratings, client counts, booking numbers, credentials, or outcomes.
- Keep the homepage sections in this order: hero, three service paths, Meet Andy, destination inspiration, closing inquiry CTA.
- Use subtle CSS transitions only where they improve feedback. Respect `prefers-reduced-motion`; keep page content visible without JavaScript.
- Keep app/AndyGo changes out of scope.

## Release rule

Source changes, GitHub pushes, Squarespace publication, and public-site verification are separate states. Report each accurately. Before production replacement, preserve the current live content, nav, and footer; publish through Squarespace; then verify the public desktop and mobile pages.

For current status and evidence, see [the motion implementation report](MOTION_IMPLEMENTATION_REPORT.md).
