import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { Phone, X, ChevronLeft, ChevronRight } from "lucide-react";
import { setPageMetadata } from "@/lib/seo";

const imageModules = import.meta.glob("../assets/gallery/*", {
  eager: true,
  import: "default",
}) as Record<string, string>;

// Sort by numeric index in filename (gallery-p-img1 ... gallery-p-img32)
const images = Object.entries(imageModules)
  .map(([path, src]) => {
    const m = path.match(/gallery-p-img(\d+)/);
    return { src, order: m ? parseInt(m[1], 10) : 999 };
  })
  .sort((a, b) => a.order - b.order);

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Renovation Project Gallery | Bakir Contracting",
      description:
        "Browse real kitchen, bathroom, basement, flooring, tile, painting, and finishing projects completed by Bakir Contracting.",
      path: "/gallery",
    });
  }, []);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(
    () => setLightbox((i) => (i === null ? null : (i + images.length - 1) % images.length)),
    []
  );
  const next = useCallback(
    () => setLightbox((i) => (i === null ? null : (i + 1) % images.length)),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, prev, next]);

  return (
    <div className="w-full flex flex-col">
      {/* Hero */}
      <section className="relative bg-foreground text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-grid" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-display font-semibold leading-tight">
              PROJECT <span className="text-primary">GALLERY</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Check out some of our past work across Edmonton & Sherwood Park.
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

      {/* Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img, i) => (
              <button
                key={img.src}
                onClick={() => setLightbox(i)}
                className="group relative aspect-square overflow-hidden rounded-sm bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label={`View project photo ${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={`Bakir Contracting project photo ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-6 right-6 text-white/80 hover:text-white z-10"
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 md:left-8 text-white/80 hover:text-white z-10 p-2"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          <img
            src={images[lightbox].src}
            alt={`Bakir Contracting project photo ${lightbox + 1}`}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-sm"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 md:right-8 text-white/80 hover:text-white z-10 p-2"
            aria-label="Next photo"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm font-display tracking-widest">
            {lightbox + 1} / {images.length}
          </div>
        </div>
      )}

      {/* Quote CTA */}
      <section className="py-20 bg-background" id="quote">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-sm shadow-lg p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-primary" />
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-display font-semibold text-foreground mb-3">
                  Request a Quote
                </h2>
                <p className="text-muted-foreground">
                  Love what you see? Get a free estimate for your own renovation project.
                </p>
              </div>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
