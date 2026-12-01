# Open-Source Tool Evaluation

**Reviewed:** 2026-12-01. The complete repository research and official links are in [`OPEN_SOURCE_RESEARCH.md`](OPEN_SOURCE_RESEARCH.md).

| Tool | Decision / use |
| --- | --- |
| CSS transitions | Used in the draft. Small, native to Squarespace, and sufficient for the approved hover/focus and photo feedback. Reduced-motion behavior is present and tested. |
| Motion for React / GSAP | Not added. The draft is a Squarespace Code Block and has no need for a JavaScript motion runtime. |
| Chromium DevTools Protocol | Used through the installed Chrome 158 for actual CSS viewport emulation, screenshots, focus/reduced-motion checks, mobile menu behavior, and live DOM inspection. No project dependency added. |
| Lighthouse | `npx` transient run, Lighthouse 13.6.0. Live production baseline reports are in `evidence/`; no package/lockfile change was made. |
| axe-core | axe-core 4.14.1 was injected into the owned Chromium session from the transient npm cache to avoid stale ChromeDriver. The `@axe-core/cli` wrapper failed because its driver supported Chrome 154 while installed Chrome is 158; direct axe-core scans succeeded. |
| Playwright | Not installed. No website test harness exists, and the existing Chromium/CDP checks covered this task without adding a dependency. WebKit remains untested. |
| Semgrep / CodeQL | No Semgrep command is installed and no CodeQL scan was run for this pass. Existing repository workflow presence is not proof of a release scan. |
| PR-Agent | Not used; would require external model/provider configuration and offers no direct advantage for this narrow Code Block review. |

No runtime or test dependency was added to the repository. The live Lighthouse and axe findings remain production work; the local draft's tests are not a substitute for a Squarespace render.
