// Local development only. On PocketLab the app serves public/ and runs the function itself.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import app from "./src/index.js";

const port = process.env.PORT ?? 3000;

createServer(async (req, res) => {
  if (req.url.startsWith("/api")) {
    const response = await app.fetch(new Request(`http://localhost:${port}${req.url}`, { method: req.method }));
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(await response.text());
  } else if (req.url === "/") {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(await readFile("public/index.html"));
  } else {
    res.writeHead(404).end("Not found");
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
