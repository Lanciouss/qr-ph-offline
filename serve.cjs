const { readFile } = require("node:fs/promises");
const { createServer } = require("node:http");
const { join } = require("node:path");

const [address, port, mode] = process.argv.slice(2);
const filename = mode === "--team" ? "index.html" : "QR-Ph-Offline.html";
const page = join(__dirname, ...(mode === "--team" ? ["dist", filename] : [filename]));

if (!address || !port) {
  throw new Error("Usage: node serve.cjs <bind address> <port>");
}

createServer(async (request, response) => {
  const pathname = request.url.split("?")[0];
  if (pathname !== "/" && pathname !== "/" + filename) {
    response.writeHead(404).end();
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  try {
    const html = await readFile(page);
    response.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Length": html.length,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    }).end(request.method === "GET" ? html : undefined);
  } catch (error) {
    console.error(error.message);
    response.writeHead(503).end();
  }
}).listen(Number(port), address);
