import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

// Kept for upload/admin page only
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Sitting Company | Premium Office, Ergonomic & Folding Chairs India",
  description:
    "Shop ergonomic office chairs, boss chairs, folding chairs, visitor chairs & bar stools from The Sitting Company. Direct retail & wholesale bulk rates (6+ chairs) with PAN India delivery.",
  metadataBase: new URL("https://www.thesittingcompany.in"),
  alternates: {
    canonical: "https://www.thesittingcompany.in",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "The Sitting Company | Premium Office, Ergonomic & Folding Chairs India",
    description:
      "Shop ergonomic office chairs, boss chairs, folding chairs, visitor chairs & bar stools. Direct retail & wholesale bulk rates (6+ chairs) across India.",
    url: "https://www.thesittingcompany.in",
    siteName: "The Sitting Company",
    images: [
      {
        url: "/images/about_showroom.jpg",
        width: 640,
        height: 640,
        alt: "The Sitting Company Showroom",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Sitting Company | Premium Office, Ergonomic & Folding Chairs India",
    description:
      "Ergonomic office chairs, folding chairs, boss chairs & bar stools. Direct retail & wholesale rates for bulk orders (6+ chairs) across India.",
    images: ["/images/about_showroom.jpg"],
  },
  robots: { index: true, follow: true },
  keywords: [
    "Office Chairs India",
    "Ergonomic Chairs India",
    "Folding Chairs India",
    "Boss Chairs Executive Chairs",
    "Bar Stools India",
    "Gaming Chairs India",
    "Visitor Conference Chairs",
    "The Sitting Company",
    "Bulk Office Chairs Delhi",
    "Wholesale Chairs India",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: "The Sitting Company",
  url: "https://www.thesittingcompany.in",
  logo: "https://www.thesittingcompany.in/images/about_showroom.jpg",
  image: "https://www.thesittingcompany.in/images/about_showroom.jpg",
  description:
    "Premium ergonomic office chairs, folding chairs, boss chairs, visitor chairs, bar stools & gaming chairs in India. Direct retail & wholesale bulk rates (6+ chairs).",
  telephone: ["+919718375640", "+919868705995"],
  areaServed: "IN",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-97183-75640",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-98687-05995",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],
};

import CallbackModal from "@/components/CallbackModal";
import MetaPixel from "@/components/MetaPixel";
import GoogleTag from "@/components/GoogleTag";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${dmSans.variable} ${cormorant.variable}`}>
      <body className="antialiased" style={{ fontFamily: "var(--font-jakarta), var(--font-dm-sans), sans-serif" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <CallbackModal />
        <MetaPixel />
        <GoogleTag />
      </body>
    </html>
  );
}
