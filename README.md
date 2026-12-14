# Código Once

Astro generates English at `/` and Spanish at `/es/`. Run `npm ci`, then `npm run dev`. Run `npm run build` and `npm run preview` for a production preview. Cloudflare Pages serves `dist/` and applies `public/_headers`.

## Content and brand

Edit both locales in `src/i18n/content.ts`. The logos link to matching project descriptions. Each project ID must match its SVG name in `public/projects` and the keys in both translations. Threshold has no live link.

The full wordmarks and square badge are in `public/brand`. Use `public/favicon.svg` for the mark alone. The Andes illustration was generated for the brand. The portrait comes from the AgentLayer team page. Project marks come from the corresponding project websites.

## AgentLayer

`src/components/AgentChat.astro` uses the public Chat Web embed for codigoonce.agentlayer.cl. The existing ec_pk_ identifier is intended for browsers. To rotate it, set `PUBLIC_AGENTLAYER_WIDGET_KEY` at build time. Never put a private key in the site.

The component configures the widget locally so the greeting and quick replies follow the page language. AgentLayer manages responses, forms and tickets. The ticket confirmation and status page can be in Spanish. The widget stores the browser ID for the tab. Opening chat does not send a question. Selecting a quick reply sends it immediately. Use the dashboard to restrict allowed origins to production and any authorized test hosts.

## Release checks

Check the page and project links in each language, at desktop and mobile widths. Check the chat launcher, close button and email fallback. The chat service is live even in local previews. Obtain approval before creating a test ticket.
