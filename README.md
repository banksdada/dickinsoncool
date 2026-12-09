# J Dickinson & Sons — website

A one-page marketing site for J Dickinson & Sons (skip hire, Bolton) built with
[TanStack Start](https://tanstack.com/start) (React 19, plain JavaScript),
server-side rendered and deployed to Coolify as a Docker container.

- Route: `src/routes/index.jsx` — the whole page, composed from `src/components/site/*`.
- Content: `src/lib/site-data.js` — copy, skip sizes, FAQs, areas, reviews.
- Images: `public/img/` — served from this repo, no external CDN.
- Quote form: `src/components/site/EnquiryForm.jsx` → `submitEnquiry` server
  function in `src/lib/server-fns.js`, which sends one email per enquiry via
  the Resend API.
- Worker entry: `src/server.js`; Start instance: `src/start.js`.

There is no database and no third-party frontend service: the enquiry *is* the
email.

## Run locally

```bash
npm ci
npm run build        # builds dist/server (Worker) + dist/client (assets)
npm run serve:local  # http://127.0.0.1:4173 — SSR + static files under Node
```

`npm run serve:local` and `npm run smoke` run the built Worker under plain
Node, which is what you want on a Mac where workerd will not start (macOS
below 13.5). In the deployed container the same build runs in workerd via
`vite preview`.

```bash
npm run dev          # vite dev server (needs workerd — not on macOS < 13.5)
npm run lint         # eslint
npm run smoke        # one-shot SSR check: status, title, section count
```

## Deploy

See [COOLIFY.md](COOLIFY.md). Runtime environment variables:

| Key | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | yes | sends the enquiry email |
| `ENQUIRY_TO` | no | defaults to `sales@jdickinson.co.uk` |
| `ENQUIRY_FROM` | no | must be a sender verified at resend.com |

## Notes

- `src/routeTree.gen.ts` is generated on every dev/build run — never edit it.
- `vite.config.js` wires the Cloudflare Vite plugin (the Worker build) and the
  TanStack Start plugin, in that order.
