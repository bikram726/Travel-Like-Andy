# Website Security Report

## Phase 3A · Verified live

Phase 3A changed only the page-specific heading style. No provider setting, privacy language or form handling changed. Public Collections still declares POST with the Contact fallback.

## 19 December 2026 · Phase 1 publication update

The Collections GET fallback described below was corrected in production. The public priority form now declares POST, starts hidden and shows a Contact link when scripts are disabled. Fresh signed-out checks and offline submission tests passed. No live delivery attempt. Retain this patch as the new rollback baseline until the Groups migration is verified.

## 19 December 2026 · Website release review

The public Collections signup still lacks an explicit POST method. A script failure can put inquiry data in the URL. Prioritize the local 00-collections-priority-only patch. It binds before showing fields, defaults to POST, provides a contact fallback, rejects duplicates and times out. The migrated form uses the shared inquiry code. The initial risk remains on production until an approved save.

The public exporter now uses named sources and a fresh destination. No private portal or PDF is generated. Local preview runs on loopback with temporary output, rejects malformed or oversized inputs and discards mock data. The stale standalone portal block is outside pages/. Legacy archives, unapproved PDFs and local authentication state must remain offline. A public 404 does not demonstrate protection. Use a harmless fixture to test authorization at both page and file origin, signed out and signed in, after logout, expiration and password changes. No client-only gate is accepted.

Reviewed staged additions for key assignments, credentials, tokens, personal contact strings, portal references and PDFs. Matches were test data, illustrative field placeholders, exclusions and an existing public tourism research link. No new runtime dependency or website lockfile. The preview checks use existing development tools. No third-party provider audit or claim of complete history scanning. Public Web3Forms routing is omitted from Git and retained only in local candidates. Restrict the routing to the intended domain at the provider and confirm recipients. The advisor candidate uses the same existing route pending confirmation.

Drafts retain only destination, traveler count, trip type and lodging preference in tab storage. Names, direct contact details, dates, budget and messages are excluded. Verify provider retention, consent and the business's actual handling before approving privacy copy. Do not collect passport, payment or medical documents through inquiry fields.

## Earlier record

**Date:** 2026-12-01
**Scope:** Read-only review of root website files and current public pages. App and nested demo excluded.

## Findings

- **Advisor resources — release blocker:** `pages/advisor-portal.html` contains advisor-only hotel/trade details but no server-side or HTML access gate. A separate `pages/advisor-resources.html` request page is also not protected at source level. The live `/advisor-resources` and `/advisor-portal` URLs currently return 404, so I did not verify any native Squarespace protection. Configure native page and file protection and test direct unauthenticated access before publishing.
- **Advisor PDFs:** Two PDFs in `assets/pdfs/` are untracked and are not linked from website HTML. Do not stage or publish them until their audience and protection are confirmed.
- **Contact forms:** Website templates submit to Web3Forms from browser JavaScript. A browser access key is visible by design; its allowlist, abuse controls, and recipient routing require account-level verification. No form was submitted during this audit.
- **Inquiry drafts:** Source review found trip-inquiry drafts in `sessionStorage`; confirm the privacy notice describes that behavior before publishing further changes.
- **Live response headers:** sampled pages returned HSTS and `X-Content-Type-Options: nosniff`; no CSP or Referrer-Policy was present in the captured response headers. No change was attempted because the site is platform-hosted and no matching Squarespace configuration was available.
- **Public indexing:** The advisor routes currently return 404. No live private report URL was discovered in the audited page links. This does not prove that Squarespace files or page permissions are correctly configured.

## Handling decision

Keep advisor portal sources and PDFs out of any website release commit. Keep passwords out of frontend code. Do not call the advisor area private until server-enforced protection and direct unauthenticated denial are verified in Squarespace.

## Phase 4 review · 2026-12-20

Verified the configured Web3Forms recipient. Owner confirms forwarding. Delivery untested. No account changes. Configured blocks and backups remain private.

## Phase 4 published · 2026-12-20

Collections, Contact and Groups use POST. Routing, spam controls and forwarding unchanged. No real inquiry sent or forwarding delivery verified. Backups remain local.

## Phase 5 published · 2026-12-20

No advisor material published, provider changes or inquiries sent. The FQ redirect uses explicit HTTPS.
