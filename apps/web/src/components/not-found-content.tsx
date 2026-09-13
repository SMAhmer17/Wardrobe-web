"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shirt, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NAV_LINKS } from "@/lib/nav";

export function NotFoundContent() {
  return (
    <main className="flex flex-1 items-center">
      <section className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="gradient-brand flex size-20 items-center justify-center rounded-full text-white"
        >
          <Shirt className="size-9" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="gradient-brand-text mt-8 text-7xl font-bold tracking-tight sm:text-8xl"
        >
          404
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
          className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
        >
          This page did a wardrobe change.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26, ease: "easeOut" }}
          className="mt-3 max-w-md text-muted-foreground"
        >
          We couldn&apos;t find the page you&apos;re looking for. It may have
          been moved, or the link might be outdated.
        </motion.p>

        <motion.form
          action="/search"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34, ease: "easeOut" }}
          className="mt-8 flex w-full max-w-sm items-center gap-2"
        >
          <Input
            name="q"
            placeholder="Search products…"
            aria-label="Search products"
          />
          <Button type="submit" size="icon" aria-label="Search" variant="secondary">
            <Search className="size-4" />
          </Button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42, ease: "easeOut" }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <Button size="lg" className="rounded-full px-8" asChild>
            <Link href="/">Back to Home</Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
            <Link href="/category/new-arrivals">Shop New Arrivals</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border/60 pt-6 text-sm"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      </section>
    </main>
  );
}
