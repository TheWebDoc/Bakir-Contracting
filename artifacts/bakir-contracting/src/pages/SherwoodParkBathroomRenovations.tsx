import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { setPageMetadata } from "@/lib/seo";
import bathroomImage from "@/assets/gallery/gallery-p-img35.webp";

const services = [
  "Full bathroom and ensuite renovations",
  "Custom showers, tile, and tub surrounds",
  "Vanity, cabinetry, countertop, and storage updates",
  "Flooring, lighting, and ventilation improvements",
];

const steps = [
  {
    title: "Consultation and estimate",
    text: "Talk through your goals, existing layout, priorities, and the work you want completed. Request an estimate based on the project scope.",
  },
  {
    title: "Planning and selections",
    text: "Review layout options, fixtures, tile, cabinetry, and other finish choices before construction begins.",
  },
  {
    title: "Construction and walkthrough",
    text: "Coordinate the renovation work, then review the finished space and any remaining details together.",
  },
];

const faqs = [
  {
    question: "How long does a bathroom renovation take?",
    answer:
      "The schedule depends on the size of the room, the amount of demolition, material availability, and whether plumbing or electrical work is changing. Ask for a project-specific timeline during the estimate.",
  },
  {
    question: "Will my Sherwood Park bathroom renovation need a permit?",
    answer:
      "Permit requirements depend on the work being done. Changes to plumbing, electrical systems, or the structure may require approvals. Confirm requirements with Strathcona County before work starts.",
  },
  {
    question: "How can I make a small bathroom feel more spacious?",
    answer:
      "Consider a wall-mounted vanity, recessed storage, well-planned lighting, and a shower layout that keeps sightlines open. The best choices depend on the room’s measurements and how you use it.",
  },
];

export function SherwoodParkBathroomRenovations() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Bathroom Renovations in Sherwood Park | Bakir Contracting",
      description:
        "Plan your Sherwood Park bathroom renovation with Bakir Contracting. Explore custom ensuites, walk-in showers, tile, vanity upgrades, and full bathroom remodels.",
      path: "/bathroom-renovations-sherwood-park",
      image: bathroomImage,
    });
  }, []);

  return (
    <main className="w-full">
      <section className="relative overflow-hidden bg-foreground py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-primary/5 pattern-grid" />
        <div className="container relative z-10 mx-auto grid items-center gap-10 px-6 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="font-display text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Bathroom remodeling · Sherwood Park, Alberta
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              Bathroom Renovations{" "}
              <span className="text-primary">in Sherwood Park</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-gray-300">
              Plan a comfortable, practical bathroom around your home and daily
              routine. Bakir Contracting works with homeowners on bathroom
              remodels, ensuite updates, showers, tile, and finishing details.
            </p>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <Button size="lg" asChild>
                <a href={`${import.meta.env.BASE_URL}contact`}>Request a free estimate</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/20 text-white hover:bg-white/10"
              >
                <a href="tel:7806555709">
                  <Phone className="mr-2 h-5 w-5" />
                  (780) 655-5709
                </a>
              </Button>
            </div>
          </div>
          <img
            src={bathroomImage}
            alt="Bathroom renovation project by Bakir Contracting"
            width={960}
            height={720}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-sm object-cover shadow-xl"
          />
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="mb-3 font-display text-sm font-medium uppercase tracking-widest text-primary">
              Local bathroom remodeling
            </p>
            <h2 className="font-display text-3xl font-semibold text-foreground md:text-4xl">
              Plan a bathroom that works for your Sherwood Park home
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Every renovation starts with the room you have and the changes
              that matter most to you. Consider the layout, plumbing and
              electrical locations, storage needs, moisture control, and the
              finishes that will suit your household. A clear scope makes it
              easier to compare options and plan the work.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Bakir Contracting serves homeowners in Sherwood Park and the
              surrounding Edmonton area. Explore the{" "}
              <Link
                href="/services/bathroom-renovations"
                className="font-medium text-primary underline underline-offset-4"
              >
                bathroom renovation service overview
              </Link>{" "}
              or{" "}
              <Link
                href="/gallery"
                className="font-medium text-primary underline underline-offset-4"
              >
                browse renovation project photos
              </Link>
              .
            </p>
          </div>
          <div className="rounded-sm border border-border bg-background p-7">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Bathroom renovation services
            </h2>
            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              The right scope depends on your home and the changes planned.
              Ask about your project during a consultation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 font-display text-sm font-medium uppercase tracking-widest text-primary">
              What to expect
            </p>
            <h2 className="font-display text-3xl font-semibold text-foreground md:text-4xl">
              A clear path from planning to the final walkthrough
            </h2>
          </div>
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="bg-white p-7 shadow-sm">
                <span className="font-display text-3xl font-semibold text-primary">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="mb-8 text-center">
            <p className="mb-3 font-display text-sm font-medium uppercase tracking-widest text-primary">
              Helpful answers
            </p>
            <h2 className="font-display text-3xl font-semibold text-foreground md:text-4xl">
              Sherwood Park bathroom renovation FAQs
            </h2>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="cursor-pointer list-none pr-8 font-display text-lg font-semibold text-foreground marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                  {faq.question}
                  <span className="float-right text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foreground py-16 text-white md:py-20" id="quote">
        <div className="container mx-auto grid max-w-6xl items-start gap-10 px-6 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="font-display text-sm font-medium uppercase tracking-widest text-primary">
              Start with a conversation
            </p>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              Ready to plan your Sherwood Park bathroom renovation?
            </h2>
            <p className="leading-relaxed text-gray-300">
              Share what you would like to change and request an estimate for
              your project.
            </p>
            <a
              href="mailto:bakircontractingcorp@gmail.com"
              className="inline-flex items-center gap-2 text-primary underline underline-offset-4"
            >
              Email bakircontractingcorp@gmail.com
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="rounded-sm bg-white p-6 text-foreground shadow-xl md:p-8">
            <h2 className="mb-2 font-display text-2xl font-semibold">
              Request a free estimate
            </h2>
            <p className="mb-6 text-sm text-muted-foreground">
              Tell us about your bathroom and the updates you have in mind.
            </p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
