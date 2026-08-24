# Open Media Developer Ecosystem Portal (static site)

Astro site that renders markdown **directly from** the sealed collaboration bundle corpus, with no duplicate content to drift.

## Prerequisites

- Node.js ≥ 22.12
- Python 3 for bundle verify

## Branding

Visual language aligned with [Novella](https://www.novella.io/): near-black surfaces, DM Sans + Fragment Mono, blue accent (`#0099ff`), and the official **Novella** lockup (`public/novella-logo-full.png`, sourced from novella.io). This portal uses **Novella** company branding, not the Ella product mark.

**Theme:** use the sun/moon control in the header, or set `localStorage` key `novella-portal-theme` to `light` | `dark`. Default follows system preference on first visit.

## Development

From repo root:

```bash
npm run dev --prefix portal
```

Open http://localhost:4321

## Build

```bash
npm run build --prefix portal
npm run preview --prefix portal
```

Output: `portal/dist/`

## Content source

All docs load from:

```text
collaboration/20260803-ecosystem-portal/
```

See [`src/lib/bundle.ts`](src/lib/bundle.ts) for the path map.

## Verify bundle integrity

Before publishing the site, confirm the corpus seal:

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal
```

## Deploy

### GitHub Pages

1. Set GitHub Action or manual workflow to `npm run build --prefix portal`
2. Publish `portal/dist` as Pages artifact
3. If using project Pages, set `site` base in `astro.config.mjs`:

```js
export default defineConfig({
  site: "https://YOUR_ORG.github.io",
  base: "/djat_x_novella/",
});
```

### Cloudflare Pages (password gate + Wrangler)

The site ships a **password landing page** on Cloudflare Pages (free tier). Default passphrase is configured in [`wrangler.toml`](wrangler.toml) as `SITE_PASSWORD` (currently `ownyourownstory`). Middleware lives in [`functions/_middleware.ts`](functions/_middleware.ts) and is copied into `dist/functions/` on build.

Local preview **with** the gate (after build):

```bash
npm run pages:dev --prefix portal
```

Deploy (requires [Wrangler](https://developers.cloudflare.com/workers/wrangler/) login once):

```bash
cd portal
npm install
npx wrangler login
npm run pages:deploy
```

Wrangler creates or updates the **`novella-open-media-portal`** Pages project. Set `SITE_PASSWORD` in the Cloudflare dashboard (Pages → Settings → Environment variables) to override the committed default.

Sign out of a browser session: `/logout`

**Note:** `npm run dev` does not run the Cloudflare middleware; use `pages:dev` to test auth locally.

### Cloudflare Pages (Git-connected CI)

- Build command: `npm run build --prefix portal`
- Build output directory: `portal/dist`
- Copy or commit the `portal/functions/` tree into the output (this repo’s `postbuild` script copies it automatically)
- Root directory: repository root (or set install/build paths accordingly)

## Routes

| Path | Content |
|------|---------|
| `/` | Hub |
| `/strategy` | OPEN_MEDIA_ECOSYSTEM_STRATEGY.md |
| `/compare/openreel` | Comparison table |
| `/legal` | License layering + PolyForm guide |
| `/developers` | MediaResolver + OTIO bridge |
| `/partners/mediabunny` | Invitation + boundary spec |
| `/partners/artcraft` | ArtCraft invitation + generation boundary |
| `/pathways` | Partnership + ecosystem pathway indexes |
| `/experiments` | H-MEDIA-* / H-ART-* hypotheses |

## Note on `dist/`

Build output is gitignored. The collaboration bundle signer excludes `dist/` from hash binding when under bundle root; this site lives at repo `portal/`, not inside the bundle folder.
