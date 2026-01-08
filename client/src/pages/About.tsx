import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Shield,
  Award,
  Users,
  Clock,
  Heart,
  Target,
  CheckCircle,
  ArrowRight,
  Phone,
  Wrench,
  ThumbsUp,
} from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We believe in honest, transparent service. No hidden fees, no unnecessary upsells - just straightforward solutions.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Every job is done to the highest standards. We take pride in quality workmanship that lasts.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Your satisfaction is our priority. We treat your home with respect and ensure you're happy with our work.",
  },
  {
    icon: Target,
    title: "Reliability",
    description: "When we say we'll be there, we mean it. Punctual, professional, and prepared for any job.",
  },
];

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "10,000+", label: "Jobs Completed" },
  { value: "98%", label: "Customer Satisfaction" },
  { value: "24/7", label: "Emergency Service" },
];

const credentials = [
  "Fully Licensed Master Plumbers",
  "Comprehensive Liability Insurance",
  "Workers' Compensation Coverage",
  "Background-Checked Technicians",
  "Ongoing Professional Training",
  "EPA Certified Professionals",
];

export default function About() {
  return (
    <div>
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-about-hero-heading">
                Your Trusted Local
                <span className="text-primary block mt-2">Plumbing Experts</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                For over 15 years, ClearFlow Plumbing Co. has been the go-to plumbing service for homeowners and businesses in our community. What started as a small, family-owned operation has grown into a trusted team of skilled professionals dedicated to solving your plumbing problems.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We built our reputation on three simple principles: show up on time, do the job right, and charge a fair price. It's an approach that has earned us thousands of loyal customers and a 98% satisfaction rate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="text-base px-8" data-testid="button-about-get-quote">
                    Get a Free Quote
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <a href="tel:+15551234567">
                  <Button size="lg" variant="outline" className="text-base px-8" data-testid="button-about-call">
                    <Phone className="w-5 h-5 mr-2" />
                    (555) 123-4567
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-card rounded-2xl p-8 shadow-lg">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center" data-testid={`stat-${index}`}>
                      <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/10 rounded-full -z-10" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-values-heading">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do, from how we treat our customers to how we approach every job.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="p-6 text-center hover:-translate-y-1 transition-transform duration-300"
                data-testid={`card-value-${index}`}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-why-heading">
                Why Choose ClearFlow?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We understand that inviting someone into your home or business requires trust. That's why we go above and beyond to earn yours with every interaction.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Punctual & Professional</h3>
                    <p className="text-sm text-muted-foreground">
                      We respect your time with scheduled appointment windows and call-ahead service.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Wrench className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Skilled Technicians</h3>
                    <p className="text-sm text-muted-foreground">
                      Our team undergoes continuous training to stay current with the latest techniques.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <ThumbsUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Satisfaction Guaranteed</h3>
                    <p className="text-sm text-muted-foreground">
                      We stand behind our work. If you're not happy, we'll make it right.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <Card className="p-6 md:p-8">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Our Credentials
                </h3>
                <ul className="space-y-3">
                  {credentials.map((credential, index) => (
                    <li key={index} className="flex items-center gap-3" data-testid={`credential-${index}`}>
                      <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                      <span>{credential}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="bg-primary rounded-2xl p-8 md:p-12 text-primary-foreground text-center">
            <Users className="w-12 h-12 mx-auto mb-4 opacity-80" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join Our Family of Happy Customers
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Experience the ClearFlow difference. Contact us today and see why thousands of homeowners trust us with their plumbing needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="text-lg px-8" data-testid="button-about-cta">
                  Get Your Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="tel:+15551234567">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  data-testid="button-about-cta-call"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Us Now
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
