# Homepage Redesign

## Approved experience

The homepage combines the essential About Andy introduction with the main service overview. The first screen leads with **“Travel, conducted around you.”**, a brief listen-first promise, **Plan My Trip** (`/contact`), **Meet Andy** (`#meet-andy`), and Andy's real Thailand travel photograph.

After the hero, show three simple service paths:

1. Private Journeys → `/bespoke`
2. Group Travel → `/corporate`
3. Andy's Stay Edits → `/collections`

Continue with Andy's concise factual story, a restrained destination inspiration list, and a closing Plan My Trip CTA. The page should feel editorial and personal, not like a generic booking platform.

## Layout and visual rules

- Use the established midnight, gold, and sandstone palette with Cormorant Garamond and Source Sans 3.
- Use authentic, approved photography and provide intrinsic dimensions and descriptive alt text.
- Keep desktop text measures readable; stack the hero, service rows, and story naturally on small screens.
- Keep CTAs obvious and keyboard accessible. The global About navigation should use `/#meet-andy`; preserve `/about` or redirect it.
- Keep Travel Advisor Resources behind its existing protection.

## Source and release state

The review source is [`pages/home-integrated-draft.html`](../../pages/home-integrated-draft.html), with its rationale in [`notes/HOME_INTEGRATED_DESIGN_CONTRACT.md`](../../notes/HOME_INTEGRATED_DESIGN_CONTRACT.md). The current `pages/home.html` is an independently modified working source and must not be overwritten until it has been compared with the live Squarespace Code Block and backed up. The draft is not evidence of live publication.

Keep the production Code Block source in root `pages/`: Squarespace consumes those files directly. Do not move or duplicate them into the nested `sites/travellikeandy-demo` repository, which contains a different demo/app tree.
