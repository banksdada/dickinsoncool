# AGENTS.md

## Project context

The J Dickinson & Sons website: a single-page TanStack Start app (React 19,
plain JavaScript — no TypeScript), server-side rendered into a Cloudflare
Worker bundle and deployed to Coolify in Docker. Treat this as user-owned
application code: keep changes focused on the request and preserve the
conventions below.

There is no backend platform. The site is self-contained: content lives in
`src/lib/site-data.js`, images in `public/img/`, and the only server-side
logic is the enquiry email.

## Key files

| File | Role |
|---|---|
| `src/routes/index.jsx` | the whole page (`/`); one component, sections imported from `src/components/site/` |
| `src/routes/__root.jsx` | the HTML document (`<head>` via `HeadContent`, `<Scripts />`), shared meta, providers. There is **no index.html** |
| `src/lib/site-data.js` | all copy and data — skip sizes, FAQs, areas, reviews, image paths |
| `src/lib/server-fns.js` | `submitEnquiry`, the only server function: validates with zod, sends email via Resend |
| `src/components/site/EnquiryForm.jsx` | the quote form; calls `submitEnquiry` and shows the sent/error states |
| `src/server.js` | the Worker entry — `createStartHandler(defaultStreamHandler)` |
| `src/start.js` | the Start instance; no middleware installed |
| `src/components/ui/*` | shadcn/ui kit; `image.jsx` is a plain `<img>` wrapper |
| `src/index.css` + `tailwind.config.js` | design tokens (Archivo/Inter via Google Fonts) |
| `vite.config.js` | `resolve.alias` (`@/` → `src/`), `cloudflare({ viteEnvironment: { name: "ssr" } })`, `tanstackStart()`, `react()` — do not remove or reorder |
| `wrangler.jsonc` | Worker entry (`src/server.js`), `nodejs_compat` — keep `main` |
| `Dockerfile` | builds and serves the site; container port **8080** |
| `scripts/` | `ssr-check.mjs` (`npm run smoke`) and `serve-local.mjs` (`npm run serve:local`) run the built Worker under plain Node |

`src/routeTree.gen.ts` is generated on every dev/build run — never edit or
commit it.

## Conventions

- Plain JavaScript with JSX, no TypeScript. Components are function
  components; section components live in `src/components/site/`.
- All site copy and data go in `src/lib/site-data.js`, not inline in
  components.
- New images go in `public/img/` and are referenced by path
  (`/img/name.png`) — never by external URL.
- The `@/` alias points at `src/` (defined in `vite.config.js`).

## The quote form

`submitEnquiry` is a TanStack server function (`createServerFn`), called from
the browser like a normal async function. It zod-validates the payload and
POSTs to `https://api.resend.com/emails`. Env at runtime:

- `RESEND_API_KEY` — required; without it the handler logs and throws, and
  the form shows its "call us" fallback.
- `ENQUIRY_TO` — defaults to `sales@jdickinson.co.uk`.
- `ENQUIRY_FROM` — must be a sender verified in Resend.

Never log the API key or the full payload. Errors are logged server-side
only; the visitor sees a generic message with the phone number.

## Commands

```bash
npm ci
npm run build        # dist/server (Worker) + dist/client (assets)
npm run serve:local  # SSR + static under Node, http://127.0.0.1:4173
npm run smoke        # one-shot SSR check
npm run lint         # eslint (must pass before commit)
npm run dev          # vite dev — needs workerd (macOS 13.5+)
```

## Deploy

Coolify, Dockerfile build pack, container port 8080 — see `COOLIFY.md`. The
image builds in `node:24-bookworm-slim` and serves with `vite preview`, which
runs the Worker in workerd.
