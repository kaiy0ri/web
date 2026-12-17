// Run: npm test  (node:test, no extra dependencies)
import { test } from "node:test";
import assert from "node:assert/strict";
import { redirectInsecure, redirectOldDomain } from "./redirect.ts";

const TARGET = "https://kaiyori.dev";
const go = (url: string, method = "GET") => redirectOldDomain(new Request(url, { method }), TARGET);

test("apex host: 301 to the same path and query", () => {
  const res = go("https://kamllistos.com/docs/rest-api/?a=1&b=2");
  assert.equal(res?.status, 301);
  assert.equal(res?.headers.get("location"), "https://kaiyori.dev/docs/rest-api/?a=1&b=2");
});

test("www host: 301 and the root path is kept", () => {
  const res = go("https://www.kamllistos.com/");
  assert.equal(res?.status, 301);
  assert.equal(res?.headers.get("location"), "https://kaiyori.dev/");
});

test("HEAD gets 301", () => {
  assert.equal(go("https://kamllistos.com/x", "HEAD")?.status, 301);
});

test("/api/* is redirected too, GET with 301", () => {
  const res = go("https://kamllistos.com/api/changelog?limit=5");
  assert.equal(res?.status, 301);
  assert.equal(res?.headers.get("location"), "https://kaiyori.dev/api/changelog?limit=5");
});

test("non-GET/HEAD methods get 308", () => {
  for (const m of ["POST", "PUT", "PATCH", "DELETE", "OPTIONS"]) {
    const res = go("https://kamllistos.com/api/health?x=1", m);
    assert.equal(res?.status, 308, m);
    assert.equal(res?.headers.get("location"), "https://kaiyori.dev/api/health?x=1", m);
  }
});

test("host match is case-insensitive", () => {
  assert.equal(go("https://KamlListos.com/a")?.status, 301);
});

test("new domain and look-alike hosts are not redirected", () => {
  assert.equal(go("https://kaiyori.dev/"), null);
  assert.equal(go("https://evilkamllistos.com/"), null);
  assert.equal(go("https://kamllistos.com.evil.test/"), null);
});

test("www.kaiyori.dev redirects to the apex", () => {
  const res = go("https://www.kaiyori.dev/security?x=1");
  assert.equal(res?.status, 301);
  assert.equal(res?.headers.get("location"), "https://kaiyori.dev/security?x=1");
});

test("http is upgraded to https, path and query kept", () => {
  const res = redirectInsecure(new Request("http://kaiyori.dev/a/b?x=1"));
  assert.equal(res?.status, 301);
  assert.equal(res?.headers.get("location"), "https://kaiyori.dev/a/b?x=1");
});

test("http POST gets 308; https is left alone", () => {
  assert.equal(redirectInsecure(new Request("http://kaiyori.dev/api", { method: "POST" }))?.status, 308);
  assert.equal(redirectInsecure(new Request("https://kaiyori.dev/")), null);
});
