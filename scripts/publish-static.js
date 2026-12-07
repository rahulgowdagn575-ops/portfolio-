import { cpSync, readdirSync } from 'node:fs';

// Keep the repository root ready for static hosting (including GitHub Pages).
for (const entry of readdirSync('dist')) {
  cpSync(`dist/${entry}`, entry, { recursive: true });
}

