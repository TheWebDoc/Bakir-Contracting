import { QuoteForm } from "@/components/QuoteForm";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Star, Quote } from "lucide-react";

// Wait until images exist or use Fallbacks. We'll use the generated paths.
// If generated images aren't ready, Vite will error. I'll import them inside standard syntax.
import heroBg from "@assets/generated_images/hero-basement.jpg";
import serviceFlooring from "@assets/generated_images/service-flooring.jpg";
import serviceShower from "@assets/generated_images/service-shower.jpg";
import serviceKitchen from "@assets/generated_images/service-kitchen.jpg";
import serviceCarpentry from "@assets/generated_images/service-carpentry.jpg";

export function Home() {
  return (
    <div className="w-full flex flex-col">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-10 pb-20" id="quote">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Luxury Finished Basement" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/40" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Copy */}
            <div className="lg:col-span-7 text-white space-y-8 animate-in slide-in-from-left-8 duration-1000">
              <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 px-4 py-2 rounded-sm text-sm font-display tracking-widest text-primary-foreground uppercase">
                <CheckCircle2 className="h-4 w-4" /> Edmonton & Sherwood Park
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-semibold leading-[1.1] tracking-tight">
                EXCEPTIONAL CRAFTSMANSHIP <span className="text-primary block">FOR YOUR HOME.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-300 font-light max-w-2xl leading-relaxed">
                Specializing in high-end residential renovations, pristine finishing carpentry, premium flooring, and custom tile installations. We bring your vision to life with uncompromising quality.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4">
                {[
                  "Free Quotes",
                  "Fully Insured",
                  "Expert Team",
                  "On-Time Delivery",
                  "Premium Materials",
                  "Transparent Pricing"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-medium text-gray-200">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Form */}
            <div className="lg:col-span-5 w-full max-w-md mx-auto lg:ml-auto animate-in slide-in-from-right-8 duration-1000 delay-200 fill-mode-both">
              <div className="bg-white rounded-sm shadow-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-primary" />
                <div className="mb-8">
                  <h2 className="text-3xl font-display font-semibold text-foreground mb-2">Request a Quote</h2>
                  <p className="text-muted-foreground text-sm">
                    Fill out the form below and Tariq will get back to you with a free, no-obligation estimate.
                  </p>
                </div>
                
                <QuoteForm />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-24 bg-background relative" id="services">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl space-y-4">
              <h4 className="text-primary font-display tracking-widest uppercase font-medium">Our Expertise</h4>
              <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
                PREMIUM RENOVATION SERVICES
              </h2>
            </div>
            <Button asChild variant="outline" size="lg">
              <a href="#quote">Start Your Project</a>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              image={serviceFlooring}
              title="Flooring Installation"
              description="Flawless installation of laminate, luxury vinyl plank (LVP), and hardwood flooring. Precision cuts and seamless transitions."
            />
            <ServiceCard 
              image={serviceShower}
              title="Custom Tile & Showers"
              description="Luxury custom tile showers, backsplashes, and floors. Impeccable grout lines, waterproofing, and high-end finishes."
            />
            <ServiceCard 
              image={serviceCarpentry}
              title="Finishing Carpentry"
              description="Crown molding, wainscoting, baseboards, and custom trim work. The meticulous details that elevate a home from standard to luxury."
            />
            <ServiceCard 
              image={heroBg}
              title="Basement Finishing"
              description="Turn unused space into a stunning living area. Complete framing, drywall, flooring, and finishing for a seamless extension of your home."
            />
            <ServiceCard 
              image={serviceKitchen}
              title="Drywall & Taping"
              description="Smooth, perfect walls ready for paint. Expert boarding, taping, mudding, and sanding with an eye for absolute perfection."
            />
            <ServiceCard 
              image={serviceKitchen}
              title="Interior/Exterior Painting"
              description="Crisp lines, even coverage, and premium paints. We breathe new life into cabinets, walls, and exteriors with professional application."
            />
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-24 bg-white" id="reviews">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h4 className="text-primary font-display tracking-widest uppercase font-medium">Client Testimonials</h4>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
              TRUSTED BY HOMEOWNERS
            </h2>
            <p className="text-muted-foreground text-lg">
              Don't just take our word for it. Read what our clients have to say about their renovation experience with Bakir Contracting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ReviewCard 
              name="Lindsay Eckert"
              text="After getting a few quotes to re-paint our kitchen cabinets, I was so discouraged. BUT then Tariq gave us an incredible quote to refresh the entire kitchen for the cost the other company gave us to do only the cabinets. And it looks INCREDIBLE! Tariq and his contractors painted all our cabinets, replaced our countertop, and installed a backsplash. I really appreciated the attention to detail... Our kitchen is completely transformed. Would absolutely hire his services again!"
            />
            <ReviewCard 
              name="Debbie Ryder"
              text="This is my first renovation experience so I was a little nervous but I really needed new floors. Tariq made the entire process seamless and really easy. The craftsmanship is excellent and they left the site cleaner than they found it."
            />
            <ReviewCard 
              name="John M."
              text="Incredible attention to detail on our custom shower rebuild. Tariq's team is professional, clean, and delivered beyond our expectations. The tile work is flawless and the glass installation was perfectly executed."
            />
            <ReviewCard 
              name="Sarah W."
              text="Bakir Contracting transformed our outdated main floor with beautiful hardwood and fresh paint. Highly recommend for any premium renovation. They showed up on time every day and finished the project right on schedule."
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-grid" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl space-y-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white">
            READY TO TRANSFORM YOUR SPACE?
          </h2>
          <p className="text-xl text-gray-300 font-light leading-relaxed">
            Contact Tariq today for a free, no-obligation quote. Let's discuss your vision and bring it to life with unparalleled craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button size="lg" asChild className="w-full sm:w-auto h-16 px-10 text-lg">
              <a href="#quote">Request A Quote</a>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto h-16 px-10 text-lg border-white/20 text-white hover:bg-white/10">
              <a href="tel:7806555709">Call (780) 655-5709</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ image, title, description }: { image: string, title: string, description: string }) {
  return (
    <div className="group relative overflow-hidden rounded-sm bg-white border border-border shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
      <div className="aspect-[4/3] overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-display font-semibold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
        <div className="mt-auto pt-6">
          <a href="#quote" className="text-primary font-display uppercase tracking-widest text-sm font-medium hover:text-foreground transition-colors inline-flex items-center gap-2">
            Inquire Now <span className="text-lg leading-none transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ name, text }: { name: string, text: string }) {
  return (
    <div className="bg-background border border-border p-6 rounded-sm shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display font-bold text-lg">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-foreground text-sm">{name}</h4>
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-current" />
            ))}
          </div>
        </div>
      </div>
      <div className="relative flex-1">
        <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/10 -rotate-12" />
        <p className="text-sm text-muted-foreground leading-relaxed relative z-10 line-clamp-6 hover:line-clamp-none transition-all">
          "{text}"
        </p>
      </div>
      <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-xs font-medium text-gray-500">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Google Review
      </div>
    </div>
  );
}
