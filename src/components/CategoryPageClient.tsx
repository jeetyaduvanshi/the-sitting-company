"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import type { SerializedProduct } from "@/lib/catalog";
import {
  trackViewContent,
  trackAmazonClick,
  trackFlipkartClick,
  trackWhatsAppClick,
} from "@/lib/metaPixel";

function isValidHttpUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed !== "" && trimmed !== "#" && /^https?:\/\//i.test(trimmed);
}

type Product = SerializedProduct;

const CATEGORY_LINKS = [
  { id: "folding-chairs", name: "Folding Chairs" },
  { id: "office-chairs", name: "Office Chairs" },
  { id: "boss-chairs", name: "Boss Chairs" },
  { id: "ergonomic-chairs", name: "Ergonomic Chairs" },
  { id: "visitor-conference", name: "Visitor & Conference" },
  { id: "bar-stools", name: "Bar Stools" },
  { id: "gaming-chairs", name: "Gaming Chairs" },
];

// ─── Tag Badge ────────────────────────────────────────────────────────────────
function TagBadge({ tag }: { tag: string }) {
  return (
    <span
      style={{
        position: "absolute",
        top: "0.6rem",
        right: "0.6rem",
        zIndex: 10,
        fontSize: "0.6rem",
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        padding: "0.25rem 0.55rem",
        background: "var(--amber)",
        color: "#fff",
        borderRadius: "2px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
      }}
    >
      {tag}
    </span>
  );
}

