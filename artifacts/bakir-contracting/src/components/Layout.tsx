import { Link } from "wouter";
import { Phone, Mail, MapPin, ChevronDown } from "lucide-react";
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
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors focus:outline-none">
                Services <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuItem asChild>
                  <Link href="/services/general-contracting" className="w-full cursor-pointer">
                    General Contracting
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services/countertops-backsplashes" className="w-full cursor-pointer">
                    Countertops & Backsplashes
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services/bathroom-renovations" className="w-full cursor-pointer">
                    Bathroom Renovations
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services/drywall-taping" className="w-full cursor-pointer">
                    Drywall & Taping
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services/flooring-carpet" className="w-full cursor-pointer">
                    Flooring & Carpet
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services/finishing-carpentry" className="w-full cursor-pointer">
                    Finishing Carpentry
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services/painting-coatings" className="w-full cursor-pointer">
                    Painting & Coatings
                  </Link>
                </DropdownMenuItem>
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
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-lg font-medium tracking-widest uppercase mb-6 text-white border-b border-white/10 pb-2">Our Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/services/general-contracting" className="hover:text-primary transition-colors">General Contracting</Link></li>
              <li><Link href="/services/countertops-backsplashes" className="hover:text-primary transition-colors">Countertops & Backsplashes</Link></li>
              <li><Link href="/services/bathroom-renovations" className="hover:text-primary transition-colors">Bathroom Renovations</Link></li>
              <li><Link href="/services/drywall-taping" className="hover:text-primary transition-colors">Drywall & Taping</Link></li>
              <li><Link href="/services/flooring-carpet" className="hover:text-primary transition-colors">Flooring & Carpet</Link></li>
              <li><Link href="/services/finishing-carpentry" className="hover:text-primary transition-colors">Finishing Carpentry</Link></li>
              <li><Link href="/services/painting-coatings" className="hover:text-primary transition-colors">Painting & Coatings</Link></li>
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
