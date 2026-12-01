# Website QA Checklist

## Source checks

- [ ] Review full diff and preserve unrelated dirty files.
- [ ] `git diff --check`; verify links, IDs, headings, image dimensions/URLs, and no secrets.
- [ ] Confirm app/AndyGo and nested demo repo are unchanged.

## Public Squarespace checks

- [ ] Correct site and canonical Home route return HTTP 200.
- [ ] 1440, 1280, 768, 390, and 320 CSS-pixel widths: no clipping or horizontal overflow.
- [ ] Hero copy, real image, crop, and CTA are visible at first render.
- [ ] Private Journeys, Groups, Stay Edits, Contact, About anchor, and existing navigation resolve.
- [ ] Image requests succeed; alt text and intrinsic dimensions are present.
- [ ] Keyboard tab order and focus indicators work; no focus trap or animation gate.
- [ ] Reduced-motion preference removes/suppresses nonessential movement.
- [ ] Footer, business disclosures, and contact behavior remain intact.
- [ ] Browser console and network show no page-attributed errors or failed required media.
- [ ] Run axe and Lighthouse on the real public route; retain raw results and do not treat automated checks as certification.
- [ ] Verify a saved live page in a private browser window after publication; do not rely on editor rendering.

## Browser engines

- [ ] Chromium/Edge.
- [ ] WebKit if the available test environment supports it.

Unrun items must be reported as not tested or blocked, not passed.
