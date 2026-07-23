import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@assets/brand/bakir-logo.png";
import qualityLogo from "@assets/brand/bakir-quality-logo.png";
import { useScrollY } from "@/hooks/use-scroll-y";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const scrollY = useScrollY();
  const isScrolled = scrollY > 20;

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
            <a href="mailto:info@bakircontracting.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="h-3.5 w-3.5 text-primary" />
              info@bakircontracting.com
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
                isScrolled ? "w-40" : "w-48"
              )} 
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-display tracking-widest text-sm font-medium uppercase text-foreground">
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#reviews" className="hover:text-primary transition-colors">Reviews</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <img src={qualityLogo} alt="Quality Guarantee" className="h-10 w-auto opacity-90" />
            </div>
            <Button asChild size={isScrolled ? "default" : "lg"} className="hidden sm:flex transition-all">
              <a href="#quote">Request A Quote</a>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-foreground text-white py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-4 rounded-sm inline-block">
              <img src={logo} alt="Bakir Contracting Logo" className="w-40" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Edmonton's trusted choice for premium residential renovations. We deliver flawless craftsmanship with an uncompromising attention to detail.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-lg font-medium tracking-widest uppercase mb-6 text-white border-b border-white/10 pb-2">Our Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Basement Finishing</li>
              <li>Flooring Installation</li>
              <li>Custom Tile & Showers</li>
              <li>Drywall & Taping</li>
              <li>Finishing Carpentry</li>
              <li>Interior & Exterior Painting</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-medium tracking-widest uppercase mb-6 text-white border-b border-white/10 pb-2">Service Areas</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Edmonton</li>
              <li>Sherwood Park</li>
              <li>St. Albert</li>
              <li>Surrounding Areas</li>
            </ul>
          </div>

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
                <a href="mailto:info@bakircontracting.com" className="hover:text-primary transition-colors">
                  info@bakircontracting.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Edmonton, Alberta<br />Sherwood Park, Alberta</span>
              </li>
            </ul>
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
