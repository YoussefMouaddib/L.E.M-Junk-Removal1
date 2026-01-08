import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Zap,
  Award,
  DollarSign,
  Droplet,
  Flame,
  Wrench,
  Clock,
  Star,
  Phone,
  ArrowRight,
  CheckCircle,
  Shield,
} from "lucide-react";

const valueProps = [
  {
    icon: Zap,
    title: "Fast Response",
    description: "Same-day service available. We arrive within 60 minutes for emergencies.",
  },
  {
    icon: Award,
    title: "Licensed Plumbers",
    description: "Fully licensed, insured, and background-checked professionals.",
  },
  {
    icon: DollarSign,
    title: "Fair Pricing",
    description: "Transparent quotes with no hidden fees. Pay only for what you need.",
  },
];

const services = [
  {
    icon: Droplet,
    title: "Leak Repair",
    description: "Fast detection and repair of all types of leaks to prevent water damage.",
  },
  {
    icon: Wrench,
    title: "Drain Cleaning",
    description: "Professional drain clearing for sinks, tubs, and main sewer lines.",
  },
  {
    icon: Flame,
    title: "Water Heaters",
    description: "Installation, repair, and maintenance for all water heater types.",
  },
  {
    icon: Clock,
    title: "Emergency Services",
    description: "24/7 emergency plumbing when you need us most. No extra fees.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "Downtown",
    rating: 5,
    text: "ClearFlow fixed our emergency pipe burst within an hour of calling. Professional, clean, and fairly priced. Highly recommend!",
  },
  {
    name: "Michael R.",
    location: "Westside",
    rating: 5,
    text: "Best plumbing service I've ever used. They were upfront about costs and completed the work faster than expected. Will definitely use again.",
  },
  {
    name: "Jennifer L.",
    location: "Suburbs",
    rating: 5,
    text: "Finally found a plumber I can trust! They installed our new water heater and the team was courteous and thorough. Great experience.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyNTY1ZWIiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Licensed & Insured</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4" data-testid="text-hero-headline">
              Expert Plumbing Services
              <span className="text-primary block mt-2">Done Right</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl" data-testid="text-hero-subheadline">
              Fast. Reliable. Done Right. Professional plumbing solutions for your home or business. 
              Available 24/7 for emergencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="text-base md:text-lg px-8 py-6" data-testid="button-hero-get-quote">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="tel:+15551234567">
                <Button size="lg" variant="outline" className="text-base md:text-lg px-8 py-6" data-testid="button-hero-call">
                  <Phone className="w-5 h-5 mr-2" />
                  (555) 123-4567
                </Button>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-6 mt-8">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Same-day service</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">No hidden fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Satisfaction guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {valueProps.map((prop, index) => (
              <Card
                key={index}
                className="p-6 md:p-8 text-center hover:-translate-y-1 transition-transform duration-300"
                data-testid={`card-value-prop-${index}`}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <prop.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{prop.title}</h3>
                <p className="text-muted-foreground">{prop.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-services-heading">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From simple repairs to complex installations, we handle all your plumbing needs with expertise and care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="p-6 hover:-translate-y-1 transition-transform duration-300"
                data-testid={`card-service-${index}`}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                <Link href="/services">
                  <span className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1">
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services">
              <Button variant="outline" size="lg" data-testid="button-view-all-services">
                View All Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-testimonials-heading">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what homeowners in our community have to say.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="p-6"
                data-testid={`card-testimonial-${index}`}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2" data-testid="text-emergency-heading">
                Plumbing Emergency?
              </h2>
              <p className="text-primary-foreground/80">
                We're available 24/7. Call now for immediate assistance.
              </p>
            </div>
            <a href="tel:+15551234567">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-6"
                data-testid="button-emergency-call"
              >
                <Phone className="w-5 h-5 mr-2" />
                (555) 123-4567
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-heading">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Get a free, no-obligation quote for your plumbing project. Our team is ready to help.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8 py-6" data-testid="button-final-cta">
                Get Your Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
