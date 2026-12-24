import { Metadata } from "next";
import CategoryPageClient from "@/components/CategoryPageClient";
import { getProductsByCategory } from "@/lib/catalog";

export const dynamic = "force-dynamic";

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

function parsePriceNumber(price?: string): string | undefined {
  if (!price) return undefined;
  const numeric = price.replace(/[^0-9.]/g, "");
  return numeric && Number(numeric) > 0 ? numeric : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = params.slug;
  const categoryName = slugToName[slug] || slug.replace(/-/g, " ");
  const url = `https://thesittingcompany.com/category/${slug}`;

  return {
    title: `${categoryName} Online India | Buy on Amazon & Flipkart | The Sitting Company`,
    description: `Shop ${categoryName.toLowerCase()} from The Sitting Company. Buy directly on Amazon & Flipkart or request bulk orders (6+ chairs) at wholesale pricing with PAN India delivery.`,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${categoryName} | The Sitting Company`,
      description: `Explore ${categoryName.toLowerCase()} — buy on Amazon & Flipkart or order 6+ chairs in bulk across India.`,
      url,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const slug = params.slug;
  const categoryName = slugToName[slug] || slug.replace(/-/g, " ");
  const initialProducts = await getProductsByCategory(categoryName);
  const pageUrl = `https://thesittingcompany.com/category/${slug}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://thesittingcompany.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: categoryName,
        item: pageUrl,
      },
    ],
  };

  const itemListJsonLd =
    initialProducts.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${categoryName} — The Sitting Company`,
          url: pageUrl,
          numberOfItems: initialProducts.length,
          itemListElement: initialProducts.map((p, i) => {
            const numericPrice = parsePriceNumber(p.price);
            const offerUrl =
              p.amazonLink && p.amazonLink !== "#"
                ? p.amazonLink
                : p.flipkartLink && p.flipkartLink !== "#"
                ? p.flipkartLink
                : pageUrl;
            return {
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Product",
                name: p.name,
                description: p.description,
                image: p.image,
                brand: {
                  "@type": "Brand",
                  name: "The Sitting Company",
                },
                category: categoryName,
                ...(numericPrice
                  ? {
                      offers: {
                        "@type": "Offer",
                        priceCurrency: "INR",
                        price: numericPrice,
                        availability: "https://schema.org/InStock",
                        url: offerUrl,
                      },
                    }
                  : {}),
              },
            };
          }),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}
      <CategoryPageClient
        slug={slug}
        categoryName={categoryName}
        initialProducts={initialProducts}
      />
    </>
  );
}
