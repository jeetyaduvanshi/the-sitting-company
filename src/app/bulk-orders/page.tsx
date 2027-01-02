import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import BulkOrder from "@/components/BulkOrder";
import WhyChooseUs from "@/components/WhyChooseUs";
import SocialProofBanner from "@/components/SocialProofBanner";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

export const metadata: Metadata = {
  title: "Bulk & Wholesale Orders (Min. 6 Chairs) | The Sitting Company",
  description:
    "Order office chairs, folding chairs, boss chairs & bar stools in bulk (min. 6+ chairs) at wholesale rates. Direct WhatsApp & call support with PAN India delivery and GST billing.",
  alternates: {
    canonical: "https://www.thesittingcompany.in/bulk-orders",
  },
  openGraph: {
    title: "Bulk & Wholesale Chair Orders | The Sitting Company",
    description:
      "Wholesale pricing starting from just 6+ chairs. Call or WhatsApp directly for instant bulk order pricing across India.",
    url: "https://www.thesittingcompany.in/bulk-orders",
    type: "website",
  },
};

export default function BulkOrdersPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ background: "var(--cream)" }}>
      <FloatingElements />
      <Navbar />
      <main style={{ paddingTop: "68px" }}>
        <BulkOrder />
        <WhyChooseUs />
        <SocialProofBanner />
      </main>
      <Footer />
    </div>
  );
}
