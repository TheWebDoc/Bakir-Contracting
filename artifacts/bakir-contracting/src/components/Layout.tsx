import { useRef, useState } from "react";
import { Link } from "wouter";
import { Phone, Mail, MapPin, ChevronDown, Menu } from "lucide-react";
import logo from "@assets/brand/bakir-logo.png";
import qualityLogo from "@assets/brand/bakir-quality-logo.png";
import { useScrollY } from "@/hooks/use-scroll-y";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Layout({ children }: { children: React.ReactNode }) {
  const scrollY = useScrollY();
  const isScrolled = scrollY > 20;
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  const mobileMenuItems = [
    ["Home", "/"],
    ["Gallery", "/gallery"],
    ["Blog", "/blog"],
    ["Contact", "/contact"],
    ["General Contracting", "/services/general-contracting"],
    ["Kitchen Renovations", "/services/kitchen-renovations"],
    ["Countertops & Backsplashes", "/services/countertops-backsplashes"],
    ["Bathroom Renovations", "/services/bathroom-renovations"],
    ["Drywall & Taping", "/services/drywall-taping"],
    ["Flooring & Carpet", "/services/flooring-carpet"],
    ["Finishing Carpentry", "/services/finishing-carpentry"],
    ["Painting & Coatings", "/services/painting-coatings"],
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Top Bar */}
      <div className="hidden w-full bg-foreground py-2 text-xs font-medium text-white md:block">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Serving Edmonton & Sherwood Park, AB
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:bakircontractingcorp@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="h-3.5 w-3.5 text-primary" />
              bakircontractingcorp@gmail.com
            </a>
            <a href="tel:7806555709" className="flex items-center gap-2 font-display text-sm tracking-wider text-primary">
              <Phone className="h-3.5 w-3.5" />
              (780) 655-5709
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-4"
            : "bg-white py-6"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img 
              src={logo} 
              alt="Bakir Contracting Logo" 
              className={cn(
                "h-auto transition-all duration-300", 
                isScrolled ? "w-36" : "w-40"
              )} 
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-display tracking-widest text-sm font-medium uppercase text-foreground">
            <DropdownMenu open={servicesOpen} onOpenChange={setServicesOpen} modal={false}>
              <DropdownMenuTrigger
                className="flex items-center gap-1 hover:text-primary transition-colors focus:outline-none font-display tracking-widest text-sm font-medium uppercase"
                onMouseEnter={openServices}
                onMouseLeave={closeServices}
              >
                Services <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                sideOffset={0}
                className="w-64"
                onMouseEnter={openServices}
                onMouseLeave={closeServices}
              >
                {[
                  ["General Contracting", "/services/general-contracting"],
                  ["Kitchen Renovations", "/services/kitchen-renovations"],
                  ["Countertops & Backsplashes", "/services/countertops-backsplashes"],
                  ["Bathroom Renovations", "/services/bathroom-renovations"],
                  ["Drywall & Taping", "/services/drywall-taping"],
                  ["Flooring & Carpet", "/services/flooring-carpet"],
                  ["Finishing Carpentry", "/services/finishing-carpentry"],
                  ["Painting & Coatings", "/services/painting-coatings"],
                ].map(([label, href]) => (
                  <DropdownMenuItem asChild key={href}>
                    <Link
                      href={href}
                      className="w-full cursor-pointer font-display tracking-widest text-sm font-medium uppercase"
                      onClick={() => setServicesOpen(false)}
                    >
                      {label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <a href={`${import.meta.env.BASE_URL}#process`} className="hover:text-primary transition-colors">Process</a>
            <a href={`${import.meta.env.BASE_URL}#story`} className="hover:text-primary transition-colors">Our Story</a>
            <a href={`${import.meta.env.BASE_URL}#reviews`} className="hover:text-primary transition-colors">Reviews</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <img src={qualityLogo} alt="Quality Guarantee" className="h-10 w-auto opacity-90" />
            </div>
            <div className="md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label="Open website menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-foreground/15 text-foreground transition-colors hover:border-primary hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <Menu className="h-6 w-6" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" sideOffset={10} className="w-72">
                  {mobileMenuItems.map(([label, href]) => (
                    <DropdownMenuItem asChild key={href}>
                      <Link
                        href={href}
                        className="w-full cursor-pointer py-3 font-display text-sm font-medium uppercase tracking-widest"
                      >
                        {label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <Button asChild size={isScrolled ? "default" : "lg"} className="hidden sm:flex transition-all">
              <Link href="/contact">Request A Quote</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {/* Floating Call Button */}
      <a
        href="tel:7806555709"
        aria-label="Call Bakir Contracting at (780) 655-5709"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-primary text-white shadow-2xl shadow-primary/40 pl-4 pr-5 py-3.5 hover:scale-105 hover:bg-primary/90 transition-all"
      >
        <Phone className="h-5 w-5" />
        <span className="hidden sm:inline font-display tracking-wider text-sm font-medium">(780) 655-5709</span>
      </a>

      <footer className="bg-foreground text-white py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-4 rounded-sm inline-block">
              <img src={logo} alt="Bakir Contracting Logo" className="w-40" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Edmonton's trusted choice for premium residential renovations, serving Edmonton, Sherwood Park, and St. Albert. Bakir Contracting delivers hardwood flooring, kitchen and bathroom renovations, drywall, finishing carpentry, and painting with close attention to detail on every project.
            </p>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-lg font-medium tracking-widest uppercase mb-6 text-white border-b border-white/10 pb-2">Our Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/services/general-contracting" className="hover:text-primary transition-colors">General Contracting</Link></li>
              <li><Link href="/services/kitchen-renovations" className="hover:text-primary transition-colors">Kitchen Renovations</Link></li>
              <li><Link href="/services/countertops-backsplashes" className="hover:text-primary transition-colors">Countertops & Backsplashes</Link></li>
              <li><Link href="/services/bathroom-renovations" className="hover:text-primary transition-colors">Bathroom Renovations</Link></li>
              <li><Link href="/services/drywall-taping" className="hover:text-primary transition-colors">Drywall & Taping</Link></li>
              <li><Link href="/services/flooring-carpet" className="hover:text-primary transition-colors">Flooring & Carpet</Link></li>
              <li><Link href="/services/finishing-carpentry" className="hover:text-primary transition-colors">Finishing Carpentry</Link></li>
              <li><Link href="/services/painting-coatings" className="hover:text-primary transition-colors">Painting & Coatings</Link></li>
            </ul>
          </div>

          <nav id="service-areas" aria-label="Service Areas">
            <h4 className="font-display text-lg font-medium tracking-widest uppercase mb-6 text-white border-b border-white/10 pb-2">Service Areas</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/services/bathroom-renovations" className="hover:text-primary transition-colors">Bathroom Renovation Edmonton</Link></li>
              <li><Link href="/bathroom-renovation-st-albert" className="hover:text-primary transition-colors">Bathroom Remodelers St. Albert</Link></li>
              <li><Link href="/bathroom-renovations-sherwood-park" className="hover:text-primary transition-colors">Bathroom Renovation Sherwood Park</Link></li>
              <li><Link href="/services/kitchen-renovations" className="hover:text-primary transition-colors">Kitchen Renovations Edmonton</Link></li>
              <li><Link href="/kitchen-renovations-st-albert" className="hover:text-primary transition-colors">Kitchen Renovations St. Albert</Link></li>
              <li><Link href="/kitchen-renovations-sherwood-park" className="hover:text-primary transition-colors">Kitchen Renovations Sherwood Park</Link></li>
            </ul>
            <Link href="/contact" className="mt-6 inline-block font-medium text-primary underline underline-offset-4 hover:text-white transition-colors">Contact Us</Link>
          </nav>

          <div>
            <h4 className="font-display text-lg font-medium tracking-widest uppercase mb-6 text-white border-b border-white/10 pb-2">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href="tel:7806555709" className="hover:text-primary transition-colors text-lg font-display tracking-wider text-white">
                  (780) 655-5709
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:bakircontractingcorp@gmail.com" className="hover:text-primary transition-colors">
                  bakircontractingcorp@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Edmonton, Alberta<br />Sherwood Park, Alberta</span>
              </li>
            </ul>
            <Link href="/contact" className="mt-6 inline-block font-medium text-primary underline underline-offset-4 hover:text-white transition-colors">Request a Free Quote</Link>
            <div className="mt-8">
              <img src={qualityLogo} alt="Quality Assurance" className="w-24 opacity-80" />
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Bakir Contracting. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
