"use client";

import Image from "next/image";
import Link from "next/link";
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

export default function Hero() {
  return (
    <section className="tsc-hero">
      <div className="tsc-container">
        <div className="tsc-hero__inner">
          {/* ── Left: Text Content ── */}
          <FadeUp delay={0.05}>
            <span className="tsc-hero__label">Premium Seating — India</span>

            <h1 className="tsc-hero__title">
              Chairs Built for<br />
              <em>Every Space,</em><br />
              Every Purpose.
            </h1>

            <p className="tsc-hero__desc">
              From executive boardrooms to home studios — The Sitting Company
              crafts ergonomic, premium seating trusted by 30,000+ customers across
              Amazon & Flipkart.
            </p>

            <div className="tsc-hero__btns">
              <Link href="/#collections" className="tsc-btn tsc-btn--primary">
                <span>Browse Collections</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link href="/#bulk-orders" className="tsc-btn tsc-btn--outline">
                Bulk Order Enquiry
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="tsc-hero__trust">
              <span className="tsc-hero__trust-label">Trusted on</span>
              <span className="tsc-hero__trust-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4h16v16H4V4z" fill="#FF9900" />
                  <path d="M8 9h8M8 12h5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Amazon · 19,000+ Reviews
              </span>
              <span className="tsc-hero__trust-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <rect width="24" height="24" rx="3" fill="#2874F0"/>
                  <path d="M7 8l5 8 5-8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Flipkart · 11,500+ Reviews
              </span>
            </div>
          </FadeUp>

          {/* ── Right: Editorial Image Grid ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="tsc-hero__imgs"
          >
            <div className="tsc-hero__img-tall">
              <Image
                src="/images/sovereign_lounge.webp"
                alt="Sovereign Lounge Chair"
                width={600}
                height={800}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="tsc-hero__img-sm">
              <Image
                src="/images/monarch_executive.webp"
                alt="Monarch Executive Chair"
                width={400}
                height={400}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="tsc-hero__img-sm">
              <Image
                src="/images/bar_stool.webp"
                alt="Premium Bar Stool"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
