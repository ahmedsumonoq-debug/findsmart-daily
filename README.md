# FindsMart Daily — GitHub Pages Upload Pack

This folder is the complete website, ready to upload to a GitHub repo.

## What is inside

- `index.html` — the homepage (all news stories, search, filters, live widgets)
- `assets/` — every image, the tools stylesheet/script, the QR library, and all 37 tool pages under `assets/tools/`
- `sitemap.xml` — 40 URLs for Google Search Console (homepage + tools index + all tool pages)
- `robots.txt` — allows all crawlers and points to the sitemap

## How to publish (free, GitHub Pages)

1. Create a new **public** repo on GitHub named `findsmart-daily`
   (github.com → New repository). The site URL will be
   `https://ahmedsumonoq-debug.github.io/findsmart-daily/` — the same base
   URL already written inside `sitemap.xml` and `robots.txt`.
2. Upload **everything in this folder** to the repo root
   (Add file → Upload files, or drag and drop). Keep the folder structure
   exactly as it is — the tool pages link to `../tools.css` and
   `../../index.html`, so moving files breaks links.
3. In the repo: Settings → Pages → Build and deployment →
   Source: "Deploy from a branch", Branch: `main`, Folder: `/ (root)` → Save.
4. Wait 1–2 minutes, then open the site URL above and check the homepage
   and one tool page (for example `assets/tools/qibla-direction.html`).
5. Submit `sitemap.xml` in Google Search Console for the new property.

## Notes

- If the repo is named something else, the site still works, but update the
  base URL inside `sitemap.xml` and `robots.txt` to match, in one pass.
- The 41 `media-generation-*.json` files in the source project are image
  generation records, not website files, so they are not included here.
  A copy of `sitemap.xml` also remains inside `assets/` as in the source.
- Exported 2026-12-08 from the FindsMart Daily site (content unchanged).
