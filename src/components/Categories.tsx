"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { LiveCategoryInfo } from "@/lib/catalog";

const FadeUp = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

interface CategoryCard {
  id: string;
  name: string;
  dbName: string;
  desc: string;
  tag?: string;
}

const topCategories: CategoryCard[] = [
  {
    id: "folding-chairs",
    name: "Folding Chairs",
    dbName: "Folding Chairs",
    desc: "Smart space-saving seating engineered for events, dining & modern living.",
    tag: "Trending",
  },
  {
    id: "office-chairs",
    name: "Office Chairs",
    dbName: "Office Chairs",
    desc: "Built for focused work, maximum productivity and daily ergonomics.",
  },
  {
    id: "boss-chairs",
    name: "Boss Chairs",
    dbName: "Boss Chairs",
    desc: "Command respect with premium leather & executive boardroom seating.",
  },
];

const bottomCategories: CategoryCard[] = [
  {
    id: "ergonomic-chairs",
    name: "Ergonomic Chairs",
    dbName: "Ergonomic Chairs",
    desc: "Engineered for posture and all-day lumbar support.",
  },
  {
    id: "visitor-conference",
    name: "Visitor & Conference",
    dbName: "Visitor & Conference Chairs",
    desc: "Professional seating for meeting rooms & reception lounges.",
  },
  {
    id: "bar-stools",
    name: "Bar Stools",
    dbName: "Bar Stools",
    desc: "Sleek elevated seating for kitchens, cafes & high counters.",
  },
  {
    id: "gaming-chairs",
    name: "Gaming Chairs",
    dbName: "Gaming Chairs",
    desc: "Built for marathon gaming, endurance & total comfort.",
  },
];

const allCategoriesList = [...topCategories, ...bottomCategories];

function ComingSoonPlaceholder({ name, loading = false }: { name: string; loading?: boolean }) {
  if (loading) {
    return (
      <div
        className="animate-pulse"
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #F0EAE0 0%, #E6DEC8 100%)",
        }}
      />
    );
  }
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem",
        background: "linear-gradient(145deg, #F5F0E8 0%, #ECE5D8 100%)",
        padding: "1.5rem",
        textAlign: "center",
      }}
    >
      <span
        style={{
          fontSize: "0.65rem",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--amber)",
        }}
      >
        Coming Soon
      </span>
      <span
        style={{
          fontSize: "1rem",
          fontWeight: 700,
          color: "var(--ink)",
          opacity: 0.75,
        }}
      >
        {name}
      </span>
    </div>
  );
}

