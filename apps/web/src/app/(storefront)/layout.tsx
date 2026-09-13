import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsappButton } from "@/components/whatsapp-button";
import { ScrollToTopButton } from "@/components/scroll-to-top-button";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      {children}
      <SiteFooter />
      <WhatsappButton />
      <ScrollToTopButton />
    </div>
  );
}
