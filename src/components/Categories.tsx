"use client";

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
  count: string;
  image: string;
  desc: string;
}

const topCategories: CategoryCard[] = [
  {
    id: "office-chairs",
    name: "Office & Ergonomic Chairs",
    count: "24 Products",
    image: "/images/aeron_pro.webp",
    desc: "Built for long hours. Engineered for posture.",
  },
  {
    id: "boss-chairs",
    name: "Boss & Executive Chairs",
    count: "20 Products",
    image: "/images/monarch_executive.webp",
    desc: "Command respect with premium executive seating.",
  },
];

const bottomCategories: CategoryCard[] = [
  {
    id: "gaming-chairs",
    name: "Gaming Chairs",
    count: "10 Products",
    image: "/images/gaming_chair.webp",
    desc: "Built for marathon sessions.",
  },
  {
    id: "bar-stools",
    name: "Bar Stools",
    count: "14 Products",
    image: "/images/bar_stool.webp",
    desc: "Sleek seating for kitchens & cafes.",
  },
  {
    id: "visitor-conference",
    name: "Visitor & Conference",
    count: "16 Products",
    image: "/images/monarch_executive.webp",
    desc: "Professional seating for meeting rooms.",
  },
];

export default function Categories() {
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
              <p style={{ marginTop: "0.75rem", fontSize: "1.0625rem", color: "#555", maxWidth: "44ch", lineHeight: "1.65" }}>
                A curated selection of chairs for offices, gaming, dining, and beyond.
              </p>
            </div>
            <Link href="/category/office-chairs" className="tsc-collections-link">
              <span>View All</span>
              <ArrowUpRight size={15} className="arrow" />
            </Link>
          </div>
        </FadeUp>

        {/* Top 2-col grid */}
        <div className="tsc-collections-top">
          {topCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/category/${cat.id}`} className="tsc-img-card">
                <div className="tsc-img-card__wrap">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    width={700}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="tsc-img-card__meta">
                  <p className="tsc-img-card__cat">{cat.count}</p>
                  <p className="tsc-img-card__title">{cat.name}</p>
                  <p style={{ fontSize: "0.9rem", color: "#777", marginTop: "0.25rem" }}>{cat.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom 3-col grid */}
        <div className="tsc-collections-bot">
          {bottomCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/category/${cat.id}`} className="tsc-img-card">
                <div className="tsc-img-card__wrap">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    width={500}
                    height={380}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="tsc-img-card__meta">
                  <p className="tsc-img-card__cat">{cat.count}</p>
                  <p className="tsc-img-card__title">{cat.name}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
