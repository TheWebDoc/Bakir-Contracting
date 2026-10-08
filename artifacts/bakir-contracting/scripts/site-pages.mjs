import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (file) => readFileSync(path.join(root, file), "utf8");
const parse = (file) => ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true);

function variable(source, name) {
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    const declaration = statement.declarationList.declarations.find((item) => item.name.getText(source) === name);
    if (declaration) return declaration.initializer;
  }
  throw new Error(`Cannot find ${name} in ${source.fileName}`);
}

function unwrap(node) {
  while (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isSatisfiesExpression(node)) {
    node = node.expression;
  }
  return node;
}

// Follow the actual blogPosts array and its imports, not unrelated content drafts.
export function getSitePages() {
  const seo = parse("src/lib/seo.ts");
  const siteUrlNode = variable(seo, "SITE_URL");
  assert.ok(ts.isStringLiteral(siteUrlNode), "SITE_URL must be a string literal");
  const siteUrl = siteUrlNode.text;
  assert.equal(new URL(siteUrl).origin, siteUrl, "SITE_URL must be a canonical origin");

  const routes = [...read("src/App.tsx").matchAll(/<Route\s+path=["']([^"']+)["']/g)]
    .map((match) => match[1]).filter((route) => !/[:*]/.test(route));
  const blog = parse("src/lib/blog.ts");
  const imports = new Map();
  for (const statement of blog.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const module = statement.moduleSpecifier.text;
    if (!module.startsWith("@/content/")) continue;
    const file = `src/${module.slice(2)}${path.extname(module) ? "" : ".ts"}`;
    const clause = statement.importClause;
    if (clause?.name) imports.set(clause.name.text, { file });
    if (clause?.namedBindings && ts.isNamedImports(clause.namedBindings)) {
      for (const item of clause.namedBindings.elements) {
        imports.set(item.name.text, { file, exported: (item.propertyName ?? item.name).text });
      }
    }
  }
  let posts = unwrap(variable(blog, "blogPosts"));
  // The runtime maps image paths after assembling the posts.
  if (ts.isCallExpression(posts) && ts.isPropertyAccessExpression(posts.expression) &&
      posts.expression.name.text === "map") posts = unwrap(posts.expression.expression);
  assert.ok(ts.isArrayLiteralExpression(posts), "blogPosts must be a statically discoverable array");
  const slugs = [];
  for (const element of posts.elements) {
    const isSpread = ts.isSpreadElement(element);
    const reference = unwrap(isSpread ? element.expression : element);
    assert.ok(ts.isIdentifier(reference), "Blog entries must reference imported content");
    const imported = imports.get(reference.text);
    assert.ok(imported, `Missing content import for ${reference.text}`);
    if (imported.file.endsWith(".json")) {
      assert.ok(isSpread, "JSON blog collection must be spread into blogPosts");
      slugs.push(...JSON.parse(read(imported.file)).map((post) => post.slug));
    } else {
      assert.ok(!isSpread, "Individual blog content must not be spread");
      const content = parse(imported.file);
      const post = unwrap(variable(content, imported.exported));
      assert.ok(ts.isObjectLiteralExpression(post), `${imported.file} must export a blog object`);
      const slug = post.properties.find((item) => ts.isPropertyAssignment(item) &&
        item.name.getText(content).replace(/["']/g, "") === "slug");
      assert.ok(slug && ts.isStringLiteral(slug.initializer), `${imported.file} must have a literal slug`);
      slugs.push(slug.initializer.text);
    }
  }
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid blog slug");
  assert.equal(new Set(slugs).size, slugs.length, "Blog URLs must be unique");
  assert.equal(new Set(routes).size, routes.length, "Page routes must be unique");
  const pages = [...routes, ...slugs.map((slug) => `/blog/${slug}`)];
  assert.ok(pages.includes("/services/kitchen-renovations"), "Kitchen renovations must be discoverable");
  return { siteUrl, routes: new Set(routes), blogSlugs: new Set(slugs), pages };
}

export function renderSitemap({ siteUrl, pages }) {
  const escapeXml = (text) => text.replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[char]);
  // Publication dates, file mtimes, and build dates do not establish last modification.
  // Omit optional lastmod until the content has verified editorial modification dates.
  return `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages.map((page) => `  <url><loc>${escapeXml(new URL(page, siteUrl).href)}</loc></url>\n`).join("") +
    `</urlset>\n`;
}
