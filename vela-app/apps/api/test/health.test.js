import { test } from "node:test";
import assert from "node:assert/strict";
import { buildApp } from "../src/server.js";

test("GET /health returns ok", async () => {
  const app = buildApp();
  const res = await app.inject({ method: "GET", url: "/health" });
  assert.equal(res.statusCode, 200);
  const body = res.json();
  assert.equal(body.ok, true);
  assert.equal(body.service, "api");
  await app.close();
});

test("unknown route uses ADR-0004 error shape", async () => {
  const app = buildApp();
  const res = await app.inject({ method: "GET", url: "/nope" });
  assert.equal(res.statusCode, 404);
  const body = res.json();
  assert.equal(typeof body.error.code, "string");
  assert.equal(typeof body.error.message, "string");
  await app.close();
});
