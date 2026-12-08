# Homepage FQ and Studio Credit — VS Code Handoff

## Scope

This branch contains a draft-only homepage and footer update for Travel Like Andy.

- Homepage source: pages/home.html
- Global footer injection source: pages/footer-content.html
- Production domain: https://www.travellikeandy.com
- Existing FQ destination: https://www.travellikeandy.com/collections#fq
- Squarespace editor: https://badger-chicory-xsxp.squarespace.com/config/pages

The existing homepage design, navigation, services, Meet Andy section, cinematic film, travel album, and legal disclosures were preserved.

## Changes in this branch

### 1. Homepage FQ section scaffold

A restrained midnight-blue section was added at the bottom of pages/home.html:

- Heading: “FQ — The Fabulous Quotient”
- A short invitation to discover Andy's definition.
- CTA links to the existing /collections#fq anchor.
- Responsive styling and reduced-motion support.
- Unique section ID: fq-home.

**Important content blocker:** The exact approved FQ definition is not present in the tracked repository source. The public crawler did not expose the content at the #fq anchor, and the connected browser could not read the Squarespace editor tab. Therefore this change deliberately does not invent or paraphrase Andy's definition. Replace the short bridge copy with the exact approved text before claiming that the definition itself appears on the homepage.

The existing destination URL remains unchanged so Andy's holiday-card link is preserved.

### 2. Discreet website credit

A small footer credit was added to pages/footer-content.html:

- “Website design & development by Northline Studio”
- “Contact webmaster” links to mailto:webmaster@travellikeandy.com.

**Approval blocker:** Northline Studio is a provisional working name, not a verified or registered business name. Confirm name availability, ownership/registration requirements, and Andy's approval before production. A studio brand can be used for client-facing attribution, but must not be used to misrepresent the actual contracting party or legal business identity.

### 3. Unchanged items

- The existing /collections#fq route and URL are not changed.
- No changes to the Collections page.
- No changes to Stay Edits.
- No changes to AndyGo.
- No changes to the legal footer disclosures.
- No Squarespace settings or production content were changed.
- No publication or deployment was performed.

## VS Code setup

The repository's default branch is currently claude/quirky-ritchie-z102u6. This feature branch was created from that branch.

In VS Code terminal:

```powershell
git fetch origin
git switch --track origin/feature/homepage-fq-and-studio-credit
git status --short
git diff origin/claude/quirky-ritchie-z102u6...HEAD -- pages/home.html pages/footer-content.html
```

If the branch is already present locally:

```powershell
git switch feature/homepage-fq-and-studio-credit
git pull --ff-only
```

Do not reset, clean, stash-pop, or overwrite unrelated working-tree changes. If the local working tree contains uncommitted work, inspect and preserve it before switching branches.

## Required completion steps

1. Obtain the exact approved FQ definition from Andy or copy it from the authenticated Squarespace editor.
2. Insert the definition verbatim in the homepage FQ section. Preserve Andy's capitalization, punctuation and wording.
3. Confirm whether the FQ section should display the complete definition or a concise excerpt with a link to the full Collections explanation.
4. Confirm whether “Northline Studio” is the final studio name. Check business-name/domain conflicts before publishing.
5. Confirm the footer credit text and webmaster mailto link with Andy.
6. Run HTML structure checks and validate all inline JavaScript.
7. Preview at 320, 360, 390, 768, 1280 and 1440 CSS pixels.
8. Verify the FQ section is the final homepage content section before the sitewide footer.
9. Verify keyboard focus, contrast, reduced motion, and the existing /collections#fq link.
10. Compare the full legal footer before and after; preserve every required Seller of Travel disclosure.
11. Review the Squarespace Code Block placement. It must be horizontally centred in Fluid Engine.
12. Save a rollback copy of the current live homepage Code Block and footer injection before editing Squarespace.
13. Publish only after Andy approves the final wording, studio name and preview.
14. Verify the live homepage and existing holiday-card FQ URL in a fresh private browser session.

## Squarespace publication map

- Paste the complete pages/home.html into the existing Home page's HTML Code Block.
- Paste the complete pages/footer-content.html into Settings → Advanced → Code Injection → FOOTER.
- Do not paste footer content into a normal footer section Code Block.
- Do not replace or modify other page Code Blocks.
- Do not judge an apparently empty Code Block inside the editor; verify the saved public page in a private window.

## Release status

**Draft branch only — not published.**

Outstanding approvals:
- Exact FQ definition.
- Final studio name.
- Final attribution wording.
- Live desktop/mobile verification after Squarespace save.