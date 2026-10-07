import { useEffect } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { setPageMetadata } from "@/lib/seo";

export function Contact() {
  useEffect(() => {
    setPageMetadata({
      title: "Request a Renovation Consultation | Bakir Contracting",
      description:
        "Contact Bakir Contracting to discuss your Edmonton or Sherwood Park kitchen, bathroom, basement, or full home renovation project.",
      path: "/contact",
    });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-foreground text-white py-20">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h1 className="font-display text-5xl md:text-6xl font-semibold uppercase tracking-wide">
            Request A <span className="text-primary">Free Quote</span>
          </h1>
          <p className="mt-6 text-lg text-gray-300">
            Tell us about your project and Tariq will get back to you with a free, no-obligation estimate.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-medium uppercase tracking-widest text-foreground mb-6">
                Get In Touch
              </h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Call or text</p>
                    <a href="tel:7806555709" className="font-display text-xl tracking-wider text-foreground hover:text-primary transition-colors">
                      (780) 655-5709
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href="mailto:bakircontractingcorp@gmail.com" className="text-foreground hover:text-primary transition-colors">
                      bakircontractingcorp@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Service area</p>
                    <p className="text-foreground">Edmonton, Sherwood Park, St. Albert & surrounding areas</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Response time</p>
                    <p className="text-foreground">Free quotes, fast turnaround</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="border-t border-border pt-8 space-y-3">
              {["Free Quotes", "Fully Insured", "On-Time Delivery", "Transparent Pricing"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border-t-4 border-primary shadow-xl p-8 md:p-10">
              <h2 className="font-display text-2xl font-medium text-foreground mb-2">Request a Quote</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Fill out the form below and Tariq will get back to you with a free, no-obligation estimate.
              </p>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
