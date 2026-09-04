import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { CheckCircle2, Phone } from "lucide-react";
import paintingImg from "@/assets/gallery/gallery-p-img38.webp";
import { setPageMetadata } from "@/lib/seo";

export function PaintingCoatings() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Interior Painting & Cabinet Refinishing | Edmonton",
      description:
        "Refresh your home with interior and exterior painting, coatings, and cabinet refinishing from Bakir Contracting in Edmonton and Sherwood Park.",
      path: "/services/painting-coatings",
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
              PAINTING & <span className="text-primary">COATINGS</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Interior, Exterior, Cabinet Refinishing & Specialty Coatings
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
                Complete Home Renovation Services
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                At <strong>Bakir Contracting</strong>, we offer a wide range of home improvement services to enhance both the exterior and interior of your property. From expert <strong>exterior painting</strong> in <strong>Edmonton</strong> to <strong>cabinet refinishing</strong> in <strong>St. Albert</strong>, <strong>deck staining services</strong> in <strong>Fort Saskatchewan</strong>, and <strong>concrete sealing</strong>, we bring years of experience to every project.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team of skilled professionals ensures that every task is completed to the highest standard, using quality materials that guarantee long-lasting results. Whether you're looking to give your home a fresh new look or protect your surfaces from the elements, we have the expertise to make your renovation dreams a reality.
              </p>
            </div>
            <div>
              <img 
                src={paintingImg} 
                alt="Professional Painting" 
                className="w-full rounded-sm shadow-lg"
              />
            </div>
          </div>

          <div className="prose prose-lg max-w-none space-y-12">
            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Exterior Painting in Edmonton: Refresh Your Home's Curb Appeal
              </h3>
              <p className="text-muted-foreground">
                A fresh coat of paint can completely transform the look of your home's exterior, boosting its curb appeal and protecting it from the harsh Canadian weather. Our expert team specializes in <strong>exterior painting</strong> in <strong>Edmonton</strong>, providing services for everything from siding and trim to doors and shutters. We use high-quality paints and finishes that are designed to withstand the elements, ensuring your home looks great year-round.
              </p>
              <p className="text-muted-foreground mt-4">
                Whether you're repainting your home for maintenance or giving it a brand-new color scheme, we'll deliver exceptional results that enhance your home's aesthetic and increase its value.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Cabinet Refinishing in St. Albert: Affordable Upgrades
              </h3>
              <p className="text-muted-foreground">
                If you're looking to update your kitchen or bathroom without the cost of a full remodel, <strong>cabinet refinishing</strong> in <strong>St. Albert</strong> is a perfect solution. Our refinishing experts can restore and modernize your cabinets, giving them a fresh new look with minimal disruption. From sanding and staining to painting, we ensure a high-quality finish that will make your cabinets look brand new.
              </p>
              <p className="text-muted-foreground mt-4">
                With a wide range of colors and finishes to choose from, we can customize your cabinets to match the style of your home, whether you prefer a traditional, contemporary, or rustic look.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Deck Staining Services in Fort Saskatchewan
              </h3>
              <p className="text-muted-foreground">
                <strong>Deck staining</strong> is essential for preserving the beauty and durability of your outdoor spaces. Whether you have a new deck or need to maintain an existing one, our <strong>deck staining services</strong> in <strong>Fort Saskatchewan</strong> provide the protection your deck needs to withstand the weather while keeping it looking stunning.
              </p>
              <p className="text-muted-foreground mt-4">
                We use high-quality stains that protect your deck from UV rays, moisture, and wear, helping it last longer and maintain its vibrant color. Additionally, our team can offer expert advice on deck maintenance to keep it looking great year-round.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Best Concrete Sealing for Driveways and Patios
              </h3>
              <p className="text-muted-foreground">
                <strong>Concrete sealing</strong> is an essential service for preserving the integrity and appearance of your driveway, patio, or other concrete surfaces. Our <strong>concrete sealing</strong> specialists use high-quality sealants that protect your concrete from water damage, stains, cracks, and wear. Whether it's a <strong>driveway</strong>, <strong>patio</strong>, or walkway, sealing helps extend the life of your concrete surfaces and keeps them looking fresh and well-maintained.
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
                    <strong className="block text-foreground">Expert Craftsmanship</strong>
                    <span className="text-muted-foreground text-sm">Our team of skilled professionals ensures every project is completed with precision and attention to detail.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">High-Quality Materials</strong>
                    <span className="text-muted-foreground text-sm">We use the best materials to ensure durability, performance, and aesthetic appeal.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Affordable & Transparent Pricing</strong>
                    <span className="text-muted-foreground text-sm">Get high-quality services at competitive rates with no hidden costs.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Timely & Reliable</strong>
                    <span className="text-muted-foreground text-sm">We complete projects on time, ensuring minimal disruption to your daily life.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-sm border border-primary/20">
              <h4 className="text-xl font-display font-semibold text-foreground mb-4">
                Our Painting & Coating Services
              </h4>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Interior Painting</h5>
                  <p className="text-muted-foreground">
                    Our team can tackle any interior painting job including: walls, trim, doors, ceilings. We have lots of experience in repaint as well as new construction, and perform all the necessary prep work such as caulking, filling, sanding. No job is too big or too small!
                  </p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Exterior Painting</h5>
                  <p className="text-muted-foreground mb-3">
                    Exterior painting requires a lot of knowledge on prep, products, and application to ensure a durable job that withholds the harsh weather in our province! Hire a contractor you can trust to source the right materials, perform the necessary prep, and ensure the conditions are right for your job.
                  </p>
                  <p className="text-muted-foreground font-medium">Surfaces we paint include:</p>
                  <ul className="mt-2 grid grid-cols-2 gap-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Stucco</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Window trim and doors</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Vinyl Siding</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Driveways/steps</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Aluminum siding</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Pergolas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Wood siding</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Decks, fences</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Specialty Coatings: Cabinets, Railings, Etc.</h5>
                  <p className="text-muted-foreground mb-3">
                    Painting goes beyond just paint! We offer a range of specialty coatings including: elastomeric, polyurethane, varnish, concrete sealant, and more!
                  </p>
                  <p className="text-muted-foreground mb-3">
                    Many jobs can be done using coatings, and can save alot of money from having things replaced. For instance, we do lots of cabinet painting. By using the proper prep procedures, primer, and polyurethane enamel coating, we can create a durable and elegant finish for a fraction of the cost of replacements.
                  </p>
                  <p className="text-muted-foreground font-medium">Some speciality jobs we do include:</p>
                  <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Cabinet and Railings painting/refinishing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Plastic/Aluminum Exterior trim and doors</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Staining decks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Concrete Sealing</span>
                    </li>
                  </ul>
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
                  Start Your Home Renovation Today
                </h2>
                <p className="text-muted-foreground">
                  Ready to transform your home? Contact us for professional painting, cabinet refinishing, deck staining, and more.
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
