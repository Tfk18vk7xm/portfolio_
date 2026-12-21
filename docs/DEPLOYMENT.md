# Deployment Guide (Free / Low-Cost Options)

This is a static Vite + React SPA after `npm run build`. Output folder: `dist/`.

## Option A — GitHub Pages (free)

1. Push this repository to GitHub.
2. If the site is served from `https://<user>.github.io/<repo>/`, set Vite base:

```ts
// vite.config.ts
export default defineConfig({
  base: '/<repo-name>/',
  plugins: [react(), tailwindcss()],
})
```

3. Add a GitHub Actions workflow (example):

```yaml
# .github/workflows/deploy.yml
name: Deploy Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

4. Repo → Settings → Pages → Source: **GitHub Actions**.

5. For client-side routes (`/career`, `/projects/...`), GitHub Pages needs SPA fallback. With the Actions artifact approach, add `public/404.html` that redirects to `index.html`, or use HashRouter if you want zero server config:

```ts
// alternative: HashRouter in App.tsx if Pages rewrite is painful
```

A simple `404.html` copy of `index.html` often works for GH Pages project sites.

## Option B — Cloudflare Pages (free)

1. Connect the GitHub repo in Cloudflare Pages.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Framework preset: Vite
5. Add SPA redirect rule: `/* /index.html 200`

## Option C — Netlify (free tier)

1. Connect repo or drag-and-drop `dist`.
2. Build: `npm run build` · Publish: `dist`
3. Add `public/_redirects`:

```text
/*    /index.html   200
```

## Option D — Vercel (free hobby)

1. Import repo → Framework Preset Vite → Deploy.
2. Rewrites for SPA are usually automatic.

## Local production check

```bash
npm run build
npm run preview
```

## Custom domain (optional)

All of the above support custom domains. DNS is free at most registrars; domain purchase is the only typical cost.

## Checklist before going live

- [ ] Replace contact placeholders in `src/data/profile.ts`
- [ ] Replace experience/education placeholders
- [ ] Replace resume PDF
- [ ] Point project `repoUrl` values to real repos
- [ ] Update `canonical` / OG URLs in `index.html`
- [ ] Confirm AZ-104 still marked in progress unless passed
