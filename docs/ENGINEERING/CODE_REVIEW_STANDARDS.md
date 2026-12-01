# Website Code Review Standards

Review the smallest complete website diff and preserve other working-tree changes.

## Required review

- Confirm the change targets Squarespace 7.1 Code Blocks and does not introduce an unnecessary framework or dependency.
- Check semantic HTML, valid unique IDs, headings, links, accessible names, keyboard focus, contrast, and reduced-motion behavior.
- Check page-scoped CSS, responsive widths, centered Fluid Engine breakout behavior, image paths/dimensions, and no horizontal overflow.
- Check inline JavaScript only where required; verify initialization/fallback behavior and avoid making content invisible if it fails.
- Check routes against live sitemap and public responses; a local route guess is not verification.
- Preserve sitewide navigation, contact/form integrations, legal disclosures, and protected resources.
- Scan changed files for secrets, unsafe HTML injection, new third-party requests, and accidental app/demo changes.
- Read the complete diff and run `git diff --check`; do not stage or revert unrelated changes.

## Evidence labels

For each check, state **passed**, **failed**, **not tested**, or **blocked** and include evidence. Do not infer public rendering from source or claim publication after a Git push.
