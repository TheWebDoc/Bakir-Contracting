---
name: Static rendering decisions
description: Keep SEO improvements compatible with manual Netlify hosting and one source of page content.
---

Prerender the actual React pages at build time, not separately maintained copies of service or article text. Retain browser metadata updates for client navigation.

**Why:** This site is published through manual static Netlify uploads, so an always-running rendering server would change the owner's hosting workflow. Separate SEO-only content would risk drifting from the visible page.

**How to apply:** Keep new SEO routes compatible with build-time rendering and retain domain-root asset URLs for the upload. Unknown SPA fallback URLs must not hydrate markup generated for a different page.
