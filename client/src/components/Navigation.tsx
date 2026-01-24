import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Trash2 } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/config";

import logoPng from "@assets/logo1_1769221397285.PNG";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Book Pickup" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-[#121212] border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
            <img src={logoPng} alt="L.E.M Junk Removal" className="h-14 md:h-16 w-auto object-contain" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  location === link.href
                    ? "text-green-500"
                    : "text-gray-300 hover:text-white"
                }`}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneNumeric}`}
              className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
              data-testid="link-phone"
            >
              <Phone className="w-4 h-4" />
              {BUSINESS_INFO.phone}
            </a>
            <Link href="/contact">
              <Button className="bg-green-600 hover:bg-green-700 text-white" data-testid="button-schedule-nav">Book Pickup</Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2 -mr-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-base font-medium transition-colors ${
                    location === link.href
                      ? "text-green-500"
                      : "text-gray-300"
                  }`}
                  onClick={() => setIsOpen(false)}
                  data-testid={`link-mobile-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`tel:${BUSINESS_INFO.phoneNumeric}`}
                className="flex items-center gap-2 text-base font-medium text-gray-300"
                data-testid="link-mobile-phone"
              >
                <Phone className="w-4 h-4" />
                {BUSINESS_INFO.phone}
              </a>
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white" data-testid="button-mobile-get-quote">
                  Book Pickup
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
