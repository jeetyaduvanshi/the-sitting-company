import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Categories from "@/components/Categories";
import WhyChooseUs from "@/components/WhyChooseUs";
import BulkOrder from "@/components/BulkOrder";
import Testimonials from "@/components/Testimonials";
import AboutStrip from "@/components/AboutStrip";
import SocialProofBanner from "@/components/SocialProofBanner";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import { getLiveCategoryData } from "@/lib/catalog";

// Fast Edge-cached ISR (auto-refreshes instantly on upload/edit/delete via revalidatePath)
export const revalidate = 60;

export default async function Home() {
  const initialCategoryData = await getLiveCategoryData();

  return (
    <div className="relative overflow-x-hidden" style={{ background: "var(--cream)" }}>
      {/* Floating Elements: WhatsApp + Scroll Progress */}
      <FloatingElements />

      {/* Navigation */}
      <Navbar />

      {/* Hero — editorial 2-col split */}
      <Hero />

      {/* Ticker Strip — dark scrolling banner */}
      <Marquee />

      {/* Collections — live server-rendered image card grid (cream) */}
      <Categories initialData={initialCategoryData} />

      {/* What We Offer — numbered interactive list (white) */}
      <WhyChooseUs />

      {/* Featured Collection Split — image + text (cream) */}
      <BulkOrder />

      {/* Testimonials — clean card grid (white) */}
      <Testimonials />

      {/* About / Brand Story — 2-col split (cream) */}
      <AboutStrip />

      {/* Pre-Footer Bulk CTA — dark full-width */}
      <SocialProofBanner />

      {/* Footer — 4-col dark */}
      <Footer />
    </div>
  );
}
