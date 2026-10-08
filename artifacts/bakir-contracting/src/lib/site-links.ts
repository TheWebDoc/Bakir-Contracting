interface SiteLinkOptions {
  basePath: string;
  redirects: Record<string, string>;
  blogSlugs: ReadonlySet<string>;
}

export function canonicalSitePath(
  pathname: string,
  redirects: Record<string, string>,
  blogSlugs: ReadonlySet<string>,
) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const explicit = redirects[path];
  if (explicit) return explicit;
  const slug = path.slice(1);
  if (!slug.includes("/") && blogSlugs.has(slug)) return `/blog/${slug}`;
  return path;
}

export function resolveSiteLink(href: string, options: SiteLinkOptions) {
  if (/^(mailto:|tel:|#)/i.test(href)) return { href, external: false };
  let url: URL;
  try {
    url = new URL(href, "https://bakircontracting.com");
  } catch {
    return { href: "#", external: false };
  }
  if (!/^https?:$/.test(url.protocol)) return { href: "#", external: false };
  if (url.hostname.replace(/^www\./, "") !== "bakircontracting.com") {
    return { href, external: true };
  }
  const canonical = new URL(
    canonicalSitePath(url.pathname, options.redirects, options.blogSlugs),
    "https://bakircontracting.com",
  );
  const base = options.basePath.endsWith("/") ? options.basePath : `${options.basePath}/`;
  return {
    href: `${base}${canonical.pathname.replace(/^\//, "")}${url.search || canonical.search}${url.hash || canonical.hash}`,
    external: false,
  };
}
