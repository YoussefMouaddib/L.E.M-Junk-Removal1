import { Link } from "wouter";
import { Shield, Award, Zap, Phone, Mail, MapPin, Clock } from "lucide-react";
import logoPng from "@assets/logo1_1769221397285.PNG";
import { BUSINESS_INFO } from "@/lib/config";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Book Pickup" },
];

const services = [
  { href: "/services", label: "Furniture & Appliances" },
  { href: "/services", label: "Garage Cleanouts" },
  { href: "/services", label: "Construction Debris" },
  { href: "/services", label: "Yard Waste" },
  { href: "/services", label: "Estate/Eviction" },
  { href: "/services", label: "Same-day Removal" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <img src={logoPng} alt="L.E.M Junk Removal" className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Professional junk removal for residential and commercial properties. 
              Locally owned and operated in the Austin area.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Shield className="w-4 h-4 text-green-600" />
                <span>Insured</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Award className="w-4 h-4 text-green-600" />
                <span>Professional</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Zap className="w-4 h-4 text-green-600" />
                <span>Same-Day</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-base mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-base mb-4">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <Link href={service.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-base mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${BUSINESS_INFO.phoneNumeric}`} className="flex items-start gap-3 text-sm text-muted-foreground hover:text-foreground">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-green-600" />
                  <span>{BUSINESS_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="flex items-start gap-3 text-sm text-muted-foreground hover:text-foreground">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-green-600" />
                  <span className="break-all">{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-green-600" />
                <span>{BUSINESS_INFO.location}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-green-600" />
                <div>
                  <p className="font-medium">Availability</p>
                  <p>Weekdays: 6pm - 10pm</p>
                  <p>Weekends: 7am - 8pm</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
