import { renderToString } from "react-dom/server";
import App from "./App";
import { blogPosts } from "./lib/blog";
import { MetadataCollector, metadataTags, type PageMetadata } from "./lib/seo";

export const articlePaths = blogPosts.map((post) => `/blog/${post.slug}`);

export function renderPage(path: string) {
  let metadata: PageMetadata | undefined;
  const content = renderToString(
    <MetadataCollector.Provider value={(value) => { metadata = value; }}>
      <App ssrPath={path} />
    </MetadataCollector.Provider>,
  );
  if (!metadata || metadata.path !== path || metadata.noindex) {
    throw new Error(`Missing canonical page metadata for ${path}`);
  }
  return { content, head: metadataTags(metadata) };
}
