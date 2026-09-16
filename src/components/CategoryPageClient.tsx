"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { categories } from "@/data/categories";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  trackViewContent,
  trackAmazonClick,
  trackFlipkartClick,
} from "@/lib/metaPixel";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: string;
  image: string;
  amazonLink?: string;
  flipkartLink?: string;
  tag?: string;
}

// ─── Tag Badge ────────────────────────────────────────────────────────────────
function TagBadge({ tag }: { tag: string }) {
  return (
    <span
      style={{
        position: "absolute",
        top: "0.75rem",
        right: "0.75rem",
        zIndex: 10,
        fontSize: "0.65rem",
        fontWeight: 700,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        padding: "0.3rem 0.65rem",
        background: "var(--amber)",
        color: "#fff",
        borderRadius: "2px",
      }}
    >
      {tag}
    </span>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({
  product,
  onAmazonClick,
  onFlipkartClick,
}: {
  product: Product;
  onAmazonClick: () => void;
  onFlipkartClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: "var(--white)",
        border: "1px solid var(--border)",
        borderRadius: "4px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1), border-color 0.3s ease",
      }}
      whileHover={{ y: -4 }}
      className="group"
    >
      {/* Tag */}
      {product.tag && <TagBadge tag={product.tag} />}

      {/* Image */}
      <div className="cat-card-img-wrap">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="cat-card-img object-cover"
        />
      </div>

      {/* Content */}
      <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", flex: 1 }}>
        {/* Category pill */}
        <span
          style={{
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--muted)",
            display: "block",
            marginBottom: "0.4rem",
          }}
        >
          {product.category}
        </span>

        {/* Name */}
        <h3
          style={{
            fontSize: "1.125rem",
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: "var(--ink)",
            lineHeight: 1.25,
            marginBottom: "0.6rem",
          }}
        >
          {product.name}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "0.9rem",
            lineHeight: 1.6,
            color: "#666",
            marginBottom: "1.25rem",
            flex: 1,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.description}
        </p>

        {/* Bulk note */}
        <div
          style={{
            marginBottom: "1rem",
            padding: "0.65rem 0.875rem",
            border: "1px solid var(--border)",
            borderRadius: "3px",
            background: "var(--cream)",
          }}
        >
          <p style={{ fontSize: "0.8rem", color: "#666", lineHeight: 1.5 }}>
            📦 <strong style={{ color: "var(--ink)" }}>Bulk Orders Available</strong> — Contact us for special pricing
          </p>
        </div>

        {/* Buy Buttons */}
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "auto" }}>
          <a
            href={product.amazonLink || "#"}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onAmazonClick}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
              padding: "0.65rem",
              fontSize: "0.75rem",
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
          <a
            href={product.flipkartLink || "#"}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onFlipkartClick}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
              padding: "0.65rem",
              fontSize: "0.75rem",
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
        </div>
      </div>

      {/* Bottom amber accent line on hover */}
      <div className="cat-card-accent-line" />
    </motion.div>
  );
}

