# Wine Journeys — A & J Wine Journeys

Premium bilingual landing site for private wine tours around Melbourne, Australia.

## Live site

- **Current:** [https://www.rinawine.com.au/](https://www.rinawine.com.au/)
- **GitHub Pages:** Published from root of `main` branch in the dedicated `WineJourneys` repository.

## Structure

```
WineJourneys/
├── index.html          # Main page (inline + linked CSS)
├── editorial.css       # Editorial / cinematic sections
├── translations.js     # RU / EN copy
├── i18n.js             # Language switcher
├── seo-config.js       # Canonical site URL & business constants
├── seo.js              # Meta tags, hreflang, JSON-LD (language-aware)
├── robots.txt          # Crawler rules + sitemap pointer
├── sitemap.xml         # Indexable URLs (RU / EN alternates)
├── nav.js              # Mobile nav
├── tours.js            # Regions, tour cards, booking flow
├── editorial.js        # Scroll reveal, parallax
├── img/                # Optimized production images (webp + png)
├── artefacts/
│   ├── mockups/        # Design references from Cursor session
│   └── source-downloads/  # Original ChatGPT / export PNGs
└── README.md
```

## Local preview

```bash
cd WineJourneys
python3 -m http.server 8080
# open http://localhost:8080
```

## SEO

- **Canonical:** `https://www.rinawine.com.au/`
- **Languages:** `?lang=ru` (default) and `?lang=en` — synced in the address bar when switching RU/EN
- **Structured data:** `TravelAgency`, `WebSite`, `WebPage`, `BreadcrumbList`, `TouristTrip` (Yarra & Mornington) via `seo.js`
- **Submit to Google:** Search Console → add property → verify → submit `sitemap.xml`

## Deploy

From repo root (`Random`):

```bash
git add WineJourneys docs/WineJourneys docs/wine-tours
git commit -m "…"
git push
```

Pages rebuilds from `main` / `docs` automatically.
