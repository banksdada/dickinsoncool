// The Worker's entry: TanStack Start's default handler, wrapped to add
// security headers to every response (global_test.md #4). CSP ships as
// Report-Only until violations are monitored.
import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";

const handlerFetch = createStartHandler(defaultStreamHandler);

export default {
  fetch: async (...args) => {
    const res = await handlerFetch(...args);
    const headers = new Headers(res.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "camera=(), geolocation=()");
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    headers.set(
      "Content-Security-Policy-Report-Only",
      "default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; " +
        "img-src 'self' data: blob: https:; style-src 'self' 'unsafe-inline'; " +
        "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com; " +
        "font-src 'self' data:; connect-src 'self' https://challenges.cloudflare.com"
    );
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  },
};
