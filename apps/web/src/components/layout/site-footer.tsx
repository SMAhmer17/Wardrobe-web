"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Mail, Phone, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/nav";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M15 4h-2a4 4 0 0 0-4 4v3H7v4h2v6h4v-6h2.5l.5-4h-3V8a1 1 0 0 1 1-1h2z" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" {...props}>
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8Z" />
      <path d="M10 15V9l5.2 3-5.2 3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TiktokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.6 3h-3.2v12.3a2.8 2.8 0 1 1-2-2.7v-3.2a6 6 0 1 0 5.2 5.9V9.6a7.6 7.6 0 0 0 4.3 1.3V7.7A4.4 4.4 0 0 1 16.6 3Z" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Instagram", icon: InstagramIcon },
  { label: "Facebook", icon: FacebookIcon },
  { label: "YouTube", icon: YoutubeIcon },
  { label: "TikTok", icon: TiktokIcon },
];

const HELP_LINKS = [
  // Track Order — disabled for now, no backend to check order status against
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
  { label: "Contact Us", href: "/contact" },
];

const COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast.success("You're subscribed. Thanks for joining!");
    e.currentTarget.reset();
  }

  return (
    <footer className="mt-auto bg-[oklch(0.16_0.01_30)] text-white/70">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:grid-cols-5 lg:px-8">
        <div className="col-span-2 md:col-span-1">
          <span className="font-heading text-xl font-semibold tracking-tight text-white">
            Wardrobe
          </span>
          <p className="mt-3 max-w-xs text-sm">
            Modern clothing, delivered. Thoughtfully made pieces for
            everyday wear.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="size-4 shrink-0" />
              <a href="tel:+923052202161" className="hover:text-white hover:underline">
                +92 305 2202161
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" />
              <a href="mailto:support@wardrobe.com" className="hover:text-white hover:underline">
                support@wardrobe.com
              </a>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Shop</h3>
          <ul className="mt-3 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Help</h3>
          <ul className="mt-3 space-y-2">
            {HELP_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Company</h3>
          <ul className="mt-3 space-y-2">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <h3 className="text-sm font-semibold text-white">Stay Connected</h3>
          <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
            <Input
              type="email"
              name="email"
              placeholder="Your email address"
              required
              className="border-white/15 bg-white/5 text-white placeholder:text-white/40"
            />
            <Button type="submit" size="icon" aria-label="Subscribe">
              <Send className="size-4" />
            </Button>
          </form>
          <div className="mt-5 flex items-center gap-3">
            {SOCIALS.map((social) => (
              <Link
                key={social.label}
                href="#"
                aria-label={social.label}
                className="flex size-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-primary hover:text-primary"
              >
                <social.icon className="size-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs sm:px-6 lg:px-8">
        © {year} Wardrobe. All rights reserved.
      </div>
    </footer>
  );
}
