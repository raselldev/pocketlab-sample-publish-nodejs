import assert from "node:assert/strict";
import { test } from "node:test";
import app from "../src/index.js";

test("greets the world by default", async () => {
  const res = await app.fetch(new Request("http://localhost/api/hello"));
  assert.deepEqual(await res.json(), { message: "Hello, World!" });
});

test("greets by name", async () => {
  const res = await app.fetch(new Request("http://localhost/api/hello?name=Pocket"));
  assert.deepEqual(await res.json(), { message: "Hello, Pocket!" });
});

test("returns 404 for unknown routes", async () => {
  const res = await app.fetch(new Request("http://localhost/api/nope"));
  assert.equal(res.status, 404);
});
