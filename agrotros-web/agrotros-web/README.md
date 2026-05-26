# Agrotros — Web Design

Premium farm-to-customer delivery platform — desktop web experience.

Built with React 19, TanStack Start, TanStack Router, Tailwind CSS v4, and Radix UI.

## Pages

- `/` → redirects to the buyer dashboard
- `/web` — Buyer dashboard (home, categories, hero, featured, subscription, trending, farmer story)
- `/web/wishlist` — Saved items with loading, empty, and error states
- `/web/notifications` — Inbox with filters, preferences, and DND scheduling

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  assets/         — Hero and product imagery
  components/
    WebShell.tsx  — Shared header, nav, and footer
    ui/           — Radix-based primitives
  lib/
    products.ts   — Product catalog data
  routes/
    __root.tsx    — Root layout and metadata
    index.tsx     — Redirect to /web
    web.tsx       — Buyer dashboard
    web.wishlist.tsx
    web.notifications.tsx
  styles.css      — Design tokens and Tailwind configuration
```

## Design tokens

All colors, gradients, shadows, and motion variables live in `src/styles.css`
using OKLCH and CSS custom properties. Tailwind v4 reads them via `@theme`.

© Agrotros. All rights reserved.
