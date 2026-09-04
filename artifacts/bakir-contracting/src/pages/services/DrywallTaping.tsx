import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { CheckCircle2, Phone } from "lucide-react";
import drywallImg from "@assets/generated_images/service-drywall.jpg";
import { setPageMetadata } from "@/lib/seo";

export function DrywallTaping() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Drywall Installation & Taping | Edmonton & Sherwood Park",
      description:
        "Get smooth, professional drywall installation and taping for renovation projects in Edmonton and Sherwood Park from Bakir Contracting.",
      path: "/services/drywall-taping",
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
              DRYWALL INSTALLATION <span className="text-primary">& TAPING</span>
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
            <div>
              <img 
                src={drywallImg} 
                alt="Drywall Taping" 
                className="w-full rounded-sm shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground">
                Expert Drywall Services
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Whether you need a full new basement drywalled and taped, or a few small holes repaired, we can help! In this job, we helped a customer patch some huge gouges after they removed wallpaper. Two coats of mud, sanding, priming, and painting and now <strong>its good as new!</strong>
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At <strong>Bakir Contracting</strong>, we offer professional <strong>drywall installation</strong>, <strong>taping</strong>, and <strong>repair services</strong> across <strong>Edmonton</strong>, <strong>Fort Saskatchewan</strong>, <strong>Sherwood Park</strong>, <strong>St. Albert</strong>, <strong>Leduc</strong>, and <strong>Spruce Grove</strong>. Whether you're building a new home, renovating a space, or need quick repairs, our experienced team ensures high-quality results every time.
              </p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none space-y-12">
            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Our Drywall Services
              </h3>
              <p className="text-muted-foreground mb-6">
                We provide a comprehensive range of <strong>drywall services</strong> tailored to your specific needs. From smooth installations to seamless repairs, Bakir Contracting is your trusted partner for drywall projects.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-foreground mb-3">
                Drywall Installation
              </h4>
              <p className="text-muted-foreground">
                Our expert team specializes in <strong>drywall installation</strong>, handling everything from new builds to renovations. We make sure each sheet is carefully installed and securely fastened to ensure a long-lasting, durable result. We can handle any size project, whether you're adding a room, renovating your basement, or simply replacing old drywall.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-foreground mb-3">
                Drywall Taping & Mudding
              </h4>
              <p className="text-muted-foreground">
                Once drywall is installed, the next crucial step is <strong>taping</strong> and <strong>mudding</strong>. We use the best techniques and materials to cover seams and joints, applying multiple layers of joint compound to ensure a smooth, flawless finish. Our team pays close attention to every detail, ensuring no cracks, bubbles, or imperfections are visible.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-foreground mb-3">
                Drywall Repairs
              </h4>
              <p className="text-muted-foreground">
                Need to fix holes, cracks, or water damage? Our <strong>drywall repair services</strong> restore your walls to their original condition. Whether it's a small hole from a nail or larger damage caused by water or accidents, we provide seamless repairs that blend perfectly with your existing walls. We ensure the repaired areas are virtually indistinguishable from the rest of the surface.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-foreground mb-3">
                Custom Drywall Solutions
              </h4>
              <p className="text-muted-foreground">
                For unique design needs, we offer <strong>custom drywall solutions</strong>. From arched ceilings to textured finishes, we can create the look you envision. No project is too intricate for our team, and we'll tailor our drywall work to match your specific style and design preferences.
              </p>
            </div>

            <div className="bg-background p-8 rounded-sm">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-6">
                Why Choose Bakir Contracting for Drywall Services?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Experienced Professionals</strong>
                    <span className="text-muted-foreground text-sm">Our team of drywall specialists has years of experience in the industry, ensuring top-quality results every time.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Attention to Detail</strong>
                    <span className="text-muted-foreground text-sm">We focus on precision, ensuring that every seam is perfectly taped and the finish is flawless.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Affordable Pricing</strong>
                    <span className="text-muted-foreground text-sm">We offer competitive pricing for all of our drywall services, making sure you get great value for your investment.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Efficient Project Management</strong>
                    <span className="text-muted-foreground text-sm">We respect your time and budget, completing every project on schedule and within your desired price range.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 md:col-span-2">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground">Comprehensive Services</strong>
                    <span className="text-muted-foreground text-sm">Whether it's drywall installation, taping, or repairs, we handle all your drywall needs from start to finish.</span>
                  </div>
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
                  Contact Us for Your Drywall Needs
                </h2>
                <p className="text-muted-foreground">
                  If you're in need of drywall installation, taping, or repairs, Bakir Contracting is here to help. Schedule a consultation today.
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
