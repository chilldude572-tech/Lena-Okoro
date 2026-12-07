# Lena Okoro: Clarity & Content Coach

A single-page personal brand site built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

Everything visible on the site lives in `src/data/content.ts`: name, copy, services and prices, testimonials, WhatsApp number, email, social links and image URLs. Components never need to change for a content update.

- WhatsApp number: digits only, international format (`site.whatsapp.number`).
- Images: any `images.unsplash.com` URL works. To use another host, add it to `remotePatterns` in `next.config.mjs`.

## Edit the design

Colors, fonts and spacing are defined once in `tailwind.config.ts` and `src/app/globals.css`.

| Token | Value |
| --- | --- |
| `sand` | `#f7f4ef` background |
| `ink` | `#1f1c19` text |
| `clay` | `#b07d5a` accent |

## Structure

```
src/
  app/          layout (fonts, metadata, JSON-LD), page, global styles
  components/   one file per section, plus Reveal (the only animation primitive)
  data/         content.ts, the single source of truth
  lib/          whatsapp.ts, link builder
```

## Deploy to Netlify

1. Push the repository to GitHub.
2. In Netlify choose **Add new site, Import an existing project** and select it.
3. Keep the detected settings (`npm run build`). Netlify's Next.js runtime is applied automatically.

Set `site.url` in `content.ts` to your final domain so canonical and social metadata are correct.
