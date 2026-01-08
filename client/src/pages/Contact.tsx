import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertLeadSchema, serviceTypes, type InsertLead } from "@shared/schema";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  Send,
  Shield,
  Zap,
  DollarSign,
} from "lucide-react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      address: "",
      serviceType: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertLead) => {
      const response = await apiRequest("POST", "/api/leads", data);
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertLead) => {
    mutation.mutate(data);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-16 px-6">
        <Card className="max-w-lg w-full p-8 md:p-12 text-center" data-testid="card-success">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-4" data-testid="text-success-heading">
            Thank You!
          </h1>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            We've received your request and a member of our team will contact you within 2 business hours. 
            For immediate assistance, please call us directly.
          </p>
          <a href="tel:+15551234567">
            <Button size="lg" className="w-full" data-testid="button-success-call">
              <Phone className="w-5 h-5 mr-2" />
              Call (555) 123-4567
            </Button>
          </a>
          <Button
            variant="ghost"
            className="mt-4"
            onClick={() => setIsSubmitted(false)}
            data-testid="button-submit-another"
          >
            Submit Another Request
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-contact-hero-heading">
            Get Your Free Quote
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Fill out the form below and we'll get back to you within 2 hours. 
            No obligation, no hidden fees.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <Card className="p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">Request a Quote</h2>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="John Smith"
                                {...field}
                                data-testid="input-full-name"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder="(555) 123-4567"
                                {...field}
                                data-testid="input-phone"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="john@example.com"
                                {...field}
                                data-testid="input-email"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="serviceType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Type of Service</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-service-type">
                                  <SelectValue placeholder="Select a service" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {serviceTypes.map((type) => (
                                  <SelectItem key={type} value={type} data-testid={`option-service-${type.toLowerCase().replace(/\s/g, "-")}`}>
                                    {type}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service Address</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="123 Main St, City, State ZIP"
                              {...field}
                              data-testid="input-address"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message (Optional)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us more about your plumbing issue or project..."
                              className="min-h-[120px] resize-none"
                              {...field}
                              data-testid="textarea-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full py-6 text-base"
                      disabled={mutation.isPending}
                      data-testid="button-submit-quote"
                    >
                      {mutation.isPending ? (
                        <>
                          <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Submit Quote Request
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-4">Contact Information</h3>
                <ul className="space-y-4">
                  <li>
                    <a
                      href="tel:+15551234567"
                      className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors"
                      data-testid="link-contact-phone"
                    >
                      <Phone className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">(555) 123-4567</p>
                        <p className="text-sm">24/7 Emergency Line</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:info@clearflowplumbing.com"
                      className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors"
                      data-testid="link-contact-email"
                    >
                      <Mail className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">info@clearflowplumbing.com</p>
                        <p className="text-sm">Email us anytime</p>
                      </div>
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Service Area</p>
                      <p className="text-sm">Greater Metro Area & Surrounding Communities</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <Clock className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Business Hours</p>
                      <p className="text-sm">Mon-Fri: 7am - 7pm</p>
                      <p className="text-sm">Sat: 8am - 5pm</p>
                      <p className="text-sm text-primary font-medium">24/7 Emergency Service</p>
                    </div>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-primary/5 border-primary/20">
                <h3 className="font-semibold text-lg mb-4">Why Choose Us</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm">Licensed & Insured</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm">Same-Day Service Available</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm">Upfront, Transparent Pricing</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm">Satisfaction Guaranteed</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
