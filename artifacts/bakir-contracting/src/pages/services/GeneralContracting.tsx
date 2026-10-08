import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { CheckCircle2, Phone } from "lucide-react";
import basementImg from "@/assets/gallery/gallery-p-img36.webp";
import { setPageMetadata } from "@/lib/seo";

export function GeneralContracting() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "General Contracting & Basement Development | Bakir Contracting",
      description:
        "Plan basement development and coordinated home renovation projects with Bakir Contracting in Edmonton and Sherwood Park.",
      path: "/services/general-contracting",
    });
  }, []);

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-foreground text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-grid" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-display font-semibold leading-tight">
              BASEMENT DEVELOPMENT & <span className="text-primary">GENERAL CONTRACTING</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Transform Your Unused Space into a Beautiful Living Area
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <a href={`${import.meta.env.BASE_URL}contact`}>Request Free Quote</a>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10">
                <a href="tel:7806555709">
                  <Phone className="h-5 w-5 mr-2" />
                  (780) 655-5709
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src={basementImg} 
                alt="Finished Basement" 
                className="w-full rounded-sm shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground">
                Big Project? We've Got You Covered!
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Have a big project and need one outfit to manage the project? Look no further! We have a close network of skilled and honest trades to manage your project timely and effectively! Contact us for more information!
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Are you ready to unlock your basement's full potential? Whether you're dreaming of a cozy living room, a home theater, an additional bedroom, or a complete entertainment area, we are here to help. At Bakir Contracting, we specialize in Basement Development and full-home renovations, offering expert craftsmanship and reliable project management from start to finish.
              </p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none space-y-12">
            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Other Renovation Services We Offer
              </h3>
              <p className="text-muted-foreground mb-6">
                At Bakir Contracting, we offer more than just basement developments. We also specialize in a wide range of renovation services to meet all your home improvement needs:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong>Kitchen Renovations:</strong> Whether you need a full kitchen remodel or just a countertop and backsplash update, we can help you create a beautiful and functional kitchen space.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong>Bathroom Renovations:</strong> We specialize in transforming outdated bathrooms into relaxing retreats with custom showers, tubs, and elegant finishes.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong>Flooring Installation:</strong> From hardwood to tile, laminate, and more, we offer professional flooring installation to suit your style and budget.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong>Carpentry Services:</strong> Enhance your home with expert carpentry for custom trim, cabinets, mantels, and more.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong>Painting Services:</strong> A fresh coat of paint can completely transform your space. Our team provides flawless painting services to brighten and refresh any room in your home.
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-background p-8 rounded-sm">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Why Choose Us for Basement Development?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Expert Design & Planning:</strong>
                    <span className="text-muted-foreground">We work with you to understand your vision, creating a design that maximizes space and functionality.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Skilled Tradespeople:</strong>
                    <span className="text-muted-foreground">Our team includes trusted experts in plumbing, electrical, framing, flooring, drywall, and more, all working together for the best results.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">On-Time & On-Budget:</strong>
                    <span className="text-muted-foreground">We are committed to delivering your project on schedule and within budget, with no surprises along the way.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">End-to-End Project Management:</strong>
                    <span className="text-muted-foreground">From concept to completion, we handle every aspect of your renovation, ensuring everything goes according to plan.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="bg-background py-10">
        <div className="container mx-auto max-w-4xl px-6">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Local kitchen renovation services
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Planning a kitchen project? Explore local planning details, layout
            ideas, and common questions for{" "}
            <Link href="/kitchen-renovations-sherwood-park" className="font-medium text-primary underline underline-offset-4">
              Sherwood Park kitchen renovation services
            </Link>{" "}
            and{" "}
            <Link href="/kitchen-renovations-st-albert" className="font-medium text-primary underline underline-offset-4">
              St. Albert kitchen renovation services
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-20 bg-background" id="quote">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-sm shadow-lg p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-primary" />
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-display font-semibold text-foreground mb-3">
                  Start Your Project Today
                </h2>
                <p className="text-muted-foreground">
                  Ready to begin your home renovation? Contact us today to schedule your consultation and get started on transforming your space.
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
