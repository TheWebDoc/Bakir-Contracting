import { createContext, useContext, useEffect } from "react";

const SITE_URL = "https://bakircontracting.com";

export interface PageMetadata {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
}

// A fresh collector is supplied for each build-time render; never shared between pages.
export const MetadataCollector = createContext<((metadata: PageMetadata) => void) | null>(null);

export function usePageMetadata(metadata: PageMetadata | undefined) {
  const collect = useContext(MetadataCollector);
  if (collect && metadata) collect(metadata);
  const { title, description, path, image, type, noindex } = metadata ?? {};
  useEffect(() => {
    if (title && description && path) {
      setPageMetadata({ title, description, path, image, type, noindex });
    }
  }, [title, description, path, image, type, noindex]);
}

export function canonicalUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "/" : path.replace(/\/$/, "")}`;
}

export function metadataTags({ title, description, path, image, type = "website", noindex = false }: PageMetadata) {
  const escape = (value: string) => value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]!);
  const meta = (attribute: string, key: string, value: string) =>
    `<meta ${attribute}="${key}" content="${escape(value)}" />`;
  return [
    `<title>${escape(title)}</title>`,
    `<link rel="canonical" href="${escape(canonicalUrl(path))}" />`,
    meta("name", "description", description),
    meta("name", "robots", noindex ? "noindex, follow" : "index, follow"),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:type", type),
    meta("property", "og:url", canonicalUrl(path)),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", description),
    ...(image ? [
      meta("property", "og:image", new URL(image, SITE_URL).href),
      meta("name", "twitter:image", new URL(image, SITE_URL).href),
    ] : []),
  ].join("\n    ");
}

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export function setPageMetadata({ title, description, path, image, type = "website", noindex = false }: PageMetadata) {
  const url = canonicalUrl(path);

  document.title = title;
  setMeta("name", "description", description);
  setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:type", type);
  setMeta("property", "og:url", url);
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  if (image) {
    const imageUrl = new URL(image, SITE_URL).href;
    setMeta("property", "og:image", imageUrl);
    setMeta("name", "twitter:image", imageUrl);
  } else {
    document.querySelector('meta[property="og:image"]')?.remove();
    document.querySelector('meta[name="twitter:image"]')?.remove();
  }

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}