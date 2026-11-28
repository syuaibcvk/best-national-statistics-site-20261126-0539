# Arus Data — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/syuaibcvk/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/syuaibcvk/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

An entry in make.fun's [best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539) bounty.

Arus Data is a national statistics site for Indonesia: headline indicators, population and age structure, economy, society, a searchable province table, and a data explorer with CSV download. Every figure names its source and reference year (BPS, World Bank, Ministry of Health, APJII). It is plain static files — no build step, no network requests — and works on desktop and phone.

## Run it

```
node serve.ts          # serves app/ at http://localhost:8080
```

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `buildDossier`.

## Layout

- `app/index.html` — page shell and navigation
- `app/data.js` — every figure, with source and year
- `app/charts.js` — SVG chart builders (line, bar, share bars, population pyramid)
- `app/views.js` — one renderer per page
- `app/main.js` — hash router and interactive controls
- `app/style.css` — theme and responsive layout
