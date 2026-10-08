import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { getSitePages, renderSitemap } from "./site-pages.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (file) => readFileSync(path.join(root, file), "utf8");
const aliases = JSON.parse(read("src/lib/legacy-redirects.json"));
const site = getSitePages();
const contentFiles = readdirSync(path.join(root, "src/content"))
  .filter((name) => /\.(json|ts|md)$/.test(name));
const { routes, blogSlugs } = site;
const rules = read("public/_redirects").split(/\r?\n/)
  .map((line) => line.trim()).filter((line) => line && !line.startsWith("#"))
  .map((line) => line.split(/\s+/));
const explicitRedirects = Object.fromEntries(
  rules.filter(([from, , status]) => status === "301" && !from.includes(":"))
    .map(([from, to]) => [from, to]),
);
assert.deepEqual(aliases, explicitRedirects, "Client aliases and Netlify redirects must stay synchronized");

// Test the actual TypeScript resolver without needing a browser or Vite server.
const javascript = ts.transpileModule(read("src/lib/site-links.ts"), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { resolveSiteLink, canonicalSitePath } = await import(
  `data:text/javascript;base64,${Buffer.from(javascript).toString("base64")}`
);
const options = { basePath: "/", redirects: aliases, blogSlugs };
const homeIds = new Set([...read("src/pages/Home.tsx").matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
const failures = [];
let checked = 0;
const visited = new Set();

function checkLink(href, source) {
  const resolved = resolveSiteLink(href, options);
  if (resolved.external || /^(mailto:|tel:|#)/i.test(resolved.href)) return;
  const url = new URL(resolved.href, site.siteUrl);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";
  const isBlog = pathname.startsWith("/blog/") && blogSlugs.has(pathname.slice(6));
  const isPublicFile = statPublicFile(pathname);
  checked++;
  visited.add(pathname);
  if (!routes.has(pathname) && !isBlog && !isPublicFile) {
    failures.push(`${source}: ${href} → ${resolved.href}`);
  }
  if (pathname === "/" && url.hash && !homeIds.has(url.hash.slice(1))) {
    failures.push(`${source}: missing homepage anchor ${url.hash}`);
  }
}

function statPublicFile(pathname) {
  if (pathname === "/index.html") return true;
  try { return statSync(path.join(root, "public", pathname)).isFile(); }
  catch { return false; }
}

for (const [from, destination] of Object.entries(aliases)) {
  checkLink(destination, `redirect ${from}`);
}
for (const slug of blogSlugs) checkLink(`/blog/${slug}`, "blog listing");
for (const file of contentFiles) {
  const content = read(`src/content/${file}`);
  for (const match of content.matchAll(/\]\(((?:https?:\/\/(?:www\.)?bakircontracting\.com)?\/[^\s)]*)/g)) {
    checkLink(match[1], file);
  }
  for (const match of content.matchAll(/href=["']((?:https?:\/\/(?:www\.)?bakircontracting\.com)?\/[^"']*)["']/g)) {
    checkLink(match[1], file);
  }
}

function scanSource(directory) {
  for (const name of readdirSync(directory)) {
    const file = path.join(directory, name);
    if (statSync(file).isDirectory()) { scanSource(file); continue; }
    if (!file.endsWith(".tsx")) continue;
    const text = readFileSync(file, "utf8");
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    function visit(node) {
      if (ts.isStringLiteral(node) && node.text.startsWith("/")) {
        const parent = node.parent;
        const isLink = ts.isJsxAttribute(parent) && ["href", "link"].includes(parent.name.text);
        const isNavigationArray = ts.isArrayLiteralExpression(parent);
        if (isLink || isNavigationArray) checkLink(node.text, path.relative(root, file));
      }
      if (ts.isTemplateExpression(node) && node.head.text === "" &&
          node.templateSpans.length === 1 &&
          node.templateSpans[0].expression.getText(source) === "import.meta.env.BASE_URL") {
        checkLink(`/${node.templateSpans[0].literal.text}`, path.relative(root, file));
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
}
scanSource(path.join(root, "src"));

const genericIndex = rules.findIndex(([from]) => from === "/:slug");
assert.ok(genericIndex >= 0, "The legacy blog redirect must remain in place");
const sitemap = read("public/sitemap.xml");
assert.equal(sitemap, renderSitemap(site), "Sitemap is stale or invalid; run pnpm generate:sitemap");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(sitemapUrls).size, site.pages.length, "Sitemap must list every canonical page exactly once");
for (const destination of sitemapUrls) {
  const url = new URL(destination);
  assert.equal(url.origin, site.siteUrl, `Noncanonical sitemap domain: ${destination}`);
  assert.ok(!url.search && !url.hash, `Sitemap cannot include query strings or fragments: ${destination}`);
  const pathname = url.pathname;
  assert.ok(routes.has(pathname) || (pathname.startsWith("/blog/") && blogSlugs.has(pathname.slice(6))),
    `Sitemap destination has no page: ${destination}`);
  assert.equal(canonicalSitePath(pathname, aliases, blogSlugs), pathname,
    `Sitemap must not list a legacy redirect: ${destination}`);
  assert.ok(!Object.hasOwn(explicitRedirects, pathname), `Sitemap URL redirects: ${destination}`);
  checkLink(destination, "sitemap");
}
assert.match(read("public/robots.txt"), new RegExp(`^Sitemap: ${site.siteUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/sitemap\\.xml\\s*$`, "m"));
const sitemapRule = rules.findIndex(([from, to, status]) =>
  from === "/sitemap.xml" && to === "/sitemap.xml" && status === "200");
assert.ok(sitemapRule >= 0 && sitemapRule < genericIndex, "Netlify must serve sitemap.xml before its legacy blog redirect");
assert.match(read("public/_headers"), /^\/sitemap\.xml\r?\n\s+Content-Type: application\/xml; charset=UTF-8\s*$/m);
for (const route of routes) {
  if (!/^\/[^/]+$/.test(route)) continue;
  const index = rules.findIndex(([from, to, status]) => from === route && to === `${route}/index.html` && status === "200");
  assert.ok(index >= 0 && index < genericIndex, `Netlify must preserve ${route} before its legacy blog rule`);
}
for (const slug of blogSlugs) {
  // This legacy service URL intentionally keeps its equivalent service destination.
  if (slug === "countertop-backsplash") continue;
  assert.equal(canonicalSitePath(`/${slug}`, aliases, blogSlugs), `/blog/${slug}`, `Article ${slug} must not be redirected to another topic`);
}
assert.match(read("src/pages/Home.tsx"), /title="Kitchen Renovations"[\s\S]*?link="\/services\/kitchen-renovations"/);

const cases = [
  ["/bathrooms/", "/services/bathroom-renovations", false],
  ["/kitchen-renovation", "/services/kitchen-renovations", false],
  ["/bathroom-renovation-in-sherwood-park/", "/bathroom-renovations-sherwood-park", false],
  ["https://bakircontracting.com/kitchen-renovation-contractors-edmonton/?x=1#details", "/blog/kitchen-renovation-contractors-edmonton?x=1#details", false],
  ["https://www.bakircontracting.com/about/", "/#story", false],
  ["/reviews", "/#reviews", false],
  ["/basement-development-experts", "/blog/basement-development-experts", false],
  ["/why-choose-us-for-basement-development/", "/blog/why-choose-us-for-basement-development", false],
  ["/kitchen-renovations-st-albert/", "/kitchen-renovations-st-albert", false],
  ["/guide-to-planning-kitchen-renovation-in-edmonton", "/blog/guide-to-planning-kitchen-renovation-in-edmonton", false],
  ["/unknown-page", "/unknown-page", false],
  ["mailto:bakircontractingcorp@gmail.com", "mailto:bakircontractingcorp@gmail.com", false],
  ["tel:7806555709", "tel:7806555709", false],
  ["#quote", "#quote", false],
  ["https://example.com/article", "https://example.com/article", true],
  ["https://bakircontracting.com.example.com/article", "https://bakircontracting.com.example.com/article", true],
  ["http://[invalid", "#", false],
  ["javascript:alert(1)", "#", false],
];
for (const [input, href, external] of cases) {
  assert.deepEqual(resolveSiteLink(input, options), { href, external }, input);
}
assert.equal(resolveSiteLink("/bathrooms/", { ...options, basePath: "/bakir-contracting/" }).href, "/bakir-contracting/services/bathroom-renovations");
assert.equal(resolveSiteLink("/about?x=1#reviews", options).href, "/?x=1#reviews");
assert.equal(failures.length, 0, `Broken internal links:\n${failures.join("\n")}`);
console.log(`Link audit passed: ${routes.size + blogSlugs.size} public pages, ${sitemapUrls.length} canonical sitemap destinations, ${checked} link references, ${visited.size} destinations, ${Object.keys(aliases).length} synchronized redirects, ${cases.length + 2} resolver regression cases.`);
