import assert from "node:assert/strict";
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import { checkPrerenderedPages } from "./check-prerender.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(root, "dist/public");
const serverDir = path.join(root, "dist/prerender");
const configFile = path.join(root, "vite.config.ts");

// Manual Netlify uploads always run at the domain root, independent of preview routing.
process.env.BASE_PATH = "/";
process.env.PORT ||= "5173";
process.env.NODE_ENV = "production";

await build({ configFile });
const template = await readFile(path.join(publicDir, "index.html"), "utf8");
await build({
  configFile,
  build: {
    ssr: path.join(root, "src/entry-prerender.tsx"),
    outDir: serverDir,
    rollupOptions: { output: { entryFileNames: "entry.mjs" } },
  },
});

const { articlePaths, renderPage } = await import(pathToFileURL(path.join(serverDir, "entry.mjs")).href);
const app = await readFile(path.join(root, "src/App.tsx"), "utf8");
const pagePaths = [
  ...[...app.matchAll(/<Route\s+path=["']([^"']+)["']/g)]
    .map((match) => match[1]).filter((route) => !route.includes(":")),
  ...articlePaths,
];
assert.equal(new Set(pagePaths).size, pagePaths.length, "Canonical paths must be unique");
const shell = template
  .replace(/<title>[\s\S]*?<\/title>\s*/g, "")
  .replace(/<meta\b[^>]*(?:name="(?:description|robots|twitter:[^"]+)"|property="og:[^"]+")[^>]*>\s*/g, "")
  .replace(/<link\b[^>]*rel="canonical"[^>]*>\s*/g, "");
assert.ok(shell.includes('<div id="root"></div>'), "Vite template root is missing");

for (const pagePath of pagePaths) {
  assert.match(pagePath, /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/, "Unsafe output path");
  const { content, head } = renderPage(pagePath);
  const html = shell.replace("</head>", `${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="true" data-page-path="${pagePath}">${content}</div>`);
  const directory = path.join(publicDir, pagePath.slice(1));
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), html);
}

// Explicit canonical rewrites precede the old root-blog rule. Do not force them:
// Netlify can still serve real files and preserve the explicit legacy 301s.
let redirects = await readFile(path.join(publicDir, "_redirects"), "utf8");
const existingRules = new Set(redirects.split(/\r?\n/).map((line) => line.trim().split(/\s+/)[0]));
const generatedRules = pagePaths.filter((route) => route !== "/" && !existingRules.has(route))
  .map((route) => `${route} ${route}/index.html 200`).join("\n");
assert.ok(redirects.includes("# Prerendered canonical pages"), "Prerender redirect marker missing");
redirects = redirects.replace("# Prerendered canonical pages", `# Prerendered canonical pages\n${generatedRules}`);
await writeFile(path.join(publicDir, "_redirects"), redirects);
await writeFile(path.join(publicDir, "prerender-manifest.json"), JSON.stringify(pagePaths, null, 2) + "\n");
await checkPrerenderedPages(publicDir);
await rm(serverDir, { recursive: true, force: true });
console.log(`Static Netlify build ready: ${pagePaths.length} prerendered pages in dist/public.`);
