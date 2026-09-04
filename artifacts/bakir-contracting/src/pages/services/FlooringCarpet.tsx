import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { CheckCircle2, Phone } from "lucide-react";
import flooringImg from "@/assets/gallery/gallery-p-img45.webp";
import { setPageMetadata } from "@/lib/seo";

export function FlooringCarpet() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Flooring Installation | Vinyl Plank, Laminate & Tile",
      description:
        "Bakir Contracting installs vinyl plank, laminate, tile, and carpet flooring for Edmonton and Sherwood Park renovation projects.",
      path: "/services/flooring-carpet",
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
              FLOORING & CARPET <span className="text-primary">INSTALLATION</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Vinyl Plank, Laminate, Tile & Carpet Services in Edmonton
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
                Comprehensive Flooring Solutions
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                At <strong>Bakir Contracting</strong>, we specialize in professional <strong>flooring installation</strong> and <strong>carpet services</strong> for homes and businesses across <strong>Edmonton</strong>, <strong>Fort Saskatchewan</strong>, <strong>Sherwood Park</strong>, <strong>St. Albert</strong>, <strong>Leduc</strong>, and <strong>Spruce Grove</strong>. Whether you're updating your space with <strong>vinyl plank</strong>, <strong>laminate</strong>, <strong>tile flooring</strong>, or need expert <strong>carpet installation</strong>, we provide top-tier service that ensures your floors are beautiful, durable, and perfectly installed.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We understand that choosing the right flooring can be a challenging decision. With various options available, it's important to consider style, durability, and maintenance. We're here to guide you through the process, offering a broad range of <strong>flooring solutions</strong> that meet your specific needs.
              </p>
            </div>
            <div>
              <img 
                src={flooringImg} 
                alt="Flooring Installation" 
                className="w-full rounded-sm shadow-lg"
              />
            </div>
          </div>

          <div className="prose prose-lg max-w-none space-y-12">
            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Vinyl Plank Flooring: Durability and Style Combined
              </h3>
              <p className="text-muted-foreground">
                <strong>Vinyl plank flooring</strong> has quickly become a favorite for homeowners due to its affordability, durability, and realistic wood-like appearance. It's water-resistant, making it ideal for kitchens, bathrooms, and basements. Vinyl planks are also resistant to scratches, stains, and fading, making them an excellent choice for high-traffic areas.
              </p>
              <p className="text-muted-foreground mt-4">
                With a variety of textures, colors, and finishes available, vinyl plank flooring offers flexibility to suit a wide range of home styles, from contemporary to rustic. Our team will ensure a seamless installation, making your floors look like authentic wood while offering the practicality and durability vinyl provides.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Laminate Flooring: Affordable Luxury with Easy Maintenance
              </h3>
              <p className="text-muted-foreground">
                <strong>Laminate flooring</strong> is a highly versatile option that mimics the look of natural wood, stone, and other luxurious materials at a fraction of the cost. It's an excellent choice for families or anyone on a budget, offering a polished look without the maintenance required by hardwood or tile.
              </p>
              <p className="text-muted-foreground mt-4">
                One of the key benefits of laminate flooring is its ease of maintenance—just a quick sweep or mop, and you're good to go! With a variety of styles, including rustic woods, sleek modern looks, and even stone patterns, laminate adds value to your home and is an economical solution for living rooms, bedrooms, or hallways.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Tile Flooring: Timeless Elegance and Durability
              </h3>
              <p className="text-muted-foreground">
                If you want flooring that stands the test of time, <strong>tile flooring</strong> is the way to go. Whether it's ceramic, porcelain, or natural stone, tile offers both beauty and durability. Perfect for kitchens, bathrooms, and high-moisture areas, tile is naturally resistant to water and stains.
              </p>
              <p className="text-muted-foreground mt-4">
                Tiles come in an endless array of sizes, colors, and finishes, allowing you to create unique and beautiful designs that reflect your style. Whether you're opting for sleek and modern finishes or a more traditional look, our team provides expert installation that ensures your tiles are perfectly laid out for a flawless finish.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Carpet Installation: Comfort and Warmth for Your Home
              </h3>
              <p className="text-muted-foreground">
                Nothing beats the cozy, soft feel of new <strong>carpet</strong> in your home. Whether you want to create a luxurious, plush bedroom, or you need durable carpet for high-traffic areas, our expert carpet installation services will ensure a perfect fit.
              </p>
              <p className="text-muted-foreground mt-4">
                We offer a range of styles, from dense, stain-resistant carpets for heavy use to softer, plush textures for added comfort. Carpets come in various fibers and textures, such as Berber, shag, or frieze, and our team will help you select the ideal carpet based on your needs, lifestyle, and preferences.
              </p>
            </div>

            <div className="bg-background p-8 rounded-sm">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-6">
                Why Choose Bakir Contracting for Flooring & Carpet Installation?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Personalized Consultations</strong>
                    <span className="text-muted-foreground text-sm">We understand that every home and business has unique needs, and we take the time to walk you through your flooring options to find the perfect match for your space.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Expert Installation</strong>
                    <span className="text-muted-foreground text-sm">Our experienced team ensures your flooring is installed with the utmost care and precision. We guarantee a flawless, long-lasting finish with every project.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">High-Quality Materials</strong>
                    <span className="text-muted-foreground text-sm">We only use top-quality materials, sourced from trusted suppliers, to ensure your floors look stunning and withstand wear and tear for years to come.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Affordable & Transparent Pricing</strong>
                    <span className="text-muted-foreground text-sm">We offer competitive pricing with no hidden costs, ensuring that your flooring project stays within budget.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 md:col-span-2">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Efficient & Timely Service</strong>
                    <span className="text-muted-foreground text-sm">We work diligently to complete your flooring installation on time, minimizing disruptions to your daily life and ensuring you enjoy your new floors as soon as possible.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-sm border border-primary/20">
              <h4 className="text-xl font-display font-semibold text-foreground mb-4">
                Your Flooring Specialists: Carpet, Vinyl, Laminate & Tile
              </h4>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Vinyl Plank + Laminate</h5>
                  <p className="text-muted-foreground">
                    Our most popular request! We always recommend a click in vinyl plank flooring. One of the most versatile floors, and cost effective both in labour and materials! Plus it looks pretty nice too. We have a wide range of vinyl and laminate floors that can work for any of your needs!
                  </p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Carpet</h5>
                  <p className="text-muted-foreground">
                    We have a wide range of carpets to fit any setting with affordable pricing. Your feet will thank you!
                  </p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Tiles</h5>
                  <p className="text-muted-foreground">
                    Whether its shower tiles for your bathroom, or an elegant easy to clean tile for your kitchen, we have a team of skilled installers and fantastic selections of products! Hire us for your tiling and grouting services!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-20 bg-background" id="quote">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-sm shadow-lg p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-primary" />
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-display font-semibold text-foreground mb-3">
                  Get Started on Your Flooring Project Today
                </h2>
                <p className="text-muted-foreground">
                  Ready to transform your home with beautiful new flooring? Contact us for expert advice and flawless installation.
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
