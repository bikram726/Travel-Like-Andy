# Squarespace extension handoff — Travel Like Andy

Andy uses “FQ” in holiday emails and wants readers to land directly on his definition. The approved Stay Edits design also has an Eastin Tan hotel feature, a Chiang Mai browsing page and an advisor access request. The owner has requested preparation now and will direct the Squarespace release separately. Use this file when the owner starts that release.

**Editor:** https://badger-chicory-xsxp.squarespace.com/config/pages  
**Files:** https://github.com/bikram726/Travel-Like-Andy/tree/release/stay-edits-squarespace/squarespace/stay-edits  
**Approved design:** https://www.figma.com/design/HHae23ViB2MeWI0yQsvQCj

## Current task: homepage placement for the holiday cards

The Collections definition was published and verified on December 6. Keep its existing anchor working. On the Home page, add the contents of [homepage-fq.html](https://github.com/bikram726/Travel-Like-Andy/blob/release/stay-edits-squarespace/squarespace/stay-edits/homepage-fq.html) as a new full-width HTML Code Block immediately above the shared footer. Do not replace the existing homepage or edit the site-wide footer. Check for an existing fq anchor on Home first and avoid duplicates.

The block uses Andy’s approved wording and a proposed neutral credit, Harborline Web Studio, linking to webmaster@travellikeandy.com. Verify the contact address opens an email composer with the correct recipient. Actual mailbox delivery needs a separate receipt check. Save Home and check https://www.travellikeandy.com/#fq signed out on phone and desktop. Give Andy that link only after the heading and definition are visible on landing. In the meantime the verified holiday-card link is https://www.travellikeandy.com/collections#fq.

## 2. Stage the approved redesign

Keep the redesign unpublished. On disabled duplicates, place each draft in its own Fluid Engine section. Verify its grid spacing and confirm adjacent sections retain their original row heights and gaps at phone and desktop widths. The grid override now targets only a grid containing a Stay Edits block. Use the HTML file contents from the GitHub folder above (choose **Raw**). In Squarespace 7.1, use HTML Code Blocks with “Display Source” off and center the block horizontally in Fluid Engine. Keep the existing site navigation, footer and seller-of-travel disclosures. Save a private rollback copy before changing any existing page.

| Page slug | File in the GitHub folder | Purpose |
|---|---|---|
| `/collections` | `collections.html` | Stay Edits landing, exact FQ definition at `#fq`, Eastin Tan report at `#eastin-tan`. |
| `/stay-edit-destinations` | `stay-edit-destinations.html` | Chiang Mai entry linking back to the Eastin Tan report. |
| `/advisor-resources` | `advisor-resources.html` | Public request form. Keep private reports and credentials outside public code and public file storage. |
| `/contact` | `contact.html` | Prepared inquiry form with hotel and destination prefill. Preserve any existing live delivery configuration; compare on a draft before replacement. |

**Photos:** Resolve every `UPLOAD_URL__…` using [media-map.txt](https://github.com/bikram726/Travel-Like-Andy/blob/release/stay-edits-squarespace/squarespace/stay-edits/media-map.txt). Paths are relative to the owner's original Travel-Like-Andy workspace. Use approved Squarespace CDN URLs. Obtain clearance for identifiable people and the welcome note before public use. Omit uncleared figures and captions or keep that page in draft. Never substitute a different hotel's photograph.

**Forms and files:** The form routing value is intentionally a placeholder, `CONFIGURE_APPROVED_FORM_KEY`. Configure the owner's approved form integration privately, or retain an existing native Squarespace form with verified delivery. Do not place a private API credential in HTML. Keep the client PDF as a request until its publication rights and public URL are confirmed. Verify the advisor area and its documents require authorization even when a file URL is opened directly.

## 3. Verify and report

- Follow the destination and hotel links with keyboard and touch. Confirm the inquiry opens with Eastin Tan and Chiang Mai prefilled. Check headings, images and anchor positions at phone and desktop widths.
- Search the final blocks for unresolved upload and form placeholders. Verify the published view outside the editor; editor previews can suppress scripts. With the owner's approved test recipient, confirm actual form receipt before reporting delivery as working.
- Record changed slugs, tested public links, and any outstanding items. If a change breaks navigation or an inquiry, restore only the affected block and settings from the backup. Keep the verified holiday email URL working during rollout.
