import { writeFileSync } from "node:fs";
import { getSitePages, renderSitemap } from "./site-pages.mjs";

const site = getSitePages();
writeFileSync(new URL("../public/sitemap.xml", import.meta.url), renderSitemap(site));
console.log(`Generated canonical sitemap with ${site.pages.length} pages.`);
