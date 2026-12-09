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

# Runtime environment variables (resource → Environment Variables)
#
#   RESEND_API_KEY   required — the quote form sends one email per enquiry
#   ENQUIRY_TO       optional — defaults to sales@jdickinson.co.uk
#   ENQUIRY_FROM     optional — must be a sender verified at resend.com
#
# No build-time variables are needed: the site carries no external platform.
ENV WRANGLER_SEND_METRICS=false \
    CI=true

WORKDIR /app

# Dependencies first so this layer caches across code changes.
COPY package.json package-lock.json .npmrc ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 8080

# Serve the built Worker through Vite's preview server, which runs the SSR
# bundle in workerd (@cloudflare/vite-plugin preview) and serves dist/client.
# If preview ever fails, the fallback is:
#   npx wrangler dev --config dist/server/wrangler.json --ip 0.0.0.0 --port 8080
CMD ["npx", "vite", "preview", "--host", "0.0.0.0", "--port", "8080", "--strictPort"]

HEALTHCHECK --interval=30s --timeout=5s --start-period=45s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8080/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