// ─── Product Card (Compact E-Commerce Format) ─────────────────────────────────
function ProductCard({
  product,
  priority = false,
  onAmazonClick,
  onFlipkartClick,
}: {
  product: Product;
  priority?: boolean;
  onAmazonClick: () => void;
  onFlipkartClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: "var(--white)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s ease",
      }}
      whileHover={{ y: -3 }}
      className="group hover:shadow-md"
    >
      {/* Tag */}
      {product.tag && <TagBadge tag={product.tag} />}

      {/* Image */}
      <div className="cat-card-img-wrap">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="cat-card-img object-cover object-center"
        />
      </div>

      {/* Content */}
      <div style={{ padding: "1rem 1.125rem", display: "flex", flexDirection: "column", flex: 1 }}>
        {/* Name */}
        <h3
          style={{
            fontSize: "1rem",
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: "var(--ink)",
            lineHeight: 1.3,
            marginBottom: "0.35rem",
          }}
        >
          {product.name}
        </h3>

        {/* Price if present */}
        {product.price && product.price !== "0" && product.price !== "₹0" && (
          <p
            style={{
              fontSize: "0.95rem",
              fontWeight: 800,
              color: "var(--ink)",
              marginBottom: "0.4rem",
            }}
          >
            {product.price.startsWith("₹") ? product.price : `₹${product.price}`}
          </p>
        )}

        {/* Description (compact 2-line clamp) */}
        <p
          style={{
            fontSize: "0.82rem",
            lineHeight: 1.5,
            color: "#666",
            marginBottom: "0.75rem",
            flex: 1,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.description}
        </p>

        {/* Compact Bulk Note (Clickable straight to Bulk Order form) */}
        <Link
          href="/#bulk-orders"
          style={{
            display: "block",
            marginBottom: "0.75rem",
            padding: "0.4rem 0.65rem",
            border: "1px solid var(--border)",
            borderRadius: "3px",
            background: "var(--cream)",
            textDecoration: "none",
          }}
        >
          <p style={{ fontSize: "0.72rem", color: "#555", lineHeight: 1.35 }}>
            📦 <strong style={{ color: "var(--ink)" }}>Bulk Orders (6+)</strong> — Special pricing →
          </p>
        </Link>

        {/* Buy Buttons (Only show valid links — never dead '#' links) */}
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "auto" }}>
          {isValidHttpUrl(product.amazonLink) && (
            <a
              href={product.amazonLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onAmazonClick}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.55rem",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                background: "#FF9900",
                color: "#000",
                borderRadius: "3px",
                textDecoration: "none",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Amazon
            </a>
          )}
          {isValidHttpUrl(product.flipkartLink) && (
            <a
              href={product.flipkartLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onFlipkartClick}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.55rem",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                background: "#2874F0",
                color: "#fff",
                borderRadius: "3px",
                textDecoration: "none",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Flipkart
            </a>
          )}
          {!isValidHttpUrl(product.amazonLink) && !isValidHttpUrl(product.flipkartLink) && (
            <a
              href={`https://wa.me/919718375640?text=${encodeURIComponent(
                `Hello, I am interested in ${product.name} (${product.category}) from The Sitting Company.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWhatsAppClick}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.55rem",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                background: "#25D366",
                color: "#fff",
                borderRadius: "3px",
                textDecoration: "none",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Enquire on WhatsApp
            </a>
          )}
        </div>
      </div>

      {/* Bottom amber accent line on hover */}
      <div className="cat-card-accent-line" />
    </motion.div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyState({ categoryName }: { categoryName: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "5rem 0",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: "4.5rem",
          height: "4.5rem",
          borderRadius: "50%",
          border: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.5rem",
          background: "var(--cream)",
        }}
      >
        <svg width="24" height="24" fill="none" stroke="var(--muted)" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      </div>
      <h3 style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--ink)", marginBottom: "0.5rem" }}>
        Coming Soon
      </h3>
      <p style={{ fontSize: "0.95rem", color: "#666", maxWidth: "36ch", lineHeight: 1.6, marginBottom: "1.75rem" }}>
        Our team is curating the finest <strong style={{ color: "var(--amber)" }}>{categoryName}</strong> for you. Check back soon.
      </p>
      <Link href="/#collections" className="tsc-btn tsc-btn--outline" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
        <ArrowLeft size={15} />
        Browse Collections
      </Link>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CategoryPageClient({
  slug,
  categoryName,
  initialProducts,
}: {
  slug: string;
  categoryName: string;
  initialProducts: Product[];
}) {
  const products = initialProducts;
  const viewContentFiredRef = useRef(false);

  useEffect(() => {
    viewContentFiredRef.current = false;
  }, [categoryName]);

  useEffect(() => {
    if (products.length > 0 && !viewContentFiredRef.current) {
      viewContentFiredRef.current = true;
      trackViewContent(categoryName);
    }
  }, [categoryName, products.length]);

  return (
    <>
      <FloatingElements />
      <Navbar />

      {/* ── Compact Category Header (Products immediately visible above the fold) ── */}
      <section
        style={{
          paddingTop: "calc(68px + 1.15rem)",
          paddingBottom: "1.1rem",
          background: "var(--cream)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="tsc-container">
          {/* Top Breadcrumb + Back inline */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginBottom: "0.6rem",
            }}
          >
            <nav
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.68rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--muted)",
              }}
            >
              <Link href="/" style={{ color: "var(--muted)", textDecoration: "none" }}>
                Home
              </Link>
              <span>›</span>
              <Link href="/#collections" style={{ color: "var(--muted)", textDecoration: "none" }}>
                Collections
              </Link>
              <span>›</span>
              <span style={{ color: "var(--amber)" }}>{categoryName}</span>
            </nav>

            <Link
              href="/#collections"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.3rem",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--ink)",
                textDecoration: "none",
                opacity: 0.7,
              }}
            >
              <ArrowLeft size={12} />
              All Collections
            </Link>
          </div>

          {/* Title + Product Count inline */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginBottom: "0.9rem",
            }}
          >
            <h1
              style={{
                fontSize: "clamp(1.6rem, 3vw, 2.35rem)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
                color: "var(--ink)",
              }}
            >
              {categoryName}
            </h1>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--muted)",
                background: "var(--white)",
                border: "1px solid var(--border)",
                padding: "0.2rem 0.6rem",
                borderRadius: "999px",
              }}
            >
              {products.length === 0
                ? "Coming Soon"
                : `${products.length} ${products.length === 1 ? "Product" : "Products"}`}
            </span>
          </div>

          {/* Quick Category Switcher Pills (horizontal scroll on mobile) */}
          <div
            className="flex gap-2 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {CATEGORY_LINKS.map((cat) => {
              const isActive = cat.id === slug;
              return (
                <Link
                  key={cat.id}
                  href={`/category/${cat.id}`}
                  style={{
                    flexShrink: 0,
                    padding: "0.35rem 0.85rem",
                    borderRadius: "999px",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    background: isActive ? "var(--ink)" : "var(--white)",
                    color: isActive ? "var(--white)" : "var(--ink)",
                    border: isActive ? "1px solid var(--ink)" : "1px solid var(--border)",
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Products Grid (Visible immediately without scrolling!) ── */}
      <section
        style={{
          padding: "clamp(1.5rem, 3vw, 2.5rem) 0 clamp(3rem, 5vw, 4.5rem)",
          background: "var(--white)",
          minHeight: "55vh",
        }}
      >
        <div className="tsc-container">
          {/* Empty state */}
          {products.length === 0 && (
            <EmptyState categoryName={categoryName} />
          )}

          {/* Product cards */}
          {products.length > 0 && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.05 } },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
            >
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index < 4}
                  onAmazonClick={() => trackAmazonClick(String(product.id), product.name)}
                  onFlipkartClick={() => trackFlipkartClick(String(product.id), product.name)}
                />
              ))}
            </motion.div>
          )}

          {/* Back link */}
          {products.length > 0 && (
            <div style={{ textAlign: "center", marginTop: "3rem" }}>
              <Link
                href="/#collections"
                className="tsc-btn tsc-btn--outline"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
              >
                <ArrowLeft size={15} />
                All Collections
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
