import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { setPageMetadata } from "@/lib/seo";
import bathroomImage from "@/assets/gallery/gallery-p-img35.webp";

const services = [
  {
    title: "Complete ensuite and washroom overhauls",
    text: "Full remodels and layout reconfigurations tailored to your daily routine.",
  },
  {
    title: "Custom walk-in showers",
    text: "Discuss curbless designs, custom niches, built-in bench seating, and frameless glass enclosures.",
  },
  {
    title: "Cabinetry and countertops",
    text: "Space-saving floating vanities, dual-sink layouts, and durable stone surfaces.",
  },
  {
    title: "Professional tile installation",
    text: "Custom backsplashes, tub surrounds, and flooring options, including heated-floor planning.",
  },
  {
    title: "Lighting and ventilation improvements",
    text: "Plan modern lighting and moisture-control ventilation alongside any plumbing or electrical coordination your project requires.",
  },
];

const steps = [
  {
    title: "On-site consultation and estimate",
    text: "Assess your existing bathroom, discuss your goals, measure the space, and review an estimate based on the work planned.",
  },
  {
    title: "Design and material selection",
    text: "Finalize a functional layout and select durable, stylish finishes. Confirm any permitting requirements before construction begins.",
  },
  {
    title: "Construction and reveal",
    text: "Coordinate the build with attention to workmanship, a clean workspace, and communication. Finish with a walkthrough of your new bathroom and any remaining details.",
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
      title: "Bathroom Renovations Sherwood Park | Expert Remodeling by Bakir Contracting",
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
        <div className="container relative z-10 mx-auto grid grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
          <div className="min-w-0 space-y-6">
            <p className="font-display text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Bathroom remodeling · Sherwood Park, Alberta
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              Bathroom Renovations{" "}
              <span className="text-primary">in Sherwood Park</span>
            </h1>
            <p className="text-xl font-medium leading-relaxed text-white">
              Upgrade your daily routine with a beautifully functional,
              expertly built space.
            </p>
            <p className="max-w-2xl text-lg leading-relaxed text-gray-300">
              A bathroom should be more than a utility room — it should be a
              comfortable, practical space built around your family's daily
              life. Bakir Contracting helps Sherwood Park homeowners plan
              complete bathroom remodels, custom ensuite upgrades, and modern
              washroom transformations.
            </p>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild className="h-auto min-h-14 max-w-full whitespace-normal px-5 py-3 text-center">
                <a href={`${import.meta.env.BASE_URL}contact`}>Get your free Sherwood Park estimate</a>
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
        <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="mb-3 font-display text-sm font-medium uppercase tracking-widest text-primary">
              Local bathroom remodeling
            </p>
            <h2 className="font-display text-3xl font-semibold text-foreground md:text-4xl">
              Bathroom remodeling for Sherwood Park homes
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Successful remodeling means coordinating the layout, plumbing,
              electrical work, waterproofing, and custom tile details. Thoughtful
              planning and careful installation help create a bathroom that
              is comfortable to use and built to last.
            </p>
            <h3 className="mt-7 font-display text-xl font-semibold text-foreground">
              Planned around your home and local conditions
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Whether you are updating an older layout in Broadmoor or Glen Allan,
              or personalizing a home in Summerwood, start by reviewing the
              existing plumbing, electrical layout, and ventilation. An unused
              soaking tub might become a walk-in shower, while a dated vanity
              can make way for more useful storage.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Alberta winters make ventilation and moisture management important
              planning considerations. Discuss properly installed waterproofing,
              durable tile, and fixtures that are practical to clean and maintain.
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
              Our bathroom remodeling services
            </h2>
            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service.title} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold text-foreground">{service.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed">{service.text}</p>
                  </div>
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
              Our three-step renovation process
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We respect your time and your home. Clear planning helps you
              understand what is happening at each stage of the build.
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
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
        <div className="container mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-6 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="font-display text-sm font-medium uppercase tracking-widest text-primary">
              Start with a conversation
            </p>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              Ready to plan your Sherwood Park bathroom renovation?
            </h2>
            <p className="leading-relaxed text-gray-300">
              If your bathroom no longer fits your family's needs, start by
              exploring layout options, material choices, and a realistic
              assessment of what is possible in your home. Share what you
              would like to change and request an estimate for your project.
            </p>
            <a
              href="mailto:bakircontractingcorp@gmail.com"
              className="inline-flex max-w-full items-center gap-2 text-primary underline underline-offset-4"
            >
              <span className="break-all">Email bakircontractingcorp@gmail.com</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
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
