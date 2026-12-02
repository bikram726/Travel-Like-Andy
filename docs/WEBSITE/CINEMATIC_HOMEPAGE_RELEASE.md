# Cinematic homepage release

## Production status

The December 2 public homepage places the supplied silent film after Andy Eisenmann’s original portrait. Visitors start the film with a button and can use native playback and fullscreen controls. The text description, poster and direct MP4 link are available independently of the script. The release preserves the native site shell and uses the repository wordmark within the homepage.

On December 2, 2026, the site owner approved the homepage design and confirmed both checks for this release. The film, poster and gallery photographs are cleared for commercial use on the Travel Like Andy website. The owner confirmed that the film contains no Autodesk Education-plan footage. This record reflects the owner's confirmation. The supplied MP4 has SHA-256 `0d65ef6d1f0a18e591f7b7f49497b9aa8ef6fc31a033b050768a5bf17e1b5aab`. The original poster JPEG has SHA-256 `c99035e6d757ded642d23153b6b68fd30bda65ec64ca5a7fbbf5685ea47e51ad`.

## Source and media

`pages/home-integrated-draft.html` contains the complete Fluid Engine HTML Code Block. `pages/home.html` is its identical homepage source. Paste one copy into the existing Home Code Block. The page carries its own style and script.

The following staged filenames correspond to the five site-relative media paths in the block.

| Filename | Purpose |
| --- | --- |
| `tla-cinematic-film.mp4` | Original 1280 × 720 H.264 export, 17.83 seconds, silent |
| `tla-cinematic-poster.webp` | 1280 × 720 poster, 69,816 bytes |
| `tla-cinematic-phi-phi.webp` | Destination image from the personal travel archive |
| `tla-cinematic-chiang-mai.webp` | Balcony view from Eastin Tan room 721 |
| `tla-cinematic-koh-lanta.webp` | Sunset from the personal travel archive |

Squarespace now hosts all five files at the listed `/s/` paths. Each returned HTTP 200 and matched the local file byte for byte. The MP4 also returned HTTP 206 to a byte-range request. The staging duplicate is named Cinematic Homepage Preview at `/home-2`. It uses a page password and Hide Page from Search Results. Anonymous access returned the Squarespace password prompt.

## Verification

The reviewed Code Block was saved to the password-protected duplicate on December 2. A visitor entered its review password on the public domain, played the complete film and restarted it with Replay film. Squarespace’s mobile preview displayed the portrait, poster and moving footage. After owner approval, the existing Home Code Block was updated on December 2. A signed-out request to the public root contained the exact reviewed block. The title, canonical, description and Open Graph values matched the production backup. The footer retained its CST disclosure.

On the public homepage, Chrome loaded Andy’s portrait, followed the Meet Andy anchor and played the film at 360, 390, 768, 1280 and 1440 CSS pixels. All five widths had zero horizontal overflow and three inquiry links. The 1440-pixel run played through the full 17.83 seconds and replayed. The 390-pixel keyboard and reduced-motion test passed deferred loading, contrast, play and replay. Physical iPhone Safari verification is outstanding.

The private preview uses the public site's captured header, Fluid Engine container, footer and styles. Platform scripts and analytics are excluded from the private copy. QA covered Chrome and Windows WebKit at 320, 360, 390, 768, 1280 and 1440 CSS pixels. Both engines loaded the poster, deferred the MP4 until interaction, played and replayed the film, and entered fullscreen. All twelve checks found one H1, working keyboard focus and no measured horizontal overflow or page errors. Chrome also passed a full-duration viewing, a forced media error and recovery, and a check of the direct link with scripting disabled. The review recording shows playback inside this homepage.

At 390 pixels the three-run Chrome median LCP was 2.09 seconds versus 2.12 seconds for the prior block, on the same local shell with 4× CPU throttling, 75 ms latency and a 10 Mbps download limit. In a separate unthrottled Windows WebKit comparison, median LCP was 4.49 seconds versus 3.15 seconds for the previous block. Its largest element was the existing hero image. This exceeds the 2.5-second goal. A physical iPhone Safari measurement on the public homepage is outstanding. Production field performance remains unmeasured.

For a repeatable smoke test with Chrome and Playwright available, run `node scripts/check_homepage_film.cjs <preview-url>`. It checks the primary heading, contrast, width, deferred loading and keyboard playback and replay.

The current public home, About, Bespoke, Groups, Collections, Contact and Privacy Policy routes all returned HTTP 200. All three homepage inquiry CTAs target `/contact`. The staging version keeps the Stay Edits description visible as plain text. The old service link led to the group departures page and the candidate hotel-review route returned HTTP 404. The homepage “Meet Andy” link targets its integrated story. The standalone About page still appears in the public header. The editor registered the drag, but kept the page in Main Navigation after release and refresh. The remaining change is to move About to Not Linked and verify the header and the original `/about` URL in a fresh public session.

## Production and rollback

1. Check the Squarespace 7.1 editor, the existing Travel Like Andy site and the domain `www.travellikeandy.com`. Inspect the editable Home block and any unsaved changes. Preserve a fresh editor copy of the block, page settings, navigation, SEO and sharing settings before editing.
2. The verified previous public block is in the private backup as `homepage-code-before.html`. Its SHA-256 is `eafb8b8b45c53bbc22d7d2859fbb36bcc7be068fe1a844a21554c8cd860ac893`. The same markup is in [the previous homepage source](https://github.com/bikram726/Travel-Like-Andy/blob/8f74752e438c637f9a555dc42e95becb44cc4566/pages/home-integrated-draft.html). If the editor contains newer work, preserve it as the rollback copy and reconcile it before staging.
3. After media clearance, preview the complete block in a protected duplicate with search indexing disabled. Keep the existing Home URL and homepage assignment. Check the real media URLs, iPhone Safari, keyboard playback, footer, navigation, description, canonical and sharing metadata on the site.
4. Obtain explicit approval for that preview. Replace only the existing Home Code Block and verify the public root in a fresh session. Check poster, complete playback, replay, fullscreen, responsive layout, article links, inquiry link and legal disclosures.
5. If the public result fails verification, restore the exact saved editor block to Home and save. Restore any affected settings from the editor backup. Check the original heading, portrait, navigation, contact CTA, footer, canonical and description on the public domain. Keep both versions and the failure evidence.
