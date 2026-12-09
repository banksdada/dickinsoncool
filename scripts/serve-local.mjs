// Local preview under plain Node: serves the built static assets from
// dist/client and renders every other path through the Worker bundle. Use it
// where workerd cannot run (macOS < 13.5) — the real deployment serves the
// same bundle through wrangler/workerd inside Docker.
//
//   npm run build && node scripts/serve-local.mjs   # http://127.0.0.1:4173
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, normalize } from "node:path";

const PORT = Number(process.env.PORT ?? 4173);
const CLIENT_DIR = new URL("../dist/client/", import.meta.url);
const worker = (await import(new URL("../dist/server/index.js", import.meta.url))).default;

const TYPES = {
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
};

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://127.0.0.1:${PORT}`);
  // Anything that exists in dist/client (hashed assets, public/ images) is
  // served straight from disk; everything else goes to the SSR handler.
  const rel = normalize(url.pathname.slice(1)).replace(/^(\.\.[/\\])+/, "");
  try {
    const data = await readFile(new URL(rel, CLIENT_DIR));
    res.writeHead(200, { "content-type": TYPES[extname(rel)] ?? "application/octet-stream" });
    res.end(data);
    return;
  } catch {
    // not a static file — fall through to the Worker
  }
  try {
    const method = req.method ?? "GET";
    let body;
    if (!["GET", "HEAD"].includes(method)) {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      body = new Uint8Array(Buffer.concat(chunks));
    }
    const upstream = await worker.fetch(new Request(url, { method, headers: req.headers, body }));
    res.writeHead(upstream.status, Object.fromEntries(upstream.headers));
    res.end(Buffer.from(await upstream.arrayBuffer()));
  } catch (err) {
    console.error(err);
    res.writeHead(500).end("render failed");
  }
}).listen(PORT, "127.0.0.1", () => console.log(`local preview: http://127.0.0.1:${PORT}/`));
