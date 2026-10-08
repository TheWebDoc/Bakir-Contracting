import { useEffect } from "react";
import { Link } from "wouter";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { setPageMetadata } from "@/lib/seo";
import kitchenImage from "@/assets/gallery/gallery-p-img2.webp";

const services = [
  ["Layout and workflow", "Plan better traffic flow, usable preparation space, and a layout that fits your household."],
  ["Cabinetry and storage", "Explore cabinet updates, practical drawers, pantry storage, and island options."],
  ["Countertops and backsplashes", "Coordinate quartz or granite surfaces with tile and finishing details."],
  ["Lighting, flooring, and finishing", "Bring the room together with durable flooring, useful lighting, paint, and trim."],
];

export function KitchenRenovations() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Kitchen Renovations in Edmonton | Bakir Contracting",
      description: "Plan kitchen renovations in Edmonton and surrounding areas with Bakir Contracting. Explore layouts, cabinetry, countertops, storage, lighting, and finishing.",
      path: "/services/kitchen-renovations",
      image: kitchenImage,
    });
  }, []);

  return (
    <main className="w-full">
      <section className="bg-foreground py-16 text-white md:py-24">
        <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
          <div className="min-w-0 space-y-6">
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              Kitchen Renovations <span className="text-primary">in Edmonton</span>
            </h1>
            <p className="text-lg leading-relaxed text-gray-300">
              Improve the kitchen you use every day with better storage, a
              practical layout, durable countertops, lighting, and careful
              finishing. Bakir Contracting helps homeowners in Edmonton,
              Sherwood Park, and St. Albert plan coordinated kitchen updates
              and larger remodeling projects.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild>
                <Link href="/contact">Request a free estimate</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/20 text-white hover:bg-white/10">
                <a href="tel:7806555709"><Phone className="mr-2 h-5 w-5" />(780) 655-5709</a>
              </Button>
            </div>
          </div>
          <img src={kitchenImage} alt="Before and after a kitchen renovation by Bakir Contracting" width={1000} height={1000} fetchPriority="high" className="aspect-square w-full rounded-sm object-contain" />
        </div>
      </section>
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <h2 className="mb-8 font-display text-3xl font-semibold text-foreground">Plan the kitchen around your needs</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map(([title, text]) => (
              <div key={title} className="rounded-sm border border-border bg-background p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-foreground">Explore kitchen services and planning guides</h2>
            <ul className="space-y-3 text-primary underline underline-offset-4">
              <li><Link href="/kitchen-renovations-sherwood-park">Kitchen renovations in Sherwood Park</Link></li>
              <li><Link href="/kitchen-renovations-st-albert">Kitchen renovations in St. Albert</Link></li>
              <li><Link href="/services/countertops-backsplashes">Countertop and backsplash installations</Link></li>
              <li><Link href="/blog/kitchen-renovations-edmonton-planning-guide">Edmonton kitchen-renovation planning guide</Link></li>
              <li><Link href="/gallery">Renovation project photos</Link></li>
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-background py-16 md:py-20" id="quote">
        <div className="container mx-auto max-w-2xl px-6">
          <div className="rounded-sm border-t-4 border-primary bg-white p-6 shadow-lg md:p-8">
            <h2 className="font-display text-3xl font-semibold text-foreground">Request a free estimate</h2>
            <p className="mb-6 mt-3 text-muted-foreground">Tell us about your kitchen and what you would like to improve.</p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
