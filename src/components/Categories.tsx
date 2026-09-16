"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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
  defaultCount: string;
  defaultImage: string;
  desc: string;
  tag?: string;
}

const topCategories: CategoryCard[] = [
  {
    id: "folding-chairs",
    name: "Folding Chairs",
    dbName: "Folding Chairs",
    defaultCount: "6 Products",
    defaultImage: "/images/folding_chair.webp",
    desc: "Smart space-saving seating engineered for events, dining & modern living.",
    tag: "Trending",
  },
  {
    id: "office-chairs",
    name: "Office Chairs",
    dbName: "Office Chairs",
    defaultCount: "24 Products",
    defaultImage: "/images/aeron_pro.webp",
    desc: "Built for focused work, maximum productivity and daily ergonomics.",
  },
  {
    id: "boss-chairs",
    name: "Boss Chairs",
    dbName: "Boss Chairs",
    defaultCount: "20 Products",
    defaultImage: "/images/monarch_executive.webp",
    desc: "Command respect with premium leather & executive boardroom seating.",
  },
];

const bottomCategories: CategoryCard[] = [
  {
    id: "ergonomic-chairs",
    name: "Ergonomic Chairs",
    dbName: "Ergonomic Chairs",
    defaultCount: "28 Products",
    defaultImage: "/images/aeron_pro.webp",
    desc: "Engineered for posture and all-day lumbar support.",
  },
  {
    id: "visitor-conference",
    name: "Visitor & Conference",
    dbName: "Visitor & Conference Chairs",
    defaultCount: "16 Products",
    defaultImage: "/images/monarch_executive.webp",
    desc: "Professional seating for meeting rooms & reception lounges.",
  },
  {
    id: "bar-stools",
    name: "Bar Stools",
    dbName: "Bar Stools",
    defaultCount: "14 Products",
    defaultImage: "/images/bar_stool.webp",
    desc: "Sleek elevated seating for kitchens, cafes & high counters.",
  },
  {
    id: "gaming-chairs",
    name: "Gaming Chairs",
    dbName: "Gaming Chairs",
    defaultCount: "10 Products",
    defaultImage: "/images/gaming_chair.webp",
    desc: "Built for marathon gaming, endurance & total comfort.",
  },
];

const allCategoriesList = [...topCategories, ...bottomCategories];

export default function Categories() {
  const [liveCategoryData, setLiveCategoryData] = useState<
    Record<string, { count: number; showpieceImage: string | null }>
  >({});

  useEffect(() => {
    let isMounted = true;
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data && typeof data === "object") {
          setLiveCategoryData(data);
        }
      })
      .catch((err) => {
        console.error("Failed to load category counts:", err);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const getCardDetails = (cat: CategoryCard) => {
    const live = liveCategoryData[cat.dbName] || liveCategoryData[cat.name];
    const image = live?.showpieceImage || cat.defaultImage;
    const count =
      typeof live?.count === "number" && live.count > 0
        ? `${live.count} ${live.count === 1 ? "Product" : "Products"}`
        : cat.defaultCount;
    return { image, count };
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
              const live = liveCategoryData[cat.dbName] || liveCategoryData[cat.name];
              const countNum = live?.count;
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
                  {typeof countNum === "number" && countNum > 0 && (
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
                    <Image
                      src={image}
                      alt={cat.name}
                      width={700}
                      height={500}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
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
                    <Image
                      src={image}
                      alt={cat.name}
                      width={500}
                      height={380}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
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
