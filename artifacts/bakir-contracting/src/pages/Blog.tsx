import { useEffect } from "react";
import { Link } from "wouter";
import { blogPosts, resolveImg } from "@/lib/blog";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Renovation Blog | Tips & Guides | Bakir Contracting";
  }, []);

  return (
    <div className="w-full flex flex-col">
      {/* Hero */}
      <section className="relative bg-foreground text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-grid" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-display font-semibold leading-tight">
              RENOVATION <span className="text-primary">BLOG</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Expert tips, guides, and insights for Edmonton & Sherwood Park homeowners.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <a href={`${import.meta.env.BASE_URL}contact`}>Request Free Quote</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10"
              >
                <a href="tel:7806555709">
                  <Phone className="h-5 w-5 mr-2" />
                  (780) 655-5709
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col bg-white border border-border rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  {post.hero ? (
                    <img
                      src={resolveImg(post.hero)}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-foreground flex items-center justify-center">
                      <span className="font-display text-primary text-lg tracking-widest uppercase">
                        Bakir Contracting
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-3 text-xs mb-3">
                    <span className="text-primary font-display tracking-widest uppercase font-medium">
                      {post.category}
                    </span>
                    <span className="text-muted-foreground">{post.date}</span>
                  </div>
                  <h2 className="text-lg font-display font-semibold text-foreground leading-snug mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 text-sm font-display tracking-widest uppercase text-primary">
                    Read More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
