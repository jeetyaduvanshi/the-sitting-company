import { Metadata } from "next";
import CategoryPageClient from "@/components/CategoryPageClient";

const slugToName: Record<string, string> = {
  "office-chairs": "Office Chairs",
  "visitor-conference": "Visitor & Conference Chairs",
  "folding-chairs": "Folding Chairs",
  "boss-chairs": "Boss Chairs",
  "ergonomic-chairs": "Ergonomic Chairs",
  "bar-stools": "Bar Stools",
  "gaming-chairs": "Gaming Chairs",
};

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const categories = [
    "office-chairs",
    "visitor-conference",
    "folding-chairs",
    "boss-chairs",
    "ergonomic-chairs",
    "bar-stools",
    "gaming-chairs",
  ];
  return categories.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = params.slug;
  const categoryName = slugToName[slug] || slug.replace(/-/g, " ");

  return {
    title: `${categoryName} | Premium Collections | The Sitting Company`,
    description: `Shop premium ${categoryName.toLowerCase()} online at The Sitting Company. Exquisite, high-end seating crafted for luxury spaces in India. Custom bulk orders available.`,
    alternates: {
      canonical: `https://thesittingcompany.com/category/${slug}`,
    },
  };
}

export default function CategoryPage({ params }: Props) {
  const slug = params.slug;
  const categoryName = slugToName[slug] || slug.replace(/-/g, " ");

  return <CategoryPageClient slug={slug} categoryName={categoryName} />;
}
