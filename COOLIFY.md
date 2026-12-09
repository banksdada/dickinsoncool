# Deploying to Coolify

The site is a TanStack Start app that builds to a Cloudflare Worker
(`dist/server`) plus static assets (`dist/client`). The `Dockerfile` builds it
and serves it with Vite's preview server, which runs the SSR bundle in
workerd. Container port: **8080**.

## Resource setup

1. **Resources → + New → Git** → repo `github.com/banksdada/dickinsoncool`.
2. Build pack: **Dockerfile** (the repo has one at the root).
3. In the resource's **Ports & Domains**, set the container port to `8080`.
4. Deploy. The image installs dependencies, runs `npm run build`, then starts
   `vite preview --host 0.0.0.0 --port 8080`.
5. Health check (already in the Dockerfile): `GET /` must return `200`.

## Environment variables (resource → Environment Variables)

| Key | Required | Value |
|---|---|---|
| `RESEND_API_KEY` | **yes** | resend.com → API Keys. Without it every page works but submitting the quote form shows "Something went wrong… please call us". |
| `ENQUIRY_TO` | no | where enquiries go — defaults to `sales@jdickinson.co.uk` |
| `ENQUIRY_FROM` | no | must be a sender **verified** in Resend, e.g. `J Dickinson website <sales@jdickinson.co.uk>` |

None of these are build variables — they are read at runtime by the server
function, so the normal Environment tab is enough. There are no build-time
variables at all.

## What works locally without Cloudflare tooling

workerd (the Cloudflare runtime) will not start on macOS below 13.5, so these
two commands exist to verify a build on such a machine — they are not what the
container runs:

```bash
npm ci && npm run build
npm run smoke          # runs the Worker bundle under Node: status/title/sections
npm run serve:local    # http://127.0.0.1:4173 — SSR + static files
```

In the container the real command is `vite preview`, which uses workerd.

## Testing the form after deploy

Submit the quote form with a real-looking address. With `RESEND_API_KEY` set
you get the "Thanks, …" state and an email in `ENQUIRY_TO`'s inbox. Without
it, you get the "Something went wrong… please call us" fallback — that is the
designed failure, not a broken form.

## If the container comes up but pages 502

- Check the deployment log for the `npm run build` step — that is where build
  failures surface.
- If `vite preview` exits, fall back to the Worker-only server:

  ```dockerfile
  CMD ["npx", "wrangler", "dev", "--config", "dist/server/wrangler.json", "--ip", "0.0.0.0", "--port", "8080"]
  ```

- Confirm the domain's target port is `8080`, not `4173` or `80`.
