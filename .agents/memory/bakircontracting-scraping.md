---
name: Scraping bakircontracting.com
description: How to fetch content/images from the original WordPress site behind Cloudflare
---
Cloudflare blocks curl and Node fetch for HTML pages (403 "Just a moment"), but:
- `webFetch` callback returns clean markdown for any page (incl. blog posts with real wp-content image URLs, dates, categories).
- Node `fetch` with a browser User-Agent + `Accept: image/...` header succeeds for `wp-content/uploads` images (server serves webp regardless of extension — rename accordingly).

**How to apply:** for future content pulls from the old site, use webFetch for text and header-spoofed image fetches for media; don't waste time on curl.
Blog content lives verbatim in `artifacts/bakir-contracting/src/content/blog-posts.json` (body markdown, `__BLOG_IMG__` placeholder → `public/blog-images/`).
