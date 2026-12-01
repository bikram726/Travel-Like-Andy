# Website Security Report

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
