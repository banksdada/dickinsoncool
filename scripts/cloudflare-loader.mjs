// Loader hooks for scripts/ssr-check.mjs: reroute "cloudflare:workers" to the
// stub in this directory so the built Worker bundle loads under plain Node.
export async function resolve(specifier, context, next) {
  if (specifier === "cloudflare:workers") {
    return { url: new URL("./cloudflare-stub.mjs", import.meta.url).href, shortCircuit: true };
  }
  return next(specifier, context);
}
