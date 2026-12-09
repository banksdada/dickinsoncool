# Deploying to Coolify

The site is a TanStack Start app that builds to a Cloudflare Worker
(`dist/server`) plus static assets (`dist/client`). The `Dockerfile` builds it
and serves it with Vite's preview server, which runs the SSR bundle in workerd
and forwards the Base44 platform API calls. Container port: **8080**.

## Resource setup

1. **Resources → + New → Git** → repo `github.com/banksdada/dickinson-professional-portfolio`.
2. Build pack: **Dockerfile** (the repo has one at the root).
3. In the resource's **Ports & Domains**, set the container port to `8080`.
4. Deploy. The image installs dependencies, runs `npm run build`, then starts
   `vite preview --host 0.0.0.0 --port 8080`.
5. Health check (already in the Dockerfile): `GET /` must return `200`.

## Build arguments (enquiry form)

The site renders fine without these, but the enquiry form and analytics can
only reach Base44 when they are set. They are baked into the browser bundle at
**build** time, so set them as **build-time variables** (Coolify → resource →
Environment Variables → mark as "Build Variable"):

| Key | Value |
|---|---|
| `VITE_BASE44_APP_ID` | your Base44 app id |
| `VITE_BASE44_APP_BASE_URL` | e.g. `https://base44.app` — the proxy target for `/api/apps/*` |

`VITE_BASE44_APP_BASE_URL` is also read at **runtime**, so set it in the normal
environment tab too. Get both from your Base44 app (dashboard → app settings), or
run `base44 login && base44 link` in this repo, which writes `base44/.app.jsonc`.

Without them: every page renders, but submitting the quote form falls back to
"Something went wrong sending your enquiry. Please call us on …".

## What works locally without Cloudflare tooling

workerd (the Cloudflare runtime) will not start on macOS below 13.5, so these
two commands exist to verify a build on such a machine — they are not what the
container runs:

```bash
npm ci && npm run build
npm run smoke          # runs the Worker bundle under Node: status/title/sections
npm run serve:local    # http://127.0.0.1:4173 — assets + SSR, no platform proxy
```

In the container the real command is `vite preview`, which uses workerd.

## If the container comes up but pages 502

- Check the deployment log for the `npm run build` step — that is where build
  failures surface.
- If `vite preview` exits, fall back to the Worker-only server (no Base44
  proxy, so the enquiry form stops working):

  ```dockerfile
  CMD ["npx", "wrangler", "dev", "--config", "dist/server/wrangler.json", "--ip", "0.0.0.0", "--port", "8080"]
  ```

- Confirm the domain's target port is `8080`, not `4173` or `80`.
