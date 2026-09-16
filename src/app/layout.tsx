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
  title: "The Sitting Company | Premium Chairs for Office, Home & Events",
  description: "Exquisite seating crafted for spaces that inspire. Explore high-end ergonomic, office, lounge, and dining chairs by India's luxury furniture maker. Custom bulk orders available.",
  metadataBase: process.env.VERCEL_URL
    ? new URL(`https://${process.env.VERCEL_URL}`)
    : new URL("http://localhost:3000"),
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "The Sitting Company | Premium Chairs for Office, Home & Events",
    description: "Exquisite seating crafted for spaces that inspire. Explore high-end ergonomic, office, lounge, and dining chairs by India's luxury furniture maker. Custom bulk orders available.",
    url: "https://thesittingcompany.com",
    siteName: "The Sitting Company",
    images: [
      {
        url: "/images/about_lifestyle.webp",
        width: 1200,
        height: 630,
        alt: "The Sitting Company Premium Chairs",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Sitting Company | Premium Chairs for Office, Home & Events",
    description: "Exquisite seating crafted for spaces that inspire. Explore high-end ergonomic, office, lounge, and dining chairs by India's luxury furniture maker. Custom bulk orders available.",
    images: ["/images/about_lifestyle.webp"],
  },
  robots: { index: true, follow: true },
  keywords: [
    "Luxury Office Chairs",
    "Ergonomic Chairs India",
    "Premium Seating Solutions",
    "The Sitting Company",
    "Executive Chairs Delhi",
    "Luxury Boss Chairs",
    "B2B Office Furniture Bulk Order"
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  "name": "The Sitting Company",
  "url": "https://thesittingcompany.com",
  "logo": "https://thesittingcompany.com/images/about_lifestyle.webp",
  "description": "Exquisite seating crafted for spaces that inspire. Explore high-end ergonomic, office, lounge, and dining chairs by India's luxury furniture maker.",
  "telephone": ["+919868705995", "+919810964905", "+917678497341"],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "New Delhi",
    "addressRegion": "Delhi",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://instagram.com",
    "https://facebook.com",
    "https://linkedin.com"
  ]
};

import CallbackModal from "@/components/CallbackModal";
import MetaPixel from "@/components/MetaPixel";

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
      </body>
    </html>
  );
}
