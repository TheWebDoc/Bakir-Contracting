import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { CheckCircle2, Phone } from "lucide-react";
import countertopImg from "@/assets/gallery/gallery-p-img42.webp";
import { setPageMetadata } from "@/lib/seo";

export function CountertopsBacksplashes() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Quartz & Granite Countertops | Edmonton & Sherwood Park",
      description:
        "Bakir Contracting installs quartz and granite countertops with coordinated backsplash finishing for kitchens in Edmonton and Sherwood Park.",
      path: "/services/countertops-backsplashes",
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
              COUNTERTOP & BACKSPLASH <span className="text-primary">INSTALLATION</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Professional Services in Edmonton and Surrounding Areas
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <a href={`${import.meta.env.BASE_URL}contact`}>Get Free Quote</a>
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
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground">
                Transform Your Kitchen or Bathroom
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                At Bakir Contracting, we specialize in delivering top-notch countertop installation and backsplash installation services throughout Edmonton, Sherwood Park, St. Albert, Leduc, Spruce Grove, and Fort Saskatchewan. Whether you're renovating your kitchen or upgrading your bathroom, we provide custom solutions, high-quality materials, and expert craftsmanship to make your space truly shine.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                A beautiful <strong>countertop</strong> and stylish <strong>backsplash</strong> can completely transform the look of your kitchen or bathroom. We focus on the sleek elegance of <strong>quartz</strong> and the timeless appeal of <strong>granite</strong>, with backsplash installations designed to complement your countertops and create a cohesive, stylish look.
              </p>
            </div>
            <div>
              <img 
                src={countertopImg} 
                alt="Countertop Installation" 
                className="w-full rounded-sm shadow-lg"
              />
            </div>
          </div>

          <div className="prose prose-lg max-w-none space-y-12">
            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Our Countertop Installation Services
              </h3>
              <p className="text-muted-foreground mb-6">
                We offer expert installation for the two countertop materials we recommend:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["Granite Countertops", "Quartz Countertops"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mt-6">
                Our team handles every step of the installation process, ensuring precision and attention to detail from measuring and cutting to installation and finishing touches. Whether it's a small bathroom vanity or a large kitchen island, we ensure your countertops are installed to perfection.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Our Backsplash Installation Services
              </h3>
              <p className="text-muted-foreground mb-6">
                A backsplash is more than just a functional addition—it's a design statement. We offer a variety of styles and materials to choose from, including:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["Tile Backsplashes (Subway, Mosaic, etc.)", "Glass Backsplashes", "Stone Backsplashes", "Metal Backsplashes"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mt-6">
                Our expert team will install your backsplash with precision, making sure it fits seamlessly with your countertops and overall design theme. Whether you prefer a classic look or a more modern aesthetic, we provide high-quality materials and craftsmanship to bring your vision to life.
              </p>
            </div>

            <div className="bg-background p-8 rounded-sm">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-6">
                Why Choose Bakir Contracting?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Experienced Professionals</strong>
                    <span className="text-muted-foreground text-sm">Our team is highly trained in the art of countertop and backsplash installation, ensuring perfect results every time.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Custom Solutions</strong>
                    <span className="text-muted-foreground text-sm">We offer a wide range of materials, colors, and styles to match your personal taste and your home's aesthetic.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">End-to-End Services</strong>
                    <span className="text-muted-foreground text-sm">From design consultation to installation and final inspection, we handle every aspect of the project.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">High-Quality Materials</strong>
                    <span className="text-muted-foreground text-sm">We use only the best materials from trusted suppliers to ensure durability and lasting beauty.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-sm border border-primary/20">
              <h4 className="text-xl font-display font-semibold text-foreground mb-4">
                Quartz, Granite & Backsplash Options
              </h4>
              <div className="space-y-4">
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Quartz</h5>
                  <p className="text-muted-foreground">
                    Quartz countertops offer a clean, modern look with a wide range of colours and patterns. They are durable, low-maintenance, and well suited to busy Edmonton-area kitchens and bathrooms.
                  </p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Granite</h5>
                  <p className="text-muted-foreground">
                    Granite provides a natural stone surface with distinctive colour and movement. Each slab is unique, durable, and brings a timeless finish to kitchens, islands, and bathroom vanities.
                  </p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Backsplash</h5>
                  <p className="text-muted-foreground">
                    Subway tiles, mosaics, patterned, chevron, we can find the right backsplash for your kitchen and budget!
                  </p>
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
            Planning a larger kitchen renovation?
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Explore layout changes, cabinetry, islands, and full remodels with our{" "}
            <Link href="/kitchen-renovations-sherwood-park" className="font-medium text-primary underline underline-offset-4">
              Sherwood Park kitchen renovation services
            </Link>{" "}
            or{" "}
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
                  Get Started Today
                </h2>
                <p className="text-muted-foreground">
                  Ready to elevate your space with new countertops and a beautiful backsplash? Contact us today to schedule a consultation.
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
