# Pavers' Crete LLC

Website for Pavers' Crete LLC: paver patios and walkways, pool decks, natural stone, porcelain pavers, retaining walls and steps, fire pits and outdoor kitchens, outdoor lighting, and concrete.

## Live site

- https://pavers-crete-llc.vercel.app (Vercel, serves `dist/` per `vercel.json`)
- https://julioolivodeveloper.github.io/pavers-crete-llc/ (GitHub Pages workflow)

Both deploy automatically when changes are pushed to `main`.

## Structure

- `dist/` is the static site that gets published.
- `dist/index.html` is edited by hand, except the regions between `<!-- build:name -->` markers and any `<img data-photo="REF">`, which the build fills in.
- `dist/portfolio.html` and `dist/services/*.html` are generated. Edit `scripts/site-data.mjs`, not the HTML.
- `dist/assets/work/` holds the portfolio photos (WebP, full size plus `thumbs/`). They are generated; do not edit them by hand.

## Updating photos

The client's original photos are not stored in the repository. They live in one folder per service (for example `pavers patio`, `pool decks`).

1. Edit `scripts/photos.json`: each category lists photos in display order (`folder`, `file`, `caption`, and a short `ref` id). The first photo of each category is its cover.
2. Process the photos (needs Python with Pillow):

   ```sh
   python3 scripts/process-photos.py "/path/to/originals"
   ```

3. Rebuild the pages:

   ```sh
   node scripts/build-site.mjs
   ```

## Updating text or the domain

Service text, gallery categories, reviews, and the public address (`SITE_URL`) are in `scripts/site-data.mjs`. After changing them, run `node scripts/build-site.mjs`. When the client's own domain is connected, change `SITE_URL` and rebuild so canonical links, share images, and `sitemap.xml` use it.
