import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const siteUrl = "https://bakircontracting.com";

// Inspect the files only: this deliberately never runs client-side JavaScript.
export async function checkPrerenderedPages(publicDir) {
  const paths = JSON.parse(await readFile(path.join(publicDir, "prerender-manifest.json"), "utf8"));
  const redirects = await readFile(path.join(publicDir, "_redirects"), "utf8");
  const rules = redirects.split(/\r?\n/).map((line) => line.trim().split(/\s+/));
  const genericIndex = rules.findIndex(([from]) => from === "/:slug");
  const titles = new Set();
  for (const route of paths) {
    const html = await readFile(path.join(publicDir, route.slice(1), "index.html"), "utf8");
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), `Missing or duplicate title: ${route}`);
    titles.add(title);
    assert.equal((html.match(/<title>/g) ?? []).length, 1, route);
    assert.equal((html.match(/name="description"/g) ?? []).length, 1, route);
    assert.match(html, /<meta name="description" content="[^"]{20,}"/, route);
    assert.ok(html.includes(`<link rel="canonical" href="${siteUrl}${route}"`), route);
    assert.ok(html.includes(`<meta property="og:url" content="${siteUrl}${route}"`), route);
    assert.ok(html.includes(`<meta property="og:title" content="${title}"`), route);
    assert.match(html, /<meta name="twitter:description" content="[^"]+"/, route);
    assert.ok(html.includes(`<div id="root" data-prerendered="true" data-page-path="${route}">`), route);
    assert.match(html, /<h1\b[^>]*>[\s\S]+?<\/h1>/, route);
    assert.match(html, /<main\b[^>]*>[\s\S]{500,}<\/main>/, route);
    if (route.startsWith("/blog/")) {
      assert.match(html, /<article\b[^>]*>[\s\S]{500,}<\/article>/, route);
      assert.match(html, /property="og:type" content="article"/, route);
    }
    assert.match(html, /<form name="contact" netlify netlify-honeypot="bot-field" hidden>/, route);
    for (const field of ["form-name", "firstName", "lastName", "phone", "email", "message", "bot-field"]) {
      assert.ok(html.includes(`name="${field}"`), `Netlify field ${field} missing: ${route}`);
    }
    for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
      assert.ok((await stat(path.join(publicDir, match[1]))).isFile(), `Missing built asset: ${match[1]}`);
    }
    if (route !== "/") {
      const index = rules.findIndex(([from, to, status]) =>
        from === route && to === `${route}/index.html` && status === "200");
      assert.ok(index >= 0 && index < genericIndex, `Canonical rewrite missing or late: ${route}`);
    }
  }
  // Legacy redirects remain ahead of canonical rewrites and the generic fallback.
  const root = fileURLToPath(new URL("../", import.meta.url));
  const aliases = JSON.parse(await readFile(path.join(root, "src/lib/legacy-redirects.json"), "utf8"));
  for (const [from, to] of Object.entries(aliases)) {
    const index = rules.findIndex(([a, b, status]) => a === from && b === to && status === "301");
    assert.ok(index >= 0 && index < genericIndex, `Legacy redirect lost: ${from}`);
  }
  assert.ok(redirects.trim().endsWith("/* /index.html 200"), "SPA fallback must remain last");
  console.log(`HTML-only audit passed: ${paths.length} pages with metadata, content, built assets, forms, and Netlify routing.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await checkPrerenderedPages(fileURLToPath(new URL("../dist/public", import.meta.url)));
}
