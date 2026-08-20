import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions — Wardrobe",
  description: "The terms that govern your use of Wardrobe.",
};

const SECTIONS = [
  {
    heading: "Acceptance of Terms",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. By browsing or placing an order on Wardrobe, you agree to these terms and conditions in full.",
  },
  {
    heading: "Orders & Payment",
    body: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. All orders are subject to availability and confirmation. Prices are listed in PKR and may change without notice.",
  },
  {
    heading: "Shipping & Delivery",
    body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo. Estimated delivery times are provided at checkout and may vary by location.",
  },
  {
    heading: "Returns & Exchanges",
    body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. See our Returns page for eligibility windows and conditions.",
  },
  {
    heading: "Limitation of Liability",
    body: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Wardrobe is not liable for indirect or consequential losses arising from use of this site.",
  },
  {
    heading: "Changes to These Terms",
    body: "We may update these terms from time to time. Continued use of the site after changes are posted constitutes acceptance of the revised terms.",
  },
];

export default function TermsPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: [placeholder date] — this is placeholder text and
            will be replaced with the final terms.
          </p>

          <div className="mt-10 space-y-10">
            {SECTIONS.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-semibold">{section.heading}</h2>
                <p className="mt-2 text-muted-foreground">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
