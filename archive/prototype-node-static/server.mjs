import { createServer } from "node:http";
import { readFile, writeFile, mkdir, access, copyFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const publicDir = join(root, "public");
const dataDir = join(root, "data");
const dbPath = join(dataDir, "db.json");
const seedPath = join(dataDir, "seed.json");
const port = Number(process.env.PORT || 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

async function ensureDb() {
  await mkdir(dataDir, { recursive: true });
  try {
    await access(dbPath);
  } catch {
    await copyFile(seedPath, dbPath);
  }
}

async function readDb() {
  await ensureDb();
  return JSON.parse(await readFile(dbPath, "utf8"));
}

async function writeDb(data) {
  await writeFile(dbPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (!chunks.length) return null;
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function sendJson(res, status, body) {
  res.writeHead(status, { "content-type": types[".json"] });
  res.end(JSON.stringify(body));
}

async function handleApi(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const db = await readDb();

  if (req.method === "GET" && url.pathname === "/api/site") {
    sendJson(res, 200, db);
    return;
  }

  if (req.method === "PUT" && url.pathname === "/api/site") {
    const next = await readBody(req);
    if (!next || !Array.isArray(next.projects) || !Array.isArray(next.posts)) {
      sendJson(res, 400, { error: "Invalid site payload." });
      return;
    }
    await writeDb(next);
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/reset") {
    const seed = JSON.parse(await readFile(seedPath, "utf8"));
    await writeDb(seed);
    sendJson(res, 200, seed);
    return;
  }

  sendJson(res, 404, { error: "API route not found." });
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const requested = url.pathname === "/" ? "/index.html" : url.pathname;
  const safePath = normalize(decodeURIComponent(requested)).replace(/^(\.\.[/\\])+/, "");
  const filePath = join(publicDir, safePath);

  if (!filePath.startsWith(publicDir)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  const stream = createReadStream(filePath);
  stream.on("error", () => {
    createReadStream(join(publicDir, "index.html")).pipe(res);
  });
  res.writeHead(200, { "content-type": types[extname(filePath)] || "application/octet-stream" });
  stream.pipe(res);
}

await ensureDb();

createServer((req, res) => {
  if (req.url?.startsWith("/api/")) {
    handleApi(req, res).catch((error) => sendJson(res, 500, { error: error.message }));
    return;
  }
  serveStatic(req, res);
}).listen(port, () => {
  console.log(`Dev Journey Blog running at http://localhost:${port}`);
});
