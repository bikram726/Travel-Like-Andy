# Website Open-Source Tool Research

Reviewed 2026-12-01 for a Squarespace 7.1 site whose production source is self-contained HTML/CSS Code Blocks.

| Project | Current evidence | Fit and decision |
| --- | --- | --- |
| [Motion for React](https://github.com/motiondivision/motion) | Repository package metadata reports MIT. | React-oriented runtime does not fit Squarespace Code Blocks; do not add for simple hover and CTA feedback. |
| [GSAP](https://github.com/greensock/GSAP) | Official repository documents its standard license and framework-independent animation features. | More capability than this page needs. Do not introduce a runtime dependency. |
| [Playwright](https://github.com/microsoft/playwright) | Official repo describes Chromium, Firefox, and WebKit testing; its package manifest is Apache-2.0. GitHub showed release v1.65.0 (2026-11-05) during this check. | Useful for repeatable breakpoint and route checks if a website test harness is later established. No website package harness is currently present. |
| [PR-Agent](https://github.com/The-PR-Agent/pr-agent) | Official repository describes it as an open-source PR reviewer; GitHub showed v0.49.0 (2026-10-25). | Could review PRs, but it requires provider/model configuration and adds no direct value to a paste-ready Code Block audit. Do not install for this task. |
| [Semgrep](https://github.com/semgrep/semgrep) | Official repo reports LGPL-2.1 and recent release v1.187.0 (2026-11-24); some capabilities are tied to Semgrep offerings. | Reasonable for repository static analysis, but not a substitute for browser or Squarespace tests. Run only if available in the current environment. |
| [axe-core](https://github.com/dequelabs/axe-core) | Official repository reports MPL-2.0 and a release/support policy. | Useful for automated accessibility checks on rendered pages. It cannot certify WCAG conformance or replace manual keyboard review. |
| [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Official repository reports Apache-2.0 and release v0.16.1 (2026-11-11). | Could track actual production metrics once a CI workflow/browser runner is set up. Do not present target scores as measured results. |
| [GitHub CodeQL](https://github.com/github/codeql) | GitHub's maintained code-scanning tooling is an option for repository-supported languages. | The existing workflow may scan source but cannot validate visual, route, or Squarespace configuration behavior. Review findings on changed files. |

## Selection

No motion library is warranted. CSS transitions with a reduced-motion rule are smaller and compatible with the current platform. Playwright, axe-core, and Lighthouse remain candidates for test-only tooling if the repository gains a website-specific harness. No dependency is introduced by this evaluation.
