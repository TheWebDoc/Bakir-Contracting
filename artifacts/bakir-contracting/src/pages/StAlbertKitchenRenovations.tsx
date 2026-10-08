import { useEffect } from "react";
import { Link } from "wouter";
import ReactMarkdown from "react-markdown";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { setPageMetadata } from "@/lib/seo";
import kitchenImage from "@/assets/gallery/gallery-p-img2.webp";
import content from "@/content/st-albert-kitchen-renovations.md?raw";

export function StAlbertKitchenRenovations() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Kitchen Renovations in St. Albert | Bakir Contracting",
      description:
        "Plan your St. Albert kitchen renovation with Bakir Contracting. Explore layout updates, cabinetry, islands, countertops, lighting, and full kitchen remodels.",
      path: "/kitchen-renovations-st-albert",
      image: kitchenImage,
    });
  }, []);

  return (
    <main className="w-full">
      <section className="relative overflow-hidden bg-foreground py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-primary/5 pattern-grid" />
        <div className="container relative z-10 mx-auto grid grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
          <div className="min-w-0 space-y-6">
            <p className="font-display text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Kitchen remodeling · St. Albert, Alberta
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              Kitchen Renovations{" "}
              <span className="text-primary">in St. Albert</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-gray-300">
              A kitchen renovation in St. Albert can make one of the busiest rooms
              in your home more functional, comfortable, and enjoyable every day.
              Whether your kitchen feels dated, lacks storage, has an awkward
              layout, or simply no longer fits your household, Bakir Contracting
              helps homeowners plan renovations with practical details and
              long-term value in mind. From a focused kitchen refresh to a larger
              renovation that changes the flow of your main floor, our team can
              help turn your ideas into a space that works for the way you live.
            </p>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild className="h-auto min-h-14 max-w-full whitespace-normal px-5 py-3 text-center">
                <a href={`${import.meta.env.BASE_URL}contact`}>Request your free St. Albert estimate</a>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/20 text-white hover:bg-white/10">
                <a href="tel:7806555709">
                  <Phone className="mr-2 h-5 w-5" />
                  (780) 655-5709
                </a>
              </Button>
            </div>
          </div>
          <img
            src={kitchenImage}
            alt="Before and after a kitchen renovation by Bakir Contracting"
            width={1000}
            height={1000}
            fetchPriority="high"
            className="aspect-square w-full rounded-sm object-contain shadow-xl"
          />
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-6">
          <article className="prose prose-lg mx-auto max-w-4xl prose-headings:font-display prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-a:text-primary prose-strong:text-foreground">
            <ReactMarkdown>{content}</ReactMarkdown>
          </article>
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6">
            <Link href="/services/countertops-backsplashes" className="font-medium text-primary underline underline-offset-4">
              Explore countertop and backsplash options
            </Link>
            <Link href="/bathroom-renovation-st-albert" className="font-medium text-primary underline underline-offset-4">
              Bathroom renovations in St. Albert
            </Link>
            <Link href="/gallery" className="font-medium text-primary underline underline-offset-4">
              View renovation project photos
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20" id="quote">
        <div className="container mx-auto max-w-2xl px-6">
          <div className="rounded-sm border-t-4 border-primary bg-white p-6 shadow-lg md:p-8">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Request a free estimate
            </h2>
            <p className="mb-6 mt-3 text-muted-foreground">
              Tell us about your St. Albert kitchen and the improvements you
              have in mind.
            </p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
