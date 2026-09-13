import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Wardrobe",
  description: "Our story, our mission, and what we stand for.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About Wardrobe
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Wardrobe started with a simple idea: modern, well-made clothing
            for women, without the wait and without the fuss.
          </p>
          <div className="mt-10 space-y-6 text-muted-foreground">
            <p>
              Shopping for good clothing in Pakistan usually means a
              trade-off: wait weeks for a tailor, settle for whatever a
              nearby shop has in stock, or pay a heavy markup for imported
              labels. Wardrobe exists to remove that trade-off. We design
              and stock pieces ourselves, so what you see online is what
              actually ships, sized and ready, without the back-and-forth.
            </p>
            <p>
              We believe every woman and girl deserves pieces that feel as
              good as they look, thoughtfully designed, carefully sourced,
              and priced fairly. From everyday basics to statement pieces,
              every collection is built to hold up to daily wear, not just
              look good in a photo.
            </p>
            <p>
              We're a small, growing team based in Pakistan, and we're just
              getting started. As we grow, our focus stays the same: better
              fabric, honest pricing, and a store that respects your time.
              If something about your order isn't right, our{" "}
              <a href="/contact" className="underline underline-offset-2">
                Contact
              </a>{" "}
              page reaches a real person, not a queue.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-border/60 pt-10 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-bold text-primary">2024</p>
              <p className="mt-1 text-sm text-muted-foreground">Founded</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">100%</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Women focused
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">PK</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Proudly serving Pakistan
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
