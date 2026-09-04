import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { CheckCircle2, Phone } from "lucide-react";
import carpentryImg from "@assets/generated_images/service-trim-carpentry.jpg";
import { setPageMetadata } from "@/lib/seo";

export function FinishingCarpentry() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Finishing Carpentry | Trim, Doors & Custom Details",
      description:
        "Add the final details to your renovation with trim, doors, mantles, islands, and finishing carpentry from Bakir Contracting in Edmonton and Sherwood Park.",
      path: "/services/finishing-carpentry",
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
              FINISHING <span className="text-primary">CARPENTRY</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Trim, Doors, Mantles & Island Installation in Edmonton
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
            <div>
              <img 
                src={carpentryImg} 
                alt="Finishing Carpentry" 
                className="w-full rounded-sm shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground">
                Expert Carpentry Services
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                At <strong>Bakir Contracting</strong>, we specialize in <strong>finishing carpentry</strong>, enhancing your home with custom <strong>doors and trim</strong>, elegant <strong>mantles</strong>, and functional <strong>kitchen islands</strong>. Whether you are remodeling your living room, upgrading your kitchen, or adding a touch of luxury to your entryway, we offer top-quality carpentry services that bring beauty, function, and style to your home.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Serving <strong>Edmonton</strong>, <strong>Fort Saskatchewan</strong>, <strong>Sherwood Park</strong>, <strong>St. Albert</strong>, <strong>Leduc</strong>, and <strong>Spruce Grove</strong>, we pride ourselves on creating stunning, long-lasting finishes that elevate any space.
              </p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none space-y-12">
            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Finishing Carpentry
              </h3>
              <p className="text-muted-foreground">
                <strong>Finishing carpentry</strong> is the final step in the construction process, and it's where the magic happens. It involves the installation of elements like <strong>trim</strong>, <strong>molding</strong>, <strong>baseboards</strong>, and other finishing touches that make your home feel complete. Our expert carpenters ensure that every edge is smooth, every corner is sharp, and your home has the polished, custom look you desire.
              </p>
              <p className="text-muted-foreground mt-4">
                Whether you're looking for sleek, modern trim or intricate, classic molding, we can provide the right style and design to suit your preferences. From large-scale remodels to simple upgrades, our team is skilled at transforming any room into something special.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Doors and Trim Installation
              </h3>
              <p className="text-muted-foreground">
                New <strong>doors and trim</strong> can completely change the look of your home. Our carpentry team specializes in installing beautiful, functional doors that enhance the aesthetic of your interior. We offer a wide selection of door styles, including traditional, modern, or custom designs to fit your vision.
              </p>
              <p className="text-muted-foreground mt-4">
                Along with door installation, we focus on <strong>trim</strong> to provide a clean, polished look that ties together the room's design. From crown molding to baseboards and window casings, we ensure every detail is meticulously installed for a seamless, elegant finish.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Custom Mantles
              </h3>
              <p className="text-muted-foreground">
                A <strong>custom mantle</strong> is an excellent way to create a striking focal point in your living room, family room, or any area with a fireplace. Our team specializes in building and installing custom mantles that complement the style of your home. Whether you prefer a classic wood mantle or something more contemporary with built-in shelving, we can design and craft the perfect feature piece for your space.
              </p>
              <p className="text-muted-foreground mt-4">
                Our skilled carpenters work with various materials such as wood, stone, and more to create mantles that reflect your style and meet your functional needs. Whether for a new fireplace or as part of a renovation, we will ensure your custom mantle is both beautiful and practical.
              </p>
            </div>

            <div className="bg-background p-8 rounded-sm">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-6">
                Why Choose Bakir Contracting for Your Carpentry Projects?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Skilled & Experienced Carpenters</strong>
                    <span className="text-muted-foreground text-sm">Our team brings years of expertise in finishing carpentry, door and trim installation, custom mantles, and kitchen islands, ensuring precise, high-quality work every time.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Tailored Solutions</strong>
                    <span className="text-muted-foreground text-sm">We take the time to understand your vision and provide custom solutions that suit your space and style.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Attention to Detail</strong>
                    <span className="text-muted-foreground text-sm">We pay close attention to every detail, from the quality of materials to the precision of installation, delivering a polished, professional finish.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Competitive Pricing</strong>
                    <span className="text-muted-foreground text-sm">We offer affordable rates for top-tier carpentry services, ensuring you get the best value for your investment.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 md:col-span-2">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Timely & Efficient Service</strong>
                    <span className="text-muted-foreground text-sm">We complete all projects on schedule, ensuring that your renovation or upgrade is done on time with minimal disruption.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-sm border border-primary/20">
              <h4 className="text-xl font-display font-semibold text-foreground mb-4">
                Finishing Carpentry Experts
              </h4>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Trim, Doors, Baseboards</h5>
                  <p className="text-muted-foreground">
                    We take pride in clean cuts, straight lines, and smooth doors! Whether we are changing old trim, or working in new construction we have the expertise and attention to detail to perform a clean finishing job. And with our in-house team of experienced painters, we will make sure it is caulked in, filled, and painted to perfection!
                  </p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Cabinets, Shelving, Countertops, Island Adjustments</h5>
                  <p className="text-muted-foreground mb-3">
                    Hire us to remodel your kitchen! We can do anything from full scale replacements, to simple trimming and re-fitting jobs.
                  </p>
                  <p className="text-muted-foreground font-medium">Services Include:</p>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Cabinet installation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Countertop replacement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Floating shelves</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Mantle installation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Trimming/Re-sizing islands</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>Cabinet door adjustments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">–</span>
                      <span>And more!</span>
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
                  Get Started with Your Carpentry Project
                </h2>
                <p className="text-muted-foreground">
                  Ready to add a unique touch to your home? Contact us today to schedule a consultation and start your project.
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
