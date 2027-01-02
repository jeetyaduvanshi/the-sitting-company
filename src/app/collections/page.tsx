import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Categories from "@/components/Categories";
import SocialProofBanner from "@/components/SocialProofBanner";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import { getLiveCategoryData } from "@/lib/catalog";

// Fast Edge-cached ISR (auto-refreshes instantly on upload/edit/delete via revalidatePath)
export const revalidate = 60;

export const metadata: Metadata = {
  title: "All Chair Collections | Office, Ergonomic, Folding & Boss Chairs | The Sitting Company",
  description:
    "Browse all 7 chair collections from The Sitting Company — Folding Chairs, Office Chairs, Boss Chairs, Ergonomic Chairs, Visitor Chairs, Bar Stools & Gaming Chairs with retail and wholesale rates.",
  alternates: {
    canonical: "https://www.thesittingcompany.in/collections",
  },
  openGraph: {
    title: "Chair Collections | The Sitting Company",
    description:
      "Explore all 7 signature chair collections — retail & wholesale rates across India.",
    url: "https://www.thesittingcompany.in/collections",
    type: "website",
  },
};

export default async function CollectionsPage() {
  const initialCategoryData = await getLiveCategoryData();

  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ background: "var(--cream)" }}>
      <FloatingElements />
      <Navbar />
      <main style={{ paddingTop: "68px" }}>
        <Categories initialData={initialCategoryData} />
        <SocialProofBanner />
      </main>
      <Footer />
    </div>
  );
}
