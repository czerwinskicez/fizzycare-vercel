Fizzy Care site rebuilt with Next.js (App Router) and Tailwind CSS.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open `http://localhost:3000` in the browser.

## Structure

- `app/` – App Router pages (`/`, `/about`, `/mission`, `/services`, `/contact`)
- `app/components/` – shared `Header` and `Footer`
- `ASSETS.md` – list of static files to download from the WordPress site
- `scripts/scrape-assets.mjs` – script used to generate `ASSETS.md`

## Asset Management

- `npm run scrape:assets` – generates ASSETS.md with asset URLs
- `npm run download:assets` – automatically downloads all assets to public/ folder
- Downloaded assets are organized by type (images/, videos/, styles/, scripts/, fonts/, documents/)
- Asset inventory is saved to DOWNLOADED_ASSETS.json

## Notes

- Styling uses Tailwind utility classes instead of WordPress classes.
- Content approximates current WordPress pages for quick migration.
- Includes animated background with floating particles.
- Dark theme with gradient backgrounds matching the original design.
