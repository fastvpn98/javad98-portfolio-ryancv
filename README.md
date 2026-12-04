# javad98 — RyanCV portfolio (javad98.ir)

RyanCV-style personal portfolio for **javad98.ir**, served as static assets by a
Cloudflare Worker.

The other two sites (the DeepSeek and HY4 variants) live in their own repositories:
`deepseek-ryancv` and `HY4-ryancv`.

## Layout

```
.
├── wrangler.toml          ← Worker: javad98-portfolio
├── worker.js              ← entry: assets + security headers + www → apex redirect
├── v1/                    ← the site that is served
│   ├── index.html         ← About, Resume, Works, Contact
│   ├── cv.html            ← printable CV (Print / Save as PDF)
│   └── assets/
│       ├── styles.css     ← theme variables ([data-theme], [data-accent])
│       └── app.js         ← theme switcher, mobile menu, scroll spy, contact form
└── README.md
```

## Deploy

```bash
npx wrangler deploy              # deploys Worker javad98-portfolio from ./v1
npx wrangler deploy --dry-run    # show which files would ship, deploy nothing
```

Custom domain `javad98.ir` is attached to the Worker in the dashboard;
`www.javad98.ir` redirects to the apex in `worker.js`.

## Updating the site

Edit the files in `v1/` and deploy. Nothing else is involved — one source folder,
one Worker.

## Notes

- The contact form opens the visitor's mail app (`mailto:`) — nothing is stored server-side.
- Theme choice is stored in `localStorage` (`javad98-theme`); default is dark + blue.
- `kar.javad98.ir` is a separate project (`atolye`) and is not touched by this repo.
