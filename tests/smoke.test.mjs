import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);

test(
  "production site serves the landing page, assets, and 404s",
  { timeout: 60_000 },
  async (t) => {
    const server = spawn(
      process.execPath,
      [require.resolve("next/dist/bin/next"), "start", "--hostname", "127.0.0.1", "--port", "0"],
      { stdio: ["ignore", "pipe", "pipe"] },
    );
    const stopped = once(server, "exit");
    let output = "";
    server.stdout.on("data", (chunk) => {
      output += chunk;
    });
    server.stderr.on("data", (chunk) => {
      output += chunk;
    });
    t.after(async () => {
      if (server.exitCode === null && server.signalCode === null) {
        server.kill("SIGTERM");
        const forceKill = setTimeout(() => server.kill("SIGKILL"), 5000);
        try {
          await stopped;
        } finally {
          clearTimeout(forceKill);
        }
      }
    });

    const baseUrl = await new Promise((resolve, reject) => {
      const timeout = setTimeout(
        () => reject(new Error(`Server did not start:\n${output}`)),
        30_000,
      );
      const checkReady = () => {
        const address = output.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
        if (address && output.includes("Ready")) {
          clearTimeout(timeout);
          resolve(address);
        }
      };
      server.stdout.on("data", checkReady);
      server.once("error", (error) => {
        clearTimeout(timeout);
        reject(error);
      });
      server.once("exit", (code) => {
        clearTimeout(timeout);
        reject(new Error(`Server exited (${code}):\n${output}`));
      });
    });

    const request = (path) => {
      const url = new URL(path, baseUrl);
      assert.equal(url.origin, baseUrl);
      return fetch(url, { signal: AbortSignal.timeout(10_000), redirect: "error" });
    };
    const readPng = async (path) => {
      const response = await request(path);
      assert.equal(response.status, 200, path);
      assert.equal(response.headers.get("content-type"), "image/png", path);
      const png = new DataView(await response.arrayBuffer());
      assert.equal(png.getUint32(0), 0x89504e47, path);
      // PNG stores the IHDR width and height as big-endian integers.
      return [png.getUint32(16), png.getUint32(20)];
    };

    const page = await request("/");
    assert.equal(page.status, 200);
    assert.match(page.headers.get("content-type"), /text\/html/);
    const html = await page.text();
    for (const content of ["DEMARK", "HTML in", "Markdown out", "Stay Updated"]) {
      assert.ok(html.includes(content), `Missing landing-page content: ${content}`);
    }
    for (const url of [
      "https://github.com/steipete/Demark",
      "https://swiftpackageindex.com/steipete/Demark",
      "https://steipete.me/posts/2025/introducing-demark-html-to-markdown-in-swift",
    ]) {
      assert.ok(html.includes(`href="${url}"`), `Missing project link: ${url}`);
    }
    assert.match(html, /<link[^>]+rel="canonical"[^>]+href="https:\/\/demark.md"/);
    const form = html.match(/<form\b[^>]*>[\s\S]*?<\/form>/)?.[0] ?? "";
    assert.match(
      form,
      /action="https:\/\/buttondown\.email\/api\/emails\/embed-subscribe\/steipete"/,
    );
    assert.match(form, /method="post"/);
    assert.match(form, /<label[^>]+for="bd-email"/);
    const email = form.match(/<input[^>]+name="email"[^>]*>/)?.[0] ?? "";
    assert.match(email, /type="email"/);
    assert.match(email, /id="bd-email"/);
    assert.match(email, /\brequired\b/);
    assert.match(form, /<button[^>]+type="submit"/);
    assert.match(form, /<input[^>]*name="tag"[^>]*value="demark"/);
    assert.match(form, /<input[^>]*name="embed"[^>]*value="1"/);
    t.diagnostic("GET / -> 200; landing-page content, newsletter form, and canonical URL verified");

    await t.test("section fades respect reduced motion and the inline Swift error can wrap", () => {
      const fades = [...html.matchAll(/class="([^"]*animate-fadeIn[^"]*)"/g)];
      assert.ok(fades.length > 0);
      for (const [, classes] of fades) {
        assert.ok(classes.split(" ").includes("motion-safe:animate-fadeIn"));
      }
      assert.match(
        html,
        /<code class="wrap-anywhere">DemarkError\.<wbr\s*\/?>runtimeUnavailable<\/code>/,
      );
    });

    await t.test("page icons point to real images", async () => {
      const icons = html.match(/<link\b[^>]*rel="(?:apple-touch-)?icon"[^>]*>/g) ?? [];
      assert.ok(
        icons.some((tag) => tag.includes('rel="icon"')),
        "Missing favicon",
      );
      assert.ok(
        icons.some((tag) => tag.includes('rel="apple-touch-icon"')),
        "Missing touch icon",
      );
      for (const tag of icons) {
        const href = tag.match(/href="([^"]+)"/)?.[1];
        assert.ok(href, tag);
        const size = await readPng(href);
        const expected = tag.match(/sizes="([^"]+)"/)?.[1];
        assert.equal(size.join("x"), expected, href);
      }
    });

    await t.test("Open Graph dimensions match the preview PNG", async () => {
      const preview = html.match(/property="og:image" content="https:\/\/demark\.md(\/[^"]+)"/);
      assert.ok(preview, "Missing social preview");
      assert.deepEqual(
        [
          Number(html.match(/property="og:image:width" content="(\d+)"/)?.[1]),
          Number(html.match(/property="og:image:height" content="(\d+)"/)?.[1]),
        ],
        await readPng(preview[1]),
      );
    });

    const bundles = html.matchAll(
      /(?:src|href)="(\/_next\/static\/[^"?]+\.(?:js|css))(?:\?[^" ]*)?"/g,
    );
    const assets = [...new Set(Array.from(bundles, (match) => match[1]))];
    assert.ok(
      assets.some((asset) => asset.endsWith(".js")),
      "Missing JavaScript bundles",
    );
    assert.ok(
      assets.some((asset) => asset.endsWith(".css")),
      "Missing stylesheet",
    );
    for (const asset of assets) {
      const response = await request(asset);
      assert.equal(response.status, 200, asset);
      assert.ok((await response.arrayBuffer()).byteLength > 0, `Empty asset: ${asset}`);
    }
    t.diagnostic(`GET ${assets.length} JavaScript/CSS assets -> 200; all nonempty`);

    const manifest = await request("/site.webmanifest");
    assert.equal(manifest.status, 200);
    const { icons } = await manifest.json();
    assert.ok(icons.length > 0, "Missing manifest icons");
    for (const icon of icons) {
      const size = await readPng(icon.src);
      assert.equal(size.join("x"), icon.sizes, icon.src);
    }
    t.diagnostic(`GET /site.webmanifest and ${icons.length} icons -> 200`);

    for (const path of ["/smoke-test-missing-page", "/icons/missing.png"]) {
      const missing = await request(path);
      assert.equal(missing.status, 404, path);
      await missing.text();
      t.diagnostic(`GET ${path} -> 404`);
    }
  },
);
