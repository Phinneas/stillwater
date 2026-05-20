# Stillwater — Astro Meditation & Mindfulness Template

A warm, opinionated Astro theme for meditation, breathwork, and journaling content sites. Built with personality — Fraunces + Instrument Sans, a lime cream / dusty grape / steel blue palette, a breathing circle hero, and a bento-style layout.

## Features

- Animated breathing circle hero — interactive, no dependencies
- Bento pillar grid for content categories
- Bento journal card grid with real post images
- Fully responsive
- MDX support for rich article content
- Paginated post listing and tag pages
- Google Fonts (Fraunces + Instrument Sans) — swap freely
- Tailwind CSS + @tailwindcss/typography for prose
- Sitemap via @astrojs/sitemap
- All brand copy configurable from `src/consts.ts`

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Configuration

**Everything brand-specific lives in `src/consts.ts`:**

```ts
export const SITE_TITLE = "Your Site Name";
export const SITE_DESCRIPTION = "Your site description";
export const SITE_TAGLINE = "Your tagline";
export const HERO_TRUST = "Your trust statement";
export const PILLARS = [ ... ];   // Three content pillars
export const FEATURED = { ... };  // Featured article card
export const NEWSLETTER = { ... }; // Newsletter section copy
```

**Site URL** — set `site` in `astro.config.mjs` before deploying:
```js
export default defineConfig({
  site: "https://your-domain.com",
```

## Adding Posts

Create `.md` or `.mdx` files in `src/content/posts/`. The filename becomes the URL slug.

```md
---
title: "Your Post Title"
description: "A short description shown in cards and meta tags."
pubDate: 2024-11-01
cover: "https://images.unsplash.com/photo-xxx?w=800"
coverAlt: "Alt text for the image"
tags: ["meditation", "beginners"]
category: ["meditation"]
author: "Your Name"
---

Your post content here...
```

## Colours

All colours are CSS custom properties in `src/pages/index.astro` and `src/layouts/BaseLayout.astro`. Change them once in `:root` and they propagate everywhere.

| Variable | Default | Role |
|----------|---------|------|
| `--bg-primary` | `#FAFFD8` | Page background |
| `--bg-secondary` | `#ECFFB0` | Section backgrounds |
| `--text-primary` | `#54577C` | Headings, body |
| `--accent-sage` | `#4A7B9D` | Links, tags, active states |
| `--accent-grape` | `#54577C` | Dark pillar card |
| `--accent-amber` | `#FFB100` | Primary CTAs, breathing circle |

## Newsletter Integration

The form in `index.astro` has `onsubmit="return false;"` as a placeholder. Replace with your email provider (Mailchimp, ConvertKit, Resend, etc.).

## Deploying

Works with any static host — Netlify, Vercel, Cloudflare Pages, GitHub Pages.

```bash
npm run build
# Output is in /dist
```

## License

MIT — use it, adapt it, sell what you build with it.
