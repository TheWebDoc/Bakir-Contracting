import { Redirect, useLocation } from "wouter";
import NotFound from "@/pages/not-found";
import { blogPosts } from "@/lib/blog";
import redirects from "@/lib/legacy-redirects.json";
import { canonicalSitePath, resolveSiteLink } from "@/lib/site-links";

const blogSlugs = new Set(blogPosts.map((post) => post.slug));

export function LegacyRouteFallback() {
  const [location] = useLocation();
  const currentPath = location.replace(/\/+$/, "") || "/";
  const destination = canonicalSitePath(currentPath, redirects, blogSlugs);
  // The Vite preview does not execute Netlify's _redirects file.
  if (destination !== currentPath) {
    const link = resolveSiteLink(`${currentPath}${window.location.search}${window.location.hash}`, {
      basePath: "/",
      redirects,
      blogSlugs,
    });
    return <Redirect to={link.href} />;
  }
  return <NotFound />;
}
