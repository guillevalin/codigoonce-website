# Codigo Once — codigoonce.com

Marketing site for Codigo Once, a technology consultancy. Static, bilingual (EN/ES), deployed to Cloudflare Pages.

## Stack

- [Astro](https://astro.build) — static output, zero client JS by default
- Inter (via Google Fonts)
- Plain CSS with design tokens (`src/styles/global.css`)

## Develop

```bash
npm install
npm run dev       # http://localhost:4321
```

## Build

```bash
npm run build     # → ./dist
npm run preview
```

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output dir: `dist`
- Custom domains configured in `wrangler.toml`

## Structure

```
src/
├── layouts/Base.astro          # html/head, meta, OG, JSON-LD (Organization)
├── components/                 # Nav, Hero, Services, HowWeWork, Clients, Industries, Contact, Footer
├── i18n/content.ts             # EN + ES copy
├── pages/index.astro           # EN (/)
└── pages/es/index.astro        # ES (/es/)
```

## Editing content

All copy lives in `src/i18n/content.ts`. To add a new client, edit `t.en.clients.items` and `t.es.clients.items`.

## i18n

Two statically generated routes: `/` (EN) and `/es/` (ES). Toggle in the nav is a plain link — no client-side JS.
