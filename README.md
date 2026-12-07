# Portfolio

Source for Shantanu Das's portfolio website: backend developer (FastAPI, PyTorch).

**Status:** project setup complete. The page is a placeholder while the site is being built.

## Stack

Astro, TypeScript and Tailwind CSS, built as a static site for Cloudflare Workers static assets.

## Run locally

Requires Node.js 24.

```bash
npm ci
npm run dev
```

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
