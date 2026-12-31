import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../src/worker.js", import.meta.url), "utf8");
const moduleUrl = `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
const { default: worker } = await import(moduleUrl);

const env = { ALLOWED_ORIGIN: "https://toslengball.com", OPENAI_API_KEY: "test-key" };
const request = (method, body, extraHeaders = {}, origin = env.ALLOWED_ORIGIN) =>
  new Request("https://worker.example/api/chat", {
    method,
    headers: {
      ...(origin ? { Origin: origin } : {}),
      ...(body !== undefined ? { "content-type": "application/json" } : {}),
      ...extraHeaders
    },
    body: body === undefined ? undefined : body
  });

test("rejects requests from origins outside the allow-list", async () => {
  const response = await worker.fetch(request("POST", JSON.stringify({ messages: [] }), {}, "https://evil.example"), env);
  assert.equal(response.status, 403);
  assert.equal(response.headers.get("access-control-allow-origin"), null);
});

test("allows valid CORS preflight requests", async () => {
  const response = await worker.fetch(request("OPTIONS", undefined, {
    "access-control-request-method": "POST",
    "access-control-request-headers": "content-type"
  }), env);
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), env.ALLOWED_ORIGIN);
  assert.match(response.headers.get("access-control-allow-methods"), /POST/);
});

test("rejects unsupported preflight headers", async () => {
  const response = await worker.fetch(request("OPTIONS", undefined, {
    "access-control-request-method": "POST",
    "access-control-request-headers": "authorization"
  }), env);
  assert.equal(response.status, 403);
});

test("rejects methods other than POST and OPTIONS", async () => {
  const response = await worker.fetch(request("GET"), env);
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "POST, OPTIONS");
});

test("rejects invalid message payloads before contacting the provider", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = () => { throw new Error("provider must not be called"); };
  try {
    const response = await worker.fetch(request("POST", JSON.stringify({ messages: [{ role: "system", content: "no" }] })), env);
    assert.equal(response.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("enforces the body limit even without Content-Length", async () => {
  const large = JSON.stringify({ messages: [{ role: "user", content: "x".repeat(12_100) }] });
  const response = await worker.fetch(request("POST", large), env);
  assert.equal(response.status, 413);
});

test("returns service unavailable when the provider key is missing", async () => {
  const response = await worker.fetch(
    request("POST", JSON.stringify({ messages: [{ role: "user", content: "Hello" }] })),
    { ALLOWED_ORIGIN: env.ALLOWED_ORIGIN }
  );
  assert.equal(response.status, 503);
});

test("returns a sanitized gateway error when the provider fails", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response("sensitive upstream detail", { status: 500 });
  try {
    const response = await worker.fetch(
      request("POST", JSON.stringify({ messages: [{ role: "user", content: "Hello" }] })),
      env
    );
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { error: "AI temporarily unavailable" });
  } finally {
    globalThis.fetch = originalFetch;
  }
});


test("returns a successful reply and forwards only validated messages", async () => {
  const originalFetch = globalThis.fetch;
  let upstreamRequest;
  globalThis.fetch = async (url, options) => {
    upstreamRequest = { url, options, body: JSON.parse(options.body) };
    return Response.json({ choices: [{ message: { content: "  Hello from the club.  " } }] });
  };
  try {
    const response = await worker.fetch(
      request("POST", JSON.stringify({ messages: [{ role: "user", content: " Hello " }] })),
      env
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { reply: "Hello from the club." });
    assert.equal(upstreamRequest.url, "https://api.openai.com/v1/chat/completions");
    assert.deepEqual(upstreamRequest.body.messages.at(-1), { role: "user", content: "Hello" });
    assert.equal(upstreamRequest.options.headers.authorization, "Bearer test-key");
    assert.ok(upstreamRequest.options.signal);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("rejects malformed JSON and unsupported content types", async () => {
  const malformed = await worker.fetch(request("POST", "{not-json"), env);
  assert.equal(malformed.status, 400);
  const unsupported = await worker.fetch(
    request("POST", JSON.stringify({ messages: [{ role: "user", content: "Hello" }] }), {
      "content-type": "text/plain"
    }),
    env
  );
  assert.equal(unsupported.status, 415);
});

test("rejects missing origins and invalid message counts", async () => {
  const missingOrigin = await worker.fetch(
    request("POST", JSON.stringify({ messages: [{ role: "user", content: "Hello" }] }), {}, null),
    env
  );
  assert.equal(missingOrigin.status, 403);
  const tooMany = await worker.fetch(
    request("POST", JSON.stringify({ messages: Array.from({ length: 11 }, () => ({ role: "user", content: "x" })) })),
    env
  );
  assert.equal(tooMany.status, 400);
});

test("rejects conversations exceeding the aggregate character limit", async () => {
  const messages = Array.from({ length: 5 }, () => ({ role: "user", content: "x".repeat(1_700) }));
  const response = await worker.fetch(request("POST", JSON.stringify({ messages })), env);
  assert.equal(response.status, 413);
});

test("does not expose upstream response bodies or credentials in error responses", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response("secret diagnostic and test-key", { status: 500 });
  try {
    const response = await worker.fetch(
      request("POST", JSON.stringify({ messages: [{ role: "user", content: "Hello" }] })),
      env
    );
    const body = await response.text();
    assert.equal(response.status, 502);
    assert.equal(body.includes("secret diagnostic"), false);
    assert.equal(body.includes("test-key"), false);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