// ─── Skeleton Card ────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div
      style={{
        background: "var(--white)",
        border: "1px solid var(--border)",
        borderRadius: "4px",
        overflow: "hidden",
        animation: "pulse 1.5s ease-in-out infinite",
      }}
    >
      <div style={{ aspectRatio: "4/3", background: "#ede9e1" }} />
      <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <div style={{ height: "10px", background: "var(--border)", borderRadius: "2px", width: "30%" }} />
        <div style={{ height: "18px", background: "var(--border)", borderRadius: "2px", width: "75%" }} />
        <div style={{ height: "12px", background: "var(--border)", borderRadius: "2px", width: "100%" }} />
        <div style={{ height: "12px", background: "var(--border)", borderRadius: "2px", width: "85%" }} />
        <div style={{ height: "40px", background: "var(--border)", borderRadius: "3px", width: "100%", marginTop: "0.5rem" }} />
      </div>
    </div>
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
        padding: "6rem 0",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: "5rem",
          height: "5rem",
          borderRadius: "50%",
          border: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "2rem",
          background: "var(--cream)",
        }}
      >
        <svg width="28" height="28" fill="none" stroke="var(--muted)" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      </div>
      <h3 style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--ink)", marginBottom: "0.75rem" }}>
        Coming Soon
      </h3>
      <p style={{ fontSize: "1rem", color: "#666", maxWidth: "36ch", lineHeight: 1.65, marginBottom: "2rem" }}>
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
}: {
  slug: string;
  categoryName: string;
}) {
  const categoryMeta = categories.find((c) => c.id === slug);
  const fallbackImage = categoryMeta?.image || "/images/monarch_executive.webp";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const heroImage = products.length > 0 ? products[0].image : fallbackImage;
  const viewContentFiredRef = useRef(false);

  useEffect(() => {
    viewContentFiredRef.current = false;
  }, [categoryName]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/upload-chair?category=${encodeURIComponent(categoryName)}`);
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        const fetched: Product[] = Array.isArray(data) ? data : [];
        setProducts(fetched);
        if (fetched.length > 0 && !viewContentFiredRef.current) {
          viewContentFiredRef.current = true;
          trackViewContent(categoryName);
        }
      } catch (err) {
        console.error(err);
        setError("Could not load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryName]);

  return (
    <>
      <Navbar />

      {/* ── Page Hero: Editorial cream header (no dark overlay) ── */}
      <section
        style={{
          paddingTop: "calc(68px + 3.5rem)",
          paddingBottom: "3.5rem",
          background: "var(--cream)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="tsc-container">
          {/* Back link */}
          <Link
            href="/#collections"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--muted)",
              textDecoration: "none",
              marginBottom: "1.5rem",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            <ArrowLeft size={13} />
            Back to Collections
          </Link>

          {/* Breadcrumb */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: "1.5rem",
            }}
          >
            <Link href="/" style={{ color: "var(--muted)", textDecoration: "none" }}>Home</Link>
            <span>›</span>
            <Link href="/#collections" style={{ color: "var(--muted)", textDecoration: "none" }}>Collections</Link>
            <span>›</span>
            <span style={{ color: "var(--amber)" }}>{categoryName}</span>
          </nav>

          {/* Title block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="tsc-label tsc-label--amber" style={{ display: "block", marginBottom: "0.75rem" }}>
              Collection
            </span>
            <h1
              style={{
                fontSize: "clamp(2.25rem, 5vw, 4rem)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                lineHeight: 1.05,
                color: "var(--ink)",
                marginBottom: "0.75rem",
              }}
            >
              {categoryName}
            </h1>
            {!loading && (
              <p style={{ fontSize: "1rem", color: "var(--muted)", marginTop: "0.5rem" }}>
                {products.length === 0
                  ? "No products yet"
                  : `${products.length} ${products.length === 1 ? "Product" : "Products"}`}
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Hero Image (wide, editorial) ── */}
      <div style={{ position: "relative", height: "340px", overflow: "hidden", background: "#ede9e1" }}>
        <Image
          src={heroImage}
          alt={categoryName}
          fill
          priority
          className="object-cover"
          sizes="100vw"
          key={heroImage}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(250,247,242,0.5) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* ── Products Grid ── */}
      <section
        style={{
          padding: "clamp(3rem, 5vw, 5rem) 0",
          background: "var(--white)",
          minHeight: "40vh",
        }}
      >
        <div className="tsc-container">
          {/* Error */}
          {error && (
            <div style={{ textAlign: "center", padding: "4rem 0" }}>
              <p style={{ fontSize: "1rem", color: "var(--muted)" }}>{error}</p>
            </div>
          )}

          {/* Loading skeletons */}
          {loading && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
              {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && products.length === 0 && (
            <EmptyState categoryName={categoryName} />
          )}

          {/* Product cards */}
          {!loading && !error && products.length > 0 && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAmazonClick={() => trackAmazonClick(String(product.id), product.name)}
                  onFlipkartClick={() => trackFlipkartClick(String(product.id), product.name)}
                />
              ))}
            </motion.div>
          )}

          {/* Back link */}
          {!loading && products.length > 0 && (
            <div style={{ textAlign: "center", marginTop: "4rem" }}>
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
