# Phase 6 — Public Travel Advisor Request Workflow

**Working baseline:** December 20, 2026 owner progress report; repository baseline `184f449be3496dcecdee64e2c2ee8987174e8c41`.
**Branch:** `feature/phase6-advisor-request`.
**Release state:** code candidate only. Not merged, not published to Squarespace, and no email has been sent.

## Goal

Complete the public advisor access-request workflow and make it reachable from both Contact and Andy's Stay Edits. The form is a request for manual review; it does not grant access automatically.

## Architecture

- One canonical public request page at `/advisor-resources`.
- One request form collecting only name, professional email, agency, and an optional short message.
- Contact and Stay Edits link to the same request page. Do not duplicate the form or submission handler on those pages.
- A successful provider response means the form provider accepted the submission; it does not prove that Andy's mailbox received it.
- Keep the advisor portal, trade-only content, and PDFs separate from this public request page.

## Changes in this branch

### `pages/advisor-resources.html`

- Replaced the copied general-purpose inquiry/travel-book script with a small advisor-only handler. This removes unrelated trip, group-priority, and Travel Book code from the request page.
- The online form stays hidden unless the page is HTTPS and a Web3Forms key is configured. A visible WhatsApp fallback remains when the form cannot safely initialize.
- Added required-field checks, professional-email validation, field bounds, a honeypot, duplicate-submit protection, a 20-second abort timeout, JSON/provider acknowledgement checks, and safe `textContent` feedback.
- Added an accessible description relationship between the form and its privacy notice.
- A positive response is worded as submission to the provider, not verified mailbox delivery.
- The repository key remains intentionally blank. Never paste a configured key into a tracked file or commit.

### `pages/contact.html`

- Clarified the existing advisor CTA so travel advisors can request access directly.
- The CTA points to `/advisor-resources`; the normal traveler inquiry remains unchanged.

### `pages/collections.html`

- Clarified the existing For Travel Advisors CTA as “Request advisor access”.
- The public Stay Edits content and hotel inquiry links remain unchanged.

### Regression test

Run from the repository root in VS Code:

```powershell
python -m unittest discover -s tests -p "test_*.py" -v
```

The standard-library test checks form fields and limits, the Contact and Stay Edits links, blank key handling, fallback behavior, submission guards, timeout/acknowledgement handling, and absence of portal/PDF links. If Node.js is installed, it also runs `node --check` on the embedded advisor-page JavaScript.

## Security and privacy boundaries

1. `/advisor-resources` is a public request form, not a private advisor area.
2. Do not publish `/advisor-portal`, trade reports, client documents, or PDFs in this phase.
3. A page hidden from navigation or marked Not Linked is not access control.
4. Native Squarespace page protection and file-origin authorization must be configured and tested separately before any advisor-only resource is released.
5. The public Web3Forms access key is omitted from Git by design. Restore the existing owner-approved routing only in the private Squarespace deployment copy.
6. Before activation, verify the provider allowlist/domain restriction, spam controls, and recipient. A honeypot is only one layer and is not a substitute for provider-side abuse controls.
7. Do not collect passport, payment, medical, or other sensitive client information in this form.
8. Keep the privacy notice accurate about the actual form processor, routing, and retention. Do not invent a retention period.

## Squarespace release checklist

- [ ] Back up the current Squarespace page list, native navigation, SEO fields, Code Blocks, global CSS, and header/footer injections.
- [ ] Create or enable the public page with the exact slug `/advisor-resources`.
- [ ] Keep the page out of the main navigation unless Andy separately approves a menu item. Contact and Stay Edits remain the intended entry points.
- [ ] Keep the route out of search until Andy approves indexing; set native SEO to `noindex,follow` if that remains the intended policy.
- [ ] Paste the reviewed `pages/advisor-resources.html` into one horizontally centred HTML Code Block.
- [ ] Restore the existing private Web3Forms routing key only in the private deployment copy. Do not paste the blank Git version over a configured live integration.
- [ ] Confirm the provider recipient, domain restriction, and spam settings in the Web3Forms account.
- [ ] Confirm Contact's existing link and Stay Edits' CTA resolve to the new page after publication.
- [ ] Test required fields, malformed email, honeypot behavior, duplicate clicks, provider rejection, network failure, and timeout with a local mock or approved synthetic data.
- [ ] Only after Andy explicitly approves a synthetic receipt, submit one test request and verify the actual inbox/forwarding. Do not use a real advisor or client record.
- [ ] Verify one `h1`, keyboard focus, screen-reader labels, privacy link, footer legal disclosures, no horizontal overflow, and no private file references.
- [ ] Run responsive checks at 320, 390, 768, 1024, 1280, 1440, and 1920 CSS pixels.
- [ ] Verify the live route and both inbound links in a fresh signed-out browser session.

## Definition of done

- `/advisor-resources` returns HTTP 200 and renders the request form with its approved private routing configuration.
- Contact and Stay Edits both link to the canonical route.
- The form validates and provider acknowledgement is observed.
- A synthetic email is received by the intended mailbox and forwarding is verified.
- The public request page contains no advisor-only reports, PDF URLs, or portal content.
- The private portal and file permissions are separately verified before those resources are considered releasable.

## Explicitly not done

- No Squarespace page was created, saved, or published from this branch.
- No live email or form submission was sent.
- Actual mailbox delivery and forwarding remain unverified.
- Web3Forms domain restriction and provider-side spam controls remain to be checked in the account.
- Advisor portal and PDF access control remain unverified and are not part of this public release.
- The Phase 4/5 56-of-56 responsive checks are not a substitute for Phase 6 testing on this new page.