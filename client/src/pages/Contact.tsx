import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertLeadSchema, junkTypes, type InsertLead } from "@shared/schema";
import { Phone, Mail, MapPin, Clock, CheckCircle, Send, Shield, Zap, DollarSign } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/config";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();
  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: { fullName: "", phone: "", email: "", address: "", junkType: "", bestTime: "", message: "" },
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
      toast({ title: "Error", description: error.message || "Something went wrong. Please try again.", variant: "destructive" });
    },
  });

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-16 px-6">
        <Card className="max-w-lg w-full p-8 md:p-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-10 h-10 text-green-600" /></div>
          <h1 className="text-2xl md:text-3xl font-bold mb-4">Request Received!</h1>
          <p className="text-muted-foreground mb-6">
            We've received your pickup request. L.E.M will call or text you shortly at {form.getValues("phone") || "your number"} to confirm your appointment and provide an estimate.
          </p>
          <a href={`tel:${BUSINESS_INFO.phoneNumeric}`}><Button size="lg" className="w-full bg-green-600 hover:bg-green-700"><Phone className="w-5 h-5 mr-2" /> Call or Text Now</Button></a>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <section className="py-16 md:py-20 bg-gradient-to-br from-green-50 via-background to-green-100/30 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Schedule a Pickup</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">Tell us what you need removed. We'll call or text to confirm your time slot and provide a free estimate.</p>
      </section>
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Card className="p-6 md:p-8 border-green-500/10">
              <h2 className="text-2xl font-bold mb-6">Schedule Online</h2>
              <Form {...form}><form onSubmit={form.handleSubmit((d) => mutation.mutate(d))} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Smith" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" placeholder="(832) 935-1405" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="john@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="junkType" render={({ field }) => (
                    <FormItem><FormLabel>Type of Junk</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger></FormControl><SelectContent>{junkTypes.map((t) => (<SelectItem key={t} value={t}>{t}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem><FormLabel>Pickup Address</FormLabel><FormControl><Input placeholder="123 Main St, City, State ZIP" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="bestTime" render={({ field }) => (
                  <FormItem><FormLabel>Best Time to Contact</FormLabel><FormControl><Input placeholder="e.g. Tomorrow morning, After 5pm" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem><FormLabel>Item Description (Optional)</FormLabel><FormControl><Textarea placeholder="List items like: couch, old fridge, yard waste..." className="min-h-[100px]" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit" size="lg" className="w-full py-6 bg-green-600 hover:bg-green-700" disabled={mutation.isPending}>{mutation.isPending ? "Scheduling..." : "Request Pickup Time"}</Button>
              </form></Form>
            </Card>
          </div>
          <div className="space-y-6">
            <Card className="p-6 border-green-500/10"><h3 className="font-semibold text-lg mb-4">Contact L.E.M</h3><ul className="space-y-4"><li><a href={`tel:${BUSINESS_INFO.phoneNumeric}`} className="flex items-start gap-3 hover:text-green-600 transition-colors"><Phone className="w-5 h-5 mt-0.5 shrink-0 text-green-600" /><div><p className="font-medium">{BUSINESS_INFO.phone}</p><p className="text-xs text-muted-foreground">Call or Text Anytime</p></div></a></li><li><a href={`mailto:${BUSINESS_INFO.email}`} className="flex items-start gap-3 hover:text-green-600 transition-colors"><Mail className="w-5 h-5 mt-0.5 shrink-0 text-green-600" /><div className="overflow-hidden"><p className="font-medium break-all">{BUSINESS_INFO.email}</p></div></a></li></ul></Card>
          </div>
        </div>
      </section>
    </div>
  );
}
