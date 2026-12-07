# Portfolio

Source for Shantanu Das's portfolio website: backend developer (FastAPI, PyTorch).

**Status:** the site is built. The contact form and analytics switch on once configured; it is not deployed yet.

## Stack

Astro, TypeScript and Tailwind CSS, built as a static site for Cloudflare Workers static assets.

## Run locally

Requires Node.js 24.

```bash
npm ci
npm run dev
```

The contact form and analytics are off unless set in `.env`; see `.env.example`.

## Checks

```bash
npm run format:check
npm run lint
npm run check
npm run build
npx playwright install chromium
npm test        # Playwright and axe
npm run lhci    # Lighthouse CI
```
