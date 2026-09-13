"use client";

import * as React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [submitting, setSubmitting] = React.useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // Mock submit — real submission wires up once the backend (Phase 4) is in place.
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Message sent. We'll get back to you soon.");
      e.currentTarget.reset();
    }, 700);
  }

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">
            Questions about an order, sizing, or anything else? Send us a
            message and we&apos;ll respond as soon as we can.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-5">
            <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-3">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Your name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" name="subject" placeholder="Order #, sizing, etc." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="How can we help?"
                  rows={6}
                  required
                />
              </div>
              <Button type="submit" size="lg" disabled={submitting}>
                {submitting ? "Sending…" : "Send Message"}
              </Button>
            </form>

            <div className="space-y-6 lg:col-span-2">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-5 text-primary" />
                <div>
                  <p className="font-medium">Email</p>
                  <a
                    href="mailto:support@wardrobe.com"
                    className="text-sm text-muted-foreground hover:text-primary hover:underline"
                  >
                    support@wardrobe.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 text-primary" />
                <div>
                  <p className="font-medium">Phone</p>
                  <a
                    href="tel:+923052202161"
                    className="text-sm text-muted-foreground hover:text-primary hover:underline"
                  >
                    +92 305 2202161
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 text-primary" />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">
                    Karachi, Pakistan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
