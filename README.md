# javad98 — three RyanCV sites, one repo

One repository, three Cloudflare Workers, three independent static sites.
Every site follows the same layout: **`source/` holds the code, `deploy/` holds the
Wrangler config** that ships it.

## Layout

```
.
├── wrangler.toml, worker.js          ← javad98-portfolio  (shortcut, deploys deepseek1107-ryancv/source/v1)
│
├── deepseek1107-ryancv/              ← site 1: javad98.ir
│   ├── source/v1/                    ← index.html, cv.html, assets/
│   └── deploy/v1/                    ← wrangler.toml + worker.js
│
├── deepseek-ryancv/                  ← site 2: deepseek-ryancv.javad98pn.workers.dev
│   ├── source/v1/
│   └── deploy/v1/
│
└── HY4-ryancv/                       ← site 3: hy4-ryancv.javad98pn.workers.dev
    ├── source/v1/
    └── deploy/v1/
```

## Workers

| Site | Worker name | Address | Deploy config |
| --- | --- | --- | --- |
| javad98.ir | `javad98-portfolio` | https://javad98.ir (custom domain) | root `wrangler.toml` **or** `deepseek1107-ryancv/deploy/v1/wrangler.toml` |
| DeepSeek variant | `deepseek-ryancv` | https://deepseek-ryancv.javad98pn.workers.dev | `deepseek-ryancv/deploy/v1/wrangler.toml` |
| HY4 variant | `hy4-ryancv` | https://hy4-ryancv.javad98pn.workers.dev | `HY4-ryancv/deploy/v1/wrangler.toml` |

## Deploy

```bash
# javad98.ir (root shortcut — unchanged workflow)
npx wrangler deploy

# the two model variants
npx wrangler deploy -c deepseek-ryancv/deploy/v1/wrangler.toml
npx wrangler deploy -c HY4-ryancv/deploy/v1/wrangler.toml
```

Check what a config would ship, without deploying:

```bash
npx wrangler deploy --dry-run -c deepseek-ryancv/deploy/v1/wrangler.toml
```

## Rules

1. **`source/vN` is frozen once deployed.** Never edit an old version in place —
   copy it to `source/vN+1`, edit there, add `deploy/vN+1` with the same two files.
   `deploy/vN` points at `../../source/vN`; the old pair stays as the archive.
2. **Paths inside `wrangler.toml` are relative to that file** (Wrangler v3+), so
   `directory = "../../source/v1"` always means the sibling `source/v1`.
3. **One domain or route per Worker.** A hostname+path cannot be attached to two
   Workers at once, so each site keeps its own address.
4. **`deploy/vN` is the only place a Worker name lives.** Changing a Worker's
   name means editing that file, nothing else.

## Files inside a site

| Path | What it is |
| --- | --- |
| `source/vN/index.html` | Single page: About, Resume, Works, Contact |
| `source/vN/assets/styles.css` | Theme variables (`[data-theme]`, `[data-accent]`) and layout |
| `source/vN/assets/app.js` | Theme switcher, mobile menu, scroll spy, contact form |
| `source/vN/cv.html` | Printable CV (Print / Save as PDF) |
| `deploy/vN/worker.js` | Worker entry: assets, security headers, www redirect |
| `deploy/vN/wrangler.toml` | Worker name, assets directory, compatibility date |

The theme choice is stored in `localStorage` (`javad98-theme`); default is dark + blue.

## Notes

- The contact form opens the visitor's mail app (`mailto:`) — nothing is stored server-side.
- `kar.javad98.ir` is a separate project (`atolye`) and is not touched by this repo.
- `source/v1` of the two variant sites is still empty (`.gitkeep`), waiting for its copy.
