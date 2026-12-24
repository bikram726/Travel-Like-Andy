# Stay Edits · Koh Lanta image only

Use the signed-in Squarespace browser editor for www.travellikeandy.com/collections. This single edit follows the seven-page release. Do not repeat the release or replace the entire page.

1. Confirm the owner requested this swap. Keep a private backup of the current HTML Code Block for rollback. Find the article with id="koh-lanta" and the badge "Barefoot Island Soul" for Thai House Beach Resort.
2. Inside that article's stay-card__media, locate the one img element immediately before the badge. The old source starts with data:image/webp;base64, and the alt text starts with "Beachfront wooden tables". If the sunset is already present, verify and skip editing. If the old element differs, stop and report it.
3. Replace only the old img element, from <img through its closing >, with the single line below. Preserve the badge, surrounding markup, filters, other images, and links. The picture is a regional Andaman view.

```html
<img src="https://raw.githubusercontent.com/bikram726/Travel-Like-Andy/19c5c01/assets/photos/thailand/thailand-andaman-sunset-horizon.jpg" alt="A longtail boat silhouetted against the sunset on the Andaman Sea" width="1024" height="768" loading="lazy" style="object-position: 60% 62%">
```

4. Preview the card before saving. Verify the sun and boat are visible, the badge is readable, and the inquiry link is unchanged. Save just this page with owner authorization. Check https://www.travellikeandy.com/collections#koh-lanta in a fresh public tab at desktop and mobile widths. Check 945 px if available. Do not submit any forms. If the image fails, restore just the previous img from the private backup. Report the actual live result.