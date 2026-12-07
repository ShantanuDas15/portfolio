import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import type { AstroIntegration } from 'astro';

// Writes dist/_headers for Cloudflare. The script hash and the analytics origin are
// read from the built page, so the policy cannot drift from what the page loads.
export default function securityHeaders(): AstroIntegration {
  return {
    name: 'security-headers',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const html = await readFile(new URL('index.html', dir), 'utf8');
        const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
          ([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`,
        );
        const origins = [...html.matchAll(/<script[^>]*?\ssrc="(https:\/\/[^"]+)"/g)].map(
          ([, src]) => new URL(src).origin,
        );
        // Umami Cloud may report to a different host than the one serving its script;
        // add it here if the browser console shows it being blocked.
        const policy = [
          "default-src 'self'",
          ["script-src 'self'", ...hashes, ...origins].join(' '),
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data:",
          "font-src 'self' data:",
          "media-src 'self'",
          ["connect-src 'self'", ...origins].join(' '),
          'form-action https://formspree.io',
          "frame-ancestors 'none'",
          "base-uri 'self'",
          "object-src 'none'",
        ].join('; ');

        await writeFile(
          new URL('_headers', dir),
          `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: ${policy}

/_astro/*
  Cache-Control: public, max-age=31556952, immutable
`,
        );
      },
    },
  };
}
