import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Droplet,
  Flame,
  Wrench,
  Clock,
  Home,
  Building,
  PipetteIcon,
  Waves,
  ArrowRight,
  Phone,
  CheckCircle,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const services = [
  {
    icon: Droplet,
    title: "Leak Repair",
    description: "Fast detection and repair of all types of leaks including faucets, pipes, toilets, and water lines. We use advanced leak detection technology to find hidden leaks and prevent water damage to your property.",
    features: ["Faucet & fixture leaks", "Pipe leaks", "Slab leak detection", "Toilet repairs"],
  },
  {
    icon: Wrench,
    title: "Drain Cleaning",
    description: "Professional drain clearing services for kitchen sinks, bathroom drains, floor drains, and main sewer lines. We use high-powered hydro-jetting and mechanical snaking to clear even the toughest blockages.",
    features: ["Kitchen drain cleaning", "Bathroom drain clearing", "Main line cleaning", "Hydro-jetting services"],
  },
  {
    icon: Flame,
    title: "Water Heater Services",
    description: "Complete water heater solutions including installation, repair, and maintenance for both tank and tankless systems. We work with all major brands and can help you choose the right system for your home.",
    features: ["Tank water heaters", "Tankless systems", "Repairs & maintenance", "Energy-efficient upgrades"],
  },
  {
    icon: Clock,
    title: "Emergency Plumbing",
    description: "24/7 emergency plumbing services for urgent situations. Whether it's a burst pipe, major leak, or sewage backup, our team is ready to respond quickly and minimize damage to your property.",
    features: ["24/7 availability", "60-minute response", "Burst pipe repair", "Sewage backup solutions"],
  },
  {
    icon: PipetteIcon,
    title: "Pipe Installation & Repair",
    description: "Expert pipe installation, repair, and replacement services. We work with all types of piping materials including copper, PEX, and PVC to ensure reliable plumbing throughout your property.",
    features: ["New pipe installation", "Pipe repair & patching", "Repiping services", "Pipe insulation"],
  },
  {
    icon: Home,
    title: "Bathroom Remodeling",
    description: "Professional plumbing services for bathroom renovations. From simple fixture upgrades to complete bathroom overhauls, we ensure proper installation of all plumbing components.",
    features: ["Fixture installation", "Shower & tub plumbing", "Vanity installation", "Toilet replacement"],
  },
  {
    icon: Waves,
    title: "Sewer Line Services",
    description: "Comprehensive sewer line inspection, cleaning, and repair services. We use camera inspection technology to diagnose issues and provide targeted solutions for sewer problems.",
    features: ["Camera inspection", "Sewer cleaning", "Line repair", "Root removal"],
  },
  {
    icon: Building,
    title: "Commercial Plumbing",
    description: "Full-service commercial plumbing for businesses of all sizes. We understand that plumbing issues can impact your operations, so we work efficiently to minimize downtime.",
    features: ["Office buildings", "Retail spaces", "Restaurants", "Industrial facilities"],
  },
];

const faqs = [
  {
    question: "How quickly can you respond to an emergency?",
    answer: "For emergency plumbing calls, we aim to arrive within 60 minutes. Our 24/7 emergency team is always ready to respond to urgent situations like burst pipes, major leaks, and sewage backups.",
  },
  {
    question: "Do you provide free estimates?",
    answer: "Yes! We provide free, no-obligation estimates for all plumbing projects. We believe in transparent pricing and will explain all costs upfront before any work begins.",
  },
  {
    question: "Are your plumbers licensed and insured?",
    answer: "Absolutely. All our plumbers are fully licensed, insured, and background-checked. We take pride in our professional team and their expertise in handling all types of plumbing work.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, debit cards, checks, and cash. For larger projects, we also offer financing options to help make your plumbing investment more manageable.",
  },
  {
    question: "Do you offer any warranties on your work?",
    answer: "Yes, we stand behind our work with a satisfaction guarantee. Parts and labor are typically covered for one year, and many manufacturer warranties extend even longer.",
  },
  {
    question: "How can I prevent plumbing problems?",
    answer: "Regular maintenance is key! We recommend annual inspections, avoiding putting grease down drains, being careful about what you flush, and addressing small issues before they become big problems.",
  },
];

export default function Services() {
  return (
    <div>
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-services-hero-heading">
            Our Plumbing Services
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            From routine maintenance to emergency repairs, we offer comprehensive plumbing solutions for residential and commercial properties.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="text-base px-8" data-testid="button-services-get-quote">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <a href="tel:+15551234567">
              <Button size="lg" variant="outline" className="text-base px-8" data-testid="button-services-call">
                <Phone className="w-5 h-5 mr-2" />
                (555) 123-4567
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300"
                data-testid={`card-service-detail-${index}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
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
              <h2 className="text-2xl md:text-3xl font-bold mb-2" data-testid="text-services-emergency-heading">
                Need Emergency Service?
              </h2>
              <p className="text-primary-foreground/80">
                Our emergency team is available 24/7 for urgent plumbing issues.
              </p>
            </div>
            <a href="tel:+15551234567">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-6"
                data-testid="button-services-emergency-call"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: (555) 123-4567
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-3xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-faq-heading">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our plumbing services.
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-background rounded-lg border px-6"
                data-testid={`accordion-faq-${index}`}
              >
                <AccordionTrigger className="text-left hover:no-underline py-4">
                  <span className="font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Schedule a Service?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Contact us today for a free estimate. Our friendly team is ready to help with all your plumbing needs.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8 py-6" data-testid="button-services-cta">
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
