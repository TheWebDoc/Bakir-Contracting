import { useEffect } from "react";
import { Link } from "wouter";
import ReactMarkdown from "react-markdown";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { usePageMetadata } from "@/lib/seo";
import bathroomImage from "@/assets/gallery/gallery-p-img35.webp";

interface BathroomLocationPageProps {
  city: string;
  heading: string;
  title: string;
  description: string;
  path: string;
  content: string;
  kitchenPath: string;
}

const locations = [
  { path: "/services/bathroom-renovations", label: "Bathroom renovations in Edmonton" },
  { path: "/bathroom-renovation-st-albert", label: "Bathroom remodelers in St. Albert" },
  { path: "/bathroom-renovations-sherwood-park", label: "Bathroom renovations in Sherwood Park" },
];

export function BathroomLocationPage({
  city, heading, title, description, path, content, kitchenPath,
}: BathroomLocationPageProps) {
  usePageMetadata({ title, description, path, image: bathroomImage });
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [introduction, ...paragraphs] = content.trim().split(/\n\s*\n/);

  return (
    <main className="w-full">
      <section className="relative overflow-hidden bg-foreground py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-primary/5 pattern-grid" />
        <div className="container relative z-10 mx-auto grid grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
          <div className="min-w-0 space-y-6">
            <p className="font-display text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Bathroom remodeling · {city}, Alberta
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">{heading}</h1>
            <div className="max-w-2xl text-lg leading-relaxed text-gray-300 [&_strong]:text-white">
              <ReactMarkdown>{introduction}</ReactMarkdown>
            </div>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild className="h-auto min-h-14 max-w-full whitespace-normal px-5 py-3 text-center">
                <Link href="/contact">Request a free estimate</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/20 text-white hover:bg-white/10">
                <a href="tel:7806555709"><Phone className="mr-2 h-5 w-5" />(780) 655-5709</a>
              </Button>
            </div>
          </div>
          <img src={bathroomImage} alt="Completed bathroom renovation by Bakir Contracting" width={960} height={720} fetchPriority="high" className="aspect-[4/3] w-full rounded-sm object-cover shadow-xl" />
        </div>
      </section>
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-6">
          <article className="prose prose-lg mx-auto max-w-4xl prose-headings:font-display prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-a:text-primary prose-strong:text-foreground">
            <ReactMarkdown>{paragraphs.join("\n\n")}</ReactMarkdown>
          </article>
          <nav aria-label="Related renovation services" className="mx-auto mt-10 max-w-4xl space-y-5 border-t border-border pt-6">
            <h2 className="font-display text-2xl font-semibold text-foreground">Explore related renovation services</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-primary underline underline-offset-4">
              {locations.filter((location) => location.path !== path).map((location) => (
                <li key={location.path}><Link href={location.path}>{location.label}</Link></li>
              ))}
              <li><Link href={kitchenPath}>Kitchen renovations in {city}</Link></li>
              <li><Link href="/services/general-contracting">General contracting and home renovations</Link></li>
              <li><Link href="/gallery">View renovation project photos</Link></li>
            </ul>
          </nav>
        </div>
      </section>
      <section className="bg-background py-16 md:py-20" id="quote">
        <div className="container mx-auto max-w-2xl px-6">
          <div className="rounded-sm border-t-4 border-primary bg-white p-6 shadow-lg md:p-8">
            <h2 className="font-display text-3xl font-semibold text-foreground">Request a free estimate</h2>
            <p className="mb-6 mt-3 text-muted-foreground">Tell us about your {city} bathroom project and the changes you have in mind.</p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
