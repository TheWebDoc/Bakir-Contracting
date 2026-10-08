import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { CheckCircle2, Phone } from "lucide-react";
import { Link } from "wouter";
import bathroomImg from "@/assets/gallery/gallery-p-img35.webp";
import { setPageMetadata } from "@/lib/seo";

export function BathroomRenovations() {
  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata({
      title: "Bathroom Renovations in Edmonton & Sherwood Park | Bakir Contracting",
      description:
        "Create a more functional bathroom with Bakir Contracting’s renovation, tile, shower, fixture, and finishing services in Edmonton and Sherwood Park.",
      path: "/services/bathroom-renovations",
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
              BATHROOM <span className="text-primary">RENOVATIONS</span> IN EDMONTON
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Hire the Best Contractor for Your Dream Space
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <a href={`${import.meta.env.BASE_URL}contact`}>Request Free Quote</a>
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
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Bathroom renovations are among the most effective ways to enhance your home's value and functionality. Whether you're looking for modern updates, eco-friendly upgrades, or luxury features, hiring the right bathroom renovation contractor in Edmonton is essential. This comprehensive guide covers everything you need to know about bathroom remodeling, costs, trends, and why professional services are key to achieving exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src={bathroomImg} 
                alt="Bathroom Renovation" 
                className="w-full rounded-sm shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground">
                Why Choose Professional Services
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                In Edmonton, where homes face unique challenges like harsh winters, bathroom renovations require expertise in design and materials tailored to local conditions. By working with experienced contractors, you gain access to superior craftsmanship, efficient project management, and custom solutions that meet your needs and budget.
              </p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none space-y-12">
            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                1. Planning and Budgeting
              </h3>
              
              <h4 className="text-xl font-semibold text-foreground mb-3 mt-6">
                How to Plan a Bathroom Renovation: A Step-by-Step Guide:
              </h4>
              <p className="text-muted-foreground">
                Start your project with clear goals. Are you seeking a spa-like retreat, a functional family bathroom, or modern aesthetics? Collaborate with a local bathroom renovation contractor in Edmonton to evaluate your space, discuss ideas, and create a detailed plan.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3 mt-6">
                Bathroom Renovation Costs in Edmonton:
              </h4>
              <p className="text-muted-foreground">
                The average cost of bathroom renovations in Edmonton ranges from $10,000 to $30,000, depending on size, materials, and scope. Basic updates like new fixtures and flooring are more affordable, while luxury upgrades like heated floors or custom cabinetry cost more. Be sure to allocate 10–15% of your budget for unexpected expenses.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3 mt-6">
                Affordable Bathroom Renovations in Edmonton:
              </h4>
              <p className="text-muted-foreground">
                On a budget? Opt for cost-effective materials like ceramic tiles and pre-fabricated vanities. Water-efficient fixtures not only save money but also qualify for potential rebates in Edmonton. Work with a contractor who specializes in affordable bathroom renovation services to get the most value for your investment.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                2. Edmonton Bathroom Design Trends
              </h3>
              
              <h4 className="text-xl font-semibold text-foreground mb-3">
                Top Bathroom Design Trends for 2025
              </h4>
              <p className="text-muted-foreground mb-4">
                Edmonton homeowners are embracing trends like:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Heated floors for warmth during cold winters.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Matte black fixtures for a bold, modern look.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Eco-friendly features, including water-saving fixtures and LED lighting.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Natural materials like stone and wood for a timeless aesthetic.</span>
                </li>
              </ul>

              <h4 className="text-xl font-semibold text-foreground mb-3 mt-6">
                Modern vs. Traditional Bathroom Designs:
              </h4>
              <p className="text-muted-foreground">
                Modern bathrooms focus on minimalism and functionality, featuring clean lines, frameless glass showers, and floating vanities. Traditional designs incorporate classic tiles, vintage fixtures, and warm color palettes. Choose a style that aligns with your personal taste and Edmonton's architectural vibe.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3 mt-6">
                How to Choose the Perfect Bathroom Layout:
              </h4>
              <p className="text-muted-foreground">
                Edmonton homes often require efficient layouts due to space constraints. A professional contractor can help you design a layout that maximizes space while considering plumbing, storage, and traffic flow.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                3. Materials and Fixtures
              </h3>
              
              <h4 className="text-xl font-semibold text-foreground mb-3">
                The Best Materials for Bathroom Floors and Walls in Edmonton
              </h4>
              <p className="text-muted-foreground mb-4">
                Durable and moisture-resistant materials are essential. Consider:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground"><strong>Porcelain or Ceramic Tiles:</strong> Affordable and versatile.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground"><strong>Natural Stone:</strong> Adds luxury but requires sealing.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground"><strong>Waterproof Vinyl Flooring:</strong> A budget-friendly option.</span>
                </li>
              </ul>

              <h4 className="text-xl font-semibold text-foreground mb-3 mt-6">
                How to Select the Perfect Bathroom Vanity:
              </h4>
              <p className="text-muted-foreground">
                Vanity selection depends on your needs. For Edmonton's smaller bathrooms, wall-mounted vanities provide storage without taking up floor space. For larger spaces, double-sink vanities add functionality and style.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3 mt-6">
                Water-Efficient Bathroom Fixtures:
              </h4>
              <p className="text-muted-foreground">
                Reduce water usage with fixtures like low-flow toilets and aerated faucets. Edmonton residents can take advantage of water-saving initiatives and rebates offered by local utilities.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                4. Small Bathroom Renovations in Edmonton
              </h3>
              
              <h4 className="text-xl font-semibold text-foreground mb-3">
                Small Bathroom Ideas
              </h4>
              <p className="text-muted-foreground mb-4">
                Transform compact spaces with:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Sliding doors to save space.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Large mirrors to create the illusion of depth.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Vertical storage solutions like recessed shelves or tall cabinets.</span>
                </li>
              </ul>

              <h4 className="text-xl font-semibold text-foreground mb-3 mt-6">
                Maximizing Storage in a Small Bathroom:
              </h4>
              <p className="text-muted-foreground">
                Incorporate multi-functional furniture and clever storage solutions. Floating shelves, corner cabinets, and under-sink organizers keep your small bathroom clutter-free.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3 mt-6">
                Small Bathroom Makeovers: Before-and-After Inspiration:
              </h4>
              <p className="text-muted-foreground">
                Work with an Edmonton contractor to revamp your small bathroom. Simple upgrades like fresh paint, updated fixtures, and efficient layouts can make a significant impact.
              </p>
            </div>

            <div className="bg-background p-8 rounded-sm">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-6">
                5. DIY vs. Professional Bathroom Renovation Services
              </h3>
              
              <h4 className="text-xl font-semibold text-foreground mb-3">
                DIY Bathroom Renovations in Edmonton
              </h4>
              <p className="text-muted-foreground mb-6">
                While DIY projects can save money, they're best suited for small tasks like painting or installing towel racks. However, Edmonton homeowners often face challenges like plumbing and electrical work, which require professional expertise.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3">
                When to Hire a Professional Bathroom Renovation Contractor in Edmonton
              </h4>
              <p className="text-muted-foreground mb-4">
                Hire a contractor for:
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Plumbing or electrical work.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Custom cabinetry or tile installation.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">–</span>
                  <span className="text-muted-foreground">Ensuring compliance with Edmonton building codes.</span>
                </li>
              </ul>

              <h4 className="text-xl font-semibold text-foreground mb-3">
                Choosing the Right Bathroom Renovation Contractor in Edmonton:
              </h4>
              <p className="text-muted-foreground">
                Look for contractors with a solid reputation, local experience, and positive reviews. Ask for portfolios of past projects and ensure they provide a detailed contract outlining costs and timelines.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Why Choose Us for Bathroom Renovation Services in Edmonton
              </h3>
              <p className="text-muted-foreground mb-6">
                Looking for expert bathroom renovation services in Edmonton? At Bakir Contracting, we specialize in custom solutions tailored to your home and budget.
              </p>
              <p className="text-muted-foreground">
                With our commitment to quality and customer satisfaction, we're Edmonton's trusted choice for bathroom remodeling. Whether you're upgrading a small bathroom or creating a luxury retreat, we have the expertise to bring your vision to life.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-12">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-4xl rounded-sm border border-border bg-white p-6 md:p-8">
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground">
                Local bathroom renovation services
              </h2>
              <p className="mt-2 text-muted-foreground">
                See local service details, planning notes, and answers to common questions.
              </p>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Button asChild className="h-auto min-h-12 whitespace-normal py-3 text-center">
                <Link href="/bathroom-renovations-sherwood-park">Sherwood Park bathroom renovations</Link>
              </Button>
              <Button asChild className="h-auto min-h-12 whitespace-normal py-3 text-center">
                <Link href="/bathroom-renovation-st-albert">St. Albert bathroom renovation</Link>
              </Button>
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
                  Request a Quote
                </h2>
                <p className="text-muted-foreground">
                  Get started today with a free estimate for your bathroom renovation project.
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
