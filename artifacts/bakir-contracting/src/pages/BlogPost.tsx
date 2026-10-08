import { useEffect } from "react";
import { Link, useRoute } from "wouter";
import ReactMarkdown from "react-markdown";
import { getPost, blogPosts } from "@/lib/blog";
import { BlogCover } from "@/components/BlogCover";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { ArrowLeft, Phone } from "lucide-react";
import NotFound from "@/pages/not-found";
import { setPageMetadata } from "@/lib/seo";

export function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const post = params ? getPost(params.slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) {
      setPageMetadata({
        title: post.seoTitle ?? `${post.title} | Bakir Contracting`,
        description: post.metaDescription ?? post.excerpt,
        path: `/blog/${post.slug}`,
        type: "article",
      });
    }
  }, [post]);

  if (!post) return <NotFound />;

  const related = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  return (
    <div className="w-full flex flex-col">
      {/* Hero */}
      <section className="relative bg-foreground text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-grid" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto space-y-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-display tracking-widest uppercase text-primary hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
            <h1 className="text-3xl md:text-5xl font-display font-semibold leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-primary font-display tracking-widest uppercase font-medium">
                {post.categories.join(", ")}
              </span>
              <span className="text-gray-400">{post.date}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <article className="prose prose-lg max-w-3xl mx-auto prose-headings:font-display prose-headings:text-foreground prose-a:text-primary prose-strong:text-foreground prose-img:rounded-sm prose-img:shadow-md">
            <ReactMarkdown
              components={{
                img: () => null,
                a: ({ href, children }) => {
                  const h = href ?? "#";
                  if (/^(mailto:|tel:|#)/.test(h)) {
                    return <a href={h} className="text-primary">{children}</a>;
                  }
                  let url: URL | undefined;
                  try {
                    url = new URL(h, "https://bakircontracting.com");
                  } catch {
                    // An invalid link must not prevent the article from rendering.
                  }
                  if (url && /^https?:$/.test(url.protocol) && url.hostname.replace(/^www\./, "") === "bakircontracting.com") {
                    // Preserve destinations and let Netlify resolve legacy routes.
                    return (
                      <a
                        href={`${import.meta.env.BASE_URL}${url.pathname.replace(/^\//, "")}${url.search}${url.hash}`}
                        className="text-primary"
                      >
                        {children}
                      </a>
                    );
                  }
                  return (
                    <a href={h} target="_blank" rel="noopener noreferrer" className="text-primary">
                      {children}
                    </a>
                  );
                },
              }}
            >
              {post.body}
            </ReactMarkdown>
          </article>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl font-display font-semibold text-foreground mb-8 text-center">
              More from {post.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group bg-white border border-border rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                >
                  <BlogCover hero={p.hero} title={p.title} />
                  <div className="p-5">
                    <span className="text-xs text-muted-foreground">{p.date}</span>
                    <h3 className="text-base font-display font-semibold text-foreground leading-snug mt-1 group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quote CTA */}
      <section className="py-20 bg-white" id="quote">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-background rounded-sm shadow-lg p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-primary" />
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-display font-semibold text-foreground mb-3">
                  Request a Quote
                </h2>
                <p className="text-muted-foreground">
                  Ready to start your own renovation project? Get a free estimate today.
                </p>
              </div>
              <div className="flex justify-center mb-6">
                <Button variant="outline" asChild>
                  <a href="tel:7806555709">
                    <Phone className="h-4 w-4 mr-2" />
                    (780) 655-5709
                  </a>
                </Button>
              </div>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
