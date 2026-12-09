// Stand-in for Node's "cloudflare:workers" — only what Base44's managed
// error-capture module imports: `env` (read from the process environment) and
// `waitUntil` (just keeps the promise alive for the length of a smoke test).
export const env = new Proxy({}, { get: (_target, key) => process.env[key] });
export const waitUntil = (promise) => promise;
