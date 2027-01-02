# FloLabs website, Version B (V3):

Complete website whose Podcast page is the **V3 podcast redesign** (`podcast-v3.html`).

**Status: production build for https://www.flolabsinnovations.com, deployed by Vercel from `main` (Root Directory `website`). Pages are indexable and load Google Tag Manager and GA4.**

## Pages

| Page | File | Notes |
|---|---|---|
| Home (hero, Projects, Internships, studio sections) | `index.html` (hash route `#/`) | Latest Dina implementation |
| About | `index.html#/about` (also `about/index.html`, a redirect stub) | Latest Dina implementation |
| Podcast | `podcast/index.html` | V3 podcast page (Website Version B) |

Projects and Internships are sections of Home (`#/#nahrdev-live`, `#/#internships`), exactly as in the Dina source. The Dina source has no separate Projects, Internships, Contact, Blogs, Careers or legal pages, so none were created.

## Run locally

Any static server, or open the files directly.

```
cd website-v3
python3 -m http.server 8080      # then open http://localhost:8080/
```

**Videos:** YouTube refuses to play inside a page opened from `file://` (error 153). Start the site with `start-site.command` (macOS), `start-site.bat` (Windows, needs Python) or `start-site.sh` (Linux). It opens `http://localhost:8080/`, where the podcast players play in place. Opened straight from disk, the Play button opens the video on YouTube in a new tab instead.

`index.html` and `podcast/index.html` also work from `file://` (all paths are relative). The pages use hash routing for Home and About, so no server rewrite rules are needed.

## Deploy

Upload the folder contents to any static host (GitHub Pages, Netlify, S3, an nginx `root`). It works from the site root or from a sub-folder because every internal link is relative. Keep the `podcast/` folder next to `index.html`.

## Navigation rules

* Header Podcast is a direct link to `podcast/index.html` on every screen size (no dropdown).
* Nothing in this site links to the other version or to the old Dina podcast (`/conversations` redirects to this version's podcast).
* Genuine external links (project sites, social profiles, Merch, YouTube) stay external.
* Theme: the toggle writes `flo-theme` in `localStorage`; Home, About and Podcast share it. Podcast pages themed only their header, menus and footer.

## Known limits

* Newsletter form has no backend and says so (same as Dina).
* Home still embeds Dina's own podcast preview block and fetches Google Fonts and Cloudinary media over the network (same as the Dina source). Those hosts were not reachable in the build sandbox.
* V3 podcast can read a public, token-free Strapi export embedded at build time. That export had 0 records here because the build sandbox cannot reach Strapi, so Summary/Transcript/Speakers show their honest empty states until an export is embedded. No token is in this site.

Full evidence: `QA-REPORT-WEBSITE-INTEGRATION.md`.
