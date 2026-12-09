// Local smoke check: runs the built Worker bundle (dist/server/index.js) under
// plain Node instead of workerd, so the SSR output can be verified on machines
// where workerd will not start (e.g. macOS < 13.5). Assets (/assets/*) are NOT
// served here — workerd serves those in the real deployment.
import { writeFile } from "node:fs/promises";
import { register } from "node:module";

// Must happen before the bundle is imported: resolves "cloudflare:workers" to a stub.
register("./cloudflare-loader.mjs", { parentURL: import.meta.url });

const mod = await import(new URL("../dist/server/index.js", import.meta.url));
const worker = mod.default;

const target = process.argv[2] ?? "/";
const res = await worker.fetch(new Request(`http://localhost${target}`));
const body = await res.text();

console.log(`status=${res.status} bytes=${body.length}`);
const titleMatch = body.match(/<title>(.*?)<\/title>/s);
console.log(`title=${titleMatch ? titleMatch[1] : "NO <title>"}`);
console.log(`has_root_div=${/<div id="root"|<body[^>]*>/.test(body)} sections=${(body.match(/<section/g) ?? []).length}`);

await writeFile("/tmp/dickinson-ssr.html", body);
if (res.status !== 200) {
  console.error(body.slice(0, 2000));
  process.exit(1);
}
