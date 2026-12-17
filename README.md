# Meridian — personal edition

One app, six tabs of hand-picked links: **Business** (`/business`), **Health** (`/health`),
**Arts** (`/arts`), **Books & Ideas** (`/books`), **Food & Travel** (`/food-travel`) and **Design & Living** (`/design`). Merges the
DailyBusinessNews and Meridian Health directories and adds four new ones. Personal use only (`noindex`, no legal pages).

## Run
Double-click **`run.bat`** (installs dependencies on first run, starts the app, opens your browser).
Close the window to stop it. Or by hand:
```
npm install
node node_modules/vite/bin/vite.js          # http://localhost:3200
node node_modules/vite/bin/vite.js build
```

## Publish on GitHub Pages
Push the repository to GitHub (on `main` or `master`), then go to **Settings → Pages** and set **Source** to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` will build `dist/` and publish the site automatically.

## Data
| Tab | File | Shape |
|---|---|---|
| Business | `src/data/business.ts` | tuple rows `[name, country, lang, F/L/S, type, url]` |
| Health | `src/data/health.ts` | tuple rows (same) |
| Arts | `src/data/arts.ts` | `site(name, country, lang, access, type, url, { links, focus, oa, note })` |
| Books & Ideas | `src/data/books.ts` | `site(...)` (same as Arts) |
| Food & Travel | `src/data/food-travel.ts` | `site(...)` (same as Arts) |
| Design & Living | `src/data/design.ts` | `site(...)`; print-first titles get the `print-first` focus + note |

Shared countries, languages and regions are in `src/data/common.ts`; add a country there before
using its code. Tab copy, colours and labels live in `src/tabs.ts` and `src/index.css`
(`[data-tab=…]`). To add another tab, add a data file (use `makeSite` from `src/data/site.ts`), add an entry to
`TABS` and add a colour block.

Arts extras: deep-link chips (Collection, Learn, Stories, Tour…), **focus** tags (period or
tradition), an **Open Access** flag for museums whose public-domain images are free to
download, and an **Artwork of the day** from the Cleveland Museum of Art's CC0 API.
Books & Ideas shows a **Poem of the day** (public-domain sonnets via PoetryDB); Food & Travel shows
a random dish and where it comes from (TheMealDB). Widgets are set per tab with `feature` in `src/tabs.ts`.

## Features
- Filters are kept in the URL (`/arts?oa=1&focus=asian`), so you can bookmark any view.
- ☆ Star any card; the **Starred** chip filters to them (stored in this browser's localStorage).
- Group by region or by type. Press `/` to jump to search.
- The home URL (`localhost:3200/`) opens the tab you used last.

## Keeping links fresh
```
node scripts/check-links.mjs            # all tabs (or: node scripts/check-links.mjs arts)
```
Checks main links and deep links; BROKEN = 404/410/DNS failure. UNVERIFIED usually means bot
protection (403/429), so open those by hand if you're unsure. Last full run: 0 broken in Arts after fixes.
