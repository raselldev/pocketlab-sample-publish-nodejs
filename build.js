// Produces the PocketLab bundle: dist/public (static files) and dist/api/index.js (function).
import { cp, rm } from "node:fs/promises";
import { build } from "esbuild";

await rm("dist", { recursive: true, force: true });
await cp("public", "dist/public", { recursive: true });
await build({
  entryPoints: ["src/index.js"],
  outfile: "dist/api/index.js",
  bundle: true,
  format: "esm",
  target: "safari16",
});
