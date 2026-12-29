import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import net from "node:net";
import { join, resolve } from "node:path";
import test from "node:test";

const ROOT = resolve(import.meta.dirname, "..");

const ROUTES = [
  "/",
  "/about",
  "/capabilities",
  "/docs",
  "/download",
  "/integrations",
  "/personal-ai-agent",
  "/releases",
  "/security",
  "/use-cases",
];

function findFreePort() {
  return new Promise((resolvePort, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (!addr || typeof addr === "string") {
        server.close(() => reject(new Error("Could not allocate port")));
        return;
      }
      server.close(() => resolvePort(addr.port));
    });
  });
}

async function waitForServer(url, timeoutMs = 20_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // retry until ready
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Next.js server did not respond at ${url} within ${timeoutMs}ms`);
}

test("all Webpage routes, metadata endpoints, and brand assets serve cleanly", async (t) => {
  assert.equal(existsSync(join(ROOT, ".next", "BUILD_ID")), true, "Run 'npm run build' before 'npm test'.");

  const port = await findFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = join(ROOT, "node_modules", "next", "dist", "bin", "next");

  const proc = spawn(process.execPath, [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)], {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NODE_ENV: "production" },
  });

  t.after(() => {
    if (!proc.killed) proc.kill();
  });

  await waitForServer(baseUrl);

  for (const route of ROUTES) {
    const res = await fetch(`${baseUrl}${route}`);
    assert.equal(res.status, 200, `Expected HTTP 200 for ${route}`);
    const html = await res.text();
    assert.match(html, /<title>.*SPARK.*<\/title>/i, `Missing SPARK title on ${route}`);
    assert.doesNotMatch(html, /__next_error__|NEXT_HTTP_ERROR_FALLBACK/, `Error boundary rendered on ${route}`);
    if (route === "/capabilities") {
      assert.match(html, /Interactive Capability Playground/, "Missing CapabilityPlayground on /capabilities");
    }
    if (route === "/download") {
      assert.match(html, /In-Browser SHA-256 Verifier/, "Missing ChecksumVerifier on /download");
    }
  }

  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  assert.equal(robotsRes.status, 200);
  assert.match(await robotsRes.text(), /Sitemap:/i);

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  assert.equal(sitemapRes.status, 200);
  const sitemapXml = await sitemapRes.text();
  for (const route of ROUTES) {
    assert.ok(sitemapXml.includes(route), `Sitemap missing route ${route}`);
  }

  for (const asset of ["/brand/spark-logo.png", "/brand/screen-dive-logo.png"]) {
    const assetRes = await fetch(`${baseUrl}${asset}`);
    assert.equal(assetRes.status, 200, `Expected HTTP 200 for ${asset}`);
    assert.match(assetRes.headers.get("content-type") ?? "", /^image\/png/i);
  }
});
