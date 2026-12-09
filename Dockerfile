# syntax=docker/dockerfile:1
# J Dickinson & Sons — TanStack Start (Cloudflare Worker) image for Coolify.
#
# The app builds to a Worker bundle (dist/server) plus static assets
# (dist/client); dist/server/wrangler.json is a complete, pre-bundled config, so
# the runtime just needs wrangler + workerd to serve it. workerd requires
# glibc 2.35+, which bookworm-slim (2.36) satisfies.
#
#   docker build -t dickinson-portfolio .
#   docker run -p 8080:8080 dickinson-portfolio
#
# Coolify: build preset "Dockerfile", expose/port target 8080.

FROM node:24-bookworm-slim

# Base44 platform params baked into the browser bundle at build time.
# Optional: without them the site renders fine but the enquiry form cannot
# reach the Base44 Enquiry entity (it falls back to "call us").
ARG VITE_BASE44_APP_ID=
ARG VITE_BASE44_APP_BASE_URL=
ARG VITE_BASE44_BACKEND_URL=
ENV VITE_BASE44_APP_ID=${VITE_BASE44_APP_ID} \
    VITE_BASE44_APP_BASE_URL=${VITE_BASE44_APP_BASE_URL} \
    VITE_BASE44_BACKEND_URL=${VITE_BASE44_BACKEND_URL}

# Never report metrics or phone home from the container.
ENV WRANGLER_SEND_METRICS=false \
    CI=true

WORKDIR /app

# Dependencies first so this layer caches across code changes.
COPY package.json package-lock.json .npmrc ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 8080

# Serve the built Worker through Vite's preview server:
#   - runs the SSR bundle in workerd (@cloudflare/vite-plugin preview), and
#   - inherits server.proxy, so /api/apps/* and /api/app-logs/* are forwarded to
#     VITE_BASE44_APP_BASE_URL (set at runtime) instead of hitting the Worker —
#     without it the enquiry form and analytics cannot reach Base44.
# If preview ever fails, the fallback that skips the proxy is:
#   npx wrangler dev --config dist/server/wrangler.json --ip 0.0.0.0 --port 8080
CMD ["npx", "vite", "preview", "--host", "0.0.0.0", "--port", "8080", "--strictPort"]

HEALTHCHECK --interval=30s --timeout=5s --start-period=45s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8080/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
