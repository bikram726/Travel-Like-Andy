# Squarespace extension handoff — Travel Like Andy

Andy uses “FQ” in holiday emails and wants readers to land directly on his definition. The approved Stay Edits design also has an Eastin Tan hotel feature, a Chiang Mai browsing page and an advisor access request. The owner has requested preparation now and will direct the Squarespace release separately. Use this file when the owner starts that release.

**Editor:** https://badger-chicory-xsxp.squarespace.com/config/pages  
**Files:** https://github.com/bikram726/Travel-Like-Andy/tree/release/stay-edits-squarespace/squarespace/stay-edits  
**Approved design:** https://www.figma.com/design/HHae23ViB2MeWI0yQsvQCj

**Release status:** The operator found no FQ anchor on the live Collections page and no definition on the separate Fabulous Quotient page. Hold the holiday email until the signed-out checks below pass. Await Andy’s authorization before changing the site.

## 1. Get the holiday email link working first

In the signed-in editor, verify the site name and locate the existing page whose URL slug is `/collections`. Inspect its current sections, save a rollback copy of the current block and settings privately, and search for an existing `fq` anchor. If it already shows the following wording, verify the public link instead of adding another section.

If the full redesign is going live in the same release, the supplied collections block already includes this section. Otherwise use [fq-only.html](https://github.com/bikram726/Travel-Like-Andy/blob/release/stay-edits-squarespace/squarespace/stay-edits/fq-only.html), reproduced below, as an HTML Code Block on the existing page. Preserve its other content. Use one `id="fq"` on the page.

```html
<section id="fq" aria-labelledby="andy-fq-title" style="scroll-margin-top:7rem;background:#0C2464;color:white;padding:clamp(1.5rem,4vw,3rem)">
  <h2 id="andy-fq-title" style="color:inherit">FQ / FABULOUS QUOTIENT</h2>
  <p>FQ is my personal, experience-led score out of 100 for how welcome, cared for and at ease a stay made me feel. It is not a hotel star rating or a measure of room cost.</p>
  <p><em>Did the stay make me feel fabulous—or did it make me manage the experience?</em></p>
</section>
```

Save when the owner authorizes the live edit. Open the site's **public primary domain** in a signed-out window and append `/collections#fq`. Verify that the scroll lands on the visible definition on desktop and mobile. Return the actual tested URL for Andy's email. A config URL, localhost URL, or draft preview is unsuitable for email.

## 2. Stage the approved redesign

Use duplicates or disabled draft pages first. Use the HTML file contents from the GitHub folder above (choose **Raw**). In Squarespace 7.1, use HTML Code Blocks with “Display Source” off and center the block horizontally in Fluid Engine. Keep the existing site navigation, footer and seller-of-travel disclosures. Save a private rollback copy before changing any existing page.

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
