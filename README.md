# Michal Krbec’s portfolio

Five bilingual React pages built to static HTML with Astro. Use the Node version required by the installed Astro release and install dependencies with `npm ci`.

- `npm run dev` starts the development server.
- `npm run build` generates `dist/`, including the existing HTML URLs, extensionless directory aliases and public assets.
- `npm run preview` serves the production build locally.

Publish the contents of `dist/` at the site root. The host needs only a static file server. Public files (including the domain verification HTML) live in `public/`.

## Browser smoke test

With the production build served on localhost:4182 and ChromeDriver on localhost:9536, run `python3 scripts/check-browser.py`. It opens an isolated headless Chromium session.
