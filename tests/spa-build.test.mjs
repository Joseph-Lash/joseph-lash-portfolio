import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("build emits a Vite SPA entry document", async () => {
  const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");

  assert.match(html, /id="root"/);
  assert.match(html, /Joseph Lash/);
  assert.match(html, /portfolio-logo-final\.png/);
  assert.match(html, /<script[^>]+type="module"/);
});

test("Vercel sends direct route requests to the SPA", async () => {
  const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));

  assert.deepEqual(config.rewrites, [{ source: "/(.*)", destination: "/index.html" }]);
});

test("the React router declares every public page", async () => {
  const app = await readFile(new URL("../src/App.tsx", import.meta.url), "utf8");

  for (const route of ["/", "/about", "/projects", "/experience"]) {
    assert.match(app, new RegExp(`path=["']${route.replace("/", "\\/")}["']`));
  }
});
