# javad98 — three RyanCV sites, one repo

One repository, three Cloudflare Workers, three independent static sites.
Every site follows the same layout: **`source/` holds the code, `deploy/` holds the
Wrangler config** that ships it.

## Version folders: `v1.1 … v1.100`, then `v2`

Every site is versioned the same way, in both `source/` and `deploy/`:

| Folder | Meaning |
| --- | --- |
| `v1.1`, `v1.2`, … `v1.100` | releases inside major version 1 |
| `v2` | the major bump that follows `v1.100` (its minors are then `v2.1 … v2.100`) |
| `v3` | after `v2.100`, and so on |

Rules of thumb:

- The **first** release of a site is `v1.1`, never `v1` — numbering starts at `.1`.
- `v1.100` is the last minor of major 1; the next folder is the bare major `v2`.
- `source/vN.M` and `deploy/vN.M` always share the **same number**. A version is the
  pair of them, never one without the other.

## Layout

```
.
├── wrangler.toml, worker.js          ← javad98-portfolio  (shortcut, deploys deepseek1107-ryancv/source/v1.1)
│
├── deepseek1107-ryancv/              ← site 1: javad98.ir
│   ├── source/v1.1/                  ← index.html, cv.html, assets/
│   └── deploy/v1.1/                  ← wrangler.toml + worker.js
│
├── deepseek-ryancv/                  ← site 2: deepseek-ryancv.javad98pn.workers.dev
│   ├── source/v1.1/
│   └── deploy/v1.1/
│
└── HY4-ryancv/                       ← site 3: hy4-ryancv.javad98pn.workers.dev
    ├── source/v1.1/
    └── deploy/v1.1/
```

## Workers

| Site | Worker name | Address | Deploy config |
| --- | --- | --- | --- |
| javad98.ir | `javad98-portfolio` | https://javad98.ir (custom domain) | root `wrangler.toml` **or** `deepseek1107-ryancv/deploy/v1.1/wrangler.toml` |
| DeepSeek variant | `deepseek-ryancv` | https://deepseek-ryancv.javad98pn.workers.dev | `deepseek-ryancv/deploy/v1.1/wrangler.toml` |
| HY4 variant | `hy4-ryancv` | https://hy4-ryancv.javad98pn.workers.dev | `HY4-ryancv/deploy/v1.1/wrangler.toml` |

## Deploy

```bash
# javad98.ir (root shortcut — unchanged workflow)
npx wrangler deploy

# the two model variants
npx wrangler deploy -c deepseek-ryancv/deploy/v1.1/wrangler.toml
npx wrangler deploy -c HY4-ryancv/deploy/v1.1/wrangler.toml
```

Check what a config would ship, without deploying:

```bash
npx wrangler deploy --dry-run -c deepseek-ryancv/deploy/v1.1/wrangler.toml
```

## Making a new version

```bash
# 1. copy the frozen pair to the next number
cp -r deepseek-ryancv/source/v1.1 deepseek-ryancv/source/v1.2
cp -r deepseek-ryancv/deploy/v1.1 deepseek-ryancv/deploy/v1.2

# 2. point the new deploy config at the new source
sed -i 's|source/v1\.1|source/v1.2|g' deepseek-ryancv/deploy/v1.2/wrangler.toml

# 3. edit only inside source/v1.2, then deploy that config
npx wrangler deploy -c deepseek-ryancv/deploy/v1.2/wrangler.toml
```

At `v1.100` the next folder is `v2` (then `v2.1`, `v2.2`, …).

## Rules

1. **A released `source/vN.M` is frozen.** Never edit a version that has been deployed —
   copy it to the next number and edit there.
2. **`deploy/vN.M` points at `../../source/vN.M`** — same number, always.
3. **Paths inside `wrangler.toml` are relative to that file** (Wrangler v3+), so
   `directory = "../../source/v1.1"` always means the sibling `source/v1.1`.
4. **One domain or route per Worker.** A hostname+path cannot be attached to two
   Workers at once, so each site keeps its own address.
5. **`deploy/vN.M/wrangler.toml` is the only place a Worker name lives.** Changing a
   Worker's name means editing that file, nothing else.

## Files inside a site

| Path | What it is |
| --- | --- |
| `source/vN.M/index.html` | Single page: About, Resume, Works, Contact |
| `source/vN.M/assets/styles.css` | Theme variables (`[data-theme]`, `[data-accent]`) and layout |
| `source/vN.M/assets/app.js` | Theme switcher, mobile menu, scroll spy, contact form |
| `source/vN.M/cv.html` | Printable CV (Print / Save as PDF) |
| `deploy/vN.M/worker.js` | Worker entry: assets, security headers, www redirect |
| `deploy/vN.M/wrangler.toml` | Worker name, assets directory, compatibility date |

The theme choice is stored in `localStorage` (`javad98-theme`); default is dark + blue.

## Notes

- The contact form opens the visitor's mail app (`mailto:`) — nothing is stored server-side.
- `kar.javad98.ir` is a separate project (`atolye`) and is not touched by this repo.
- `source/v1.1` of the two variant sites is still empty (`.gitkeep`), waiting for its copy.
