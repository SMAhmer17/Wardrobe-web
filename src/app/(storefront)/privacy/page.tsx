import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Wardrobe",
  description: "How we collect, use, and protect your information.",
};

const SECTIONS = [
  {
    heading: "Information We Collect",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. When you browse or check out on Wardrobe, we may collect information such as your name, shipping address, phone number, and email — only what's needed to fulfil and confirm your order.",
  },
  {
    heading: "How We Use Your Information",
    body: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. We use your information to process orders, provide customer support, send order updates, and improve the products and experience we offer.",
  },
  {
    heading: "Cookies",
    body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. We use cookies to keep your cart in sync and understand how our store is used. You can disable cookies in your browser settings at any time.",
  },
  {
    heading: "Sharing Your Information",
    body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. We do not sell your personal information. It's shared only with delivery and payment partners as needed to complete your order.",
  },
  {
    heading: "Your Rights",
    body: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. You can request access to, correction of, or deletion of your personal data at any time by contacting us.",
  },
  {
    heading: "Contact Us",
    body: "If you have questions about this policy, reach out via our Contact Us page and we'll get back to you.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: [placeholder date] — this is placeholder text and
            will be replaced with the final policy.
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
