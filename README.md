# javad98.ir — portfolio (RyanCV style)

Static personal portfolio in the RyanCV layout, with **dark and light modes × 8 accent
themes** (blue, teal, green, purple, orange, red, pink, yellow).

The chosen theme is stored in `localStorage` (`javad98-theme`); the default is dark + blue.

## Live

- https://javad98.ir — Worker `javad98-portfolio` (production)
- Preview: `javad98-portfolio.javad98pn.workers.dev`

## Stack

- Cloudflare Worker serving `./deepseek1107-ryancv/v1` through the `ASSETS` binding (`worker.js`)
- No build step and no framework: plain HTML, CSS, JS
- `www.javad98.ir` 301-redirects to the apex

## Deploy

```bash
npx wrangler deploy
```

Or attach the repo to Workers Builds (no build command, deploy command `npx wrangler deploy`).

## Files

| Path | What it is |
| --- | --- |
| `deepseek1107-ryancv/v1/index.html` | Single page: About, Resume, Works, Contact |
| `deepseek1107-ryancv/v1/assets/styles.css` | Theme variables (`[data-theme]`, `[data-accent]`) and layout |
| `deepseek1107-ryancv/v1/assets/app.js` | Theme switcher, mobile menu, scroll spy, contact form |
| `deepseek1107-ryancv/v1/cv.html` | Printable CV (Print / Save as PDF) |
| `worker.js` | Worker entry: assets, security headers, www redirect |
| `wrangler.toml` | Worker name, assets directory, compatibility date |

## Editing content

All copy lives in `deepseek1107-ryancv/v1/index.html`. To add an accent, add one rule to `styles.css`
(`[data-accent="name"]{--accent:…;--accent-2:…}`) and one swatch button in the theme
panel in `index.html`.

## Notes

- The contact form opens the visitor's mail app (`mailto:`) — nothing is stored server-side.
- `javad98.ir` is served by this Worker. `kar.javad98.ir` is a separate project
  (`atolye`) and is not touched by this repo.

## Archive

The original (pre-refactor) site source is frozen at
`deepseek1107-ryancv/v1/` — `index.html`, `cv.html`, `assets/styles.css`, `assets/app.js`.
`wrangler.toml` serves the site from that folder, so a deploy still reproduces the live site byte for byte.