export default function Categories({
  initialData,
}: {
  initialData: Record<string, LiveCategoryInfo>;
}) {
  const [liveData, setLiveData] = useState<Record<string, LiveCategoryInfo>>(initialData);
  const [retrying, setRetrying] = useState(
    Object.keys(initialData).length === 0
  );

  // Sync if server passes updated props on navigation
  useEffect(() => {
    if (Object.keys(initialData).length > 0) {
      setLiveData(initialData);
      setRetrying(false);
    }
  }, [initialData]);

  // Safety recovery: if SSR hit a momentary DB cold-start and returned empty,
  // automatically fetch /api/categories once instead of showing "Coming Soon".
  useEffect(() => {
    if (Object.keys(initialData).length > 0) return;
    let active = true;
    fetch("/api/categories", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data === "object" && Object.keys(data).length > 0) {
          setLiveData(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setRetrying(false);
      });
    return () => {
      active = false;
    };
  }, [initialData]);

  const getCardDetails = (cat: CategoryCard) => {
    const live = liveData[cat.dbName] || liveData[cat.name];
    const countNum = typeof live?.count === "number" ? live.count : 0;
    const image = countNum > 0 && live?.showpieceImage ? live.showpieceImage : null;
    const count =
      countNum > 0
        ? `${countNum} ${countNum === 1 ? "Product" : "Products"}`
        : retrying
        ? "Loading..."
        : "Coming Soon";
    return { image, count, countNum };
  };

  return (
    <section id="collections" className="tsc-section tsc-section--cream">
      <div className="tsc-container">
        {/* Section Header */}
        <FadeUp>
          <div className="tsc-section-head">
            <div>
              <span className="tsc-label tsc-label--amber" style={{ display: "block", marginBottom: "0.75rem" }}>
                Collections
              </span>
              <h2 className="tsc-section-title">
                Seating for <em>Every Space</em>
              </h2>
              <p style={{ marginTop: "0.75rem", fontSize: "1.0625rem", color: "#555", maxWidth: "46ch", lineHeight: "1.65" }}>
                Explore 7 signature collections handcrafted for offices, executive spaces, events, and modern homes.
              </p>
            </div>
            <Link href="/category/folding-chairs" className="tsc-collections-link">
              <span>Explore Folding Chairs</span>
              <ArrowUpRight size={15} className="arrow" />
            </Link>
          </div>
        </FadeUp>

        {/* Category Navigation Pills */}
        <FadeUp delay={0.08}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginBottom: "2rem",
              paddingBottom: "0.5rem",
            }}
          >
            {allCategoriesList.map((cat) => {
              const { countNum } = getCardDetails(cat);
              return (
                <Link
                  key={cat.id}
                  href={`/category/${cat.id}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.45rem 0.95rem",
                    borderRadius: "999px",
                    background: cat.id === "folding-chairs" ? "var(--ink)" : "var(--white)",
                    color: cat.id === "folding-chairs" ? "var(--white)" : "var(--ink)",
                    border: "1px solid var(--border)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
                  }}
                  onMouseEnter={(e) => {
                    if (cat.id !== "folding-chairs") {
                      e.currentTarget.style.borderColor = "var(--amber)";
                      e.currentTarget.style.transform = "translateY(-1px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (cat.id !== "folding-chairs") {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.transform = "translateY(0)";
                    }
                  }}
                >
                  <span>{cat.name}</span>
                  {countNum > 0 && (
                    <span
                      style={{
                        fontSize: "0.68rem",
                        padding: "0.1rem 0.4rem",
                        borderRadius: "999px",
                        background: cat.id === "folding-chairs" ? "var(--amber)" : "#ECE7DF",
                        color: cat.id === "folding-chairs" ? "#000" : "#555",
                        fontWeight: 700,
                      }}
                    >
                      {countNum}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </FadeUp>

        {/* Top 3-Col Featured Grid */}
        <div className="tsc-collections-top">
          {topCategories.map((cat, i) => {
            const { image, count } = getCardDetails(cat);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/category/${cat.id}`} className="tsc-img-card group">
                  <div className="tsc-img-card__wrap relative">
                    {image ? (
                      <Image
                        src={image}
                        alt={cat.name}
                        width={700}
                        height={500}
                        priority
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <ComingSoonPlaceholder name={cat.name} loading={retrying} />
                    )}
                    {cat.tag && (
                      <span
                        style={{
                          position: "absolute",
                          top: "0.85rem",
                          right: "0.85rem",
                          zIndex: 10,
                          fontSize: "0.65rem",
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          padding: "0.3rem 0.65rem",
                          background: "var(--amber)",
                          color: "#fff",
                          borderRadius: "2px",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                        }}
                      >
                        {cat.tag}
                      </span>
                    )}
                  </div>
                  <div className="tsc-img-card__meta">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <p className="tsc-img-card__cat">{count}</p>
                      <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--amber)" }}>
                        Explore ↗
                      </span>
                    </div>
                    <p className="tsc-img-card__title">{cat.name}</p>
                    <p style={{ fontSize: "0.875rem", color: "#666", marginTop: "0.35rem", lineHeight: "1.45" }}>
                      {cat.desc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom 4-Col Grid */}
        <div className="tsc-collections-bot">
          {bottomCategories.map((cat, i) => {
            const { image, count } = getCardDetails(cat);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.12 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/category/${cat.id}`} className="tsc-img-card group">
                  <div className="tsc-img-card__wrap">
                    {image ? (
                      <Image
                        src={image}
                        alt={cat.name}
                        width={500}
                        height={380}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <ComingSoonPlaceholder name={cat.name} loading={retrying} />
                    )}
                  </div>
                  <div className="tsc-img-card__meta">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <p className="tsc-img-card__cat">{count}</p>
                      <ArrowUpRight size={13} style={{ color: "var(--muted)" }} />
                    </div>
                    <p className="tsc-img-card__title">{cat.name}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
