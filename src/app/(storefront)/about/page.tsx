import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Wardrobe",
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
            Wardrobe started with a simple idea — modern, well-made clothing
            for women, without the wait and without the fuss.
            [Placeholder copy — replace with the real brand story.]
          </p>
          <div className="mt-10 space-y-6 text-muted-foreground">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. We
              believe every woman and girl deserves pieces that feel as good
              as they look — thoughtfully designed, carefully sourced, and
              priced fairly. Sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua.
            </p>
            <p>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat. From everyday
              basics to statement pieces for Women, every
              collection is designed to move with you.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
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
