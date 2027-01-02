import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AboutStrip from "@/components/AboutStrip";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import SocialProofBanner from "@/components/SocialProofBanner";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

export const metadata: Metadata = {
  title: "About Us | Our Story & Showroom | The Sitting Company",
  description:
    "Learn about The Sitting Company — New Delhi's trusted chair manufacturer with 7+ years of craftsmanship, 30,000+ happy customers, and 150+ ergonomic, office, folding & boss chair models.",
  alternates: {
    canonical: "https://www.thesittingcompany.in/about",
  },
  openGraph: {
    title: "About The Sitting Company",
    description:
      "Crafting comfort since day one. 30,000+ happy customers and PAN India delivery from New Delhi.",
    url: "https://www.thesittingcompany.in/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ background: "var(--cream)" }}>
      <FloatingElements />
      <Navbar />
      <main style={{ paddingTop: "68px" }}>
        <AboutStrip />
        <WhyChooseUs />
        <Testimonials />
        <SocialProofBanner />
      </main>
      <Footer />
    </div>
  );
}
