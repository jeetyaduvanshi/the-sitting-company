"use client";

import Image from "next/image";
import { motion } from "framer-motion";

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

const stats = [
  { value: "30,000+", label: "Happy Customers" },
  { value: "7+", label: "Years of Craftsmanship" },
  { value: "150+", label: "Products Available" },
  { value: "4.6★", label: "Average Rating" },
];

export default function AboutStrip() {
  return (
    <section id="about" className="tsc-section tsc-section--cream">
      <div className="tsc-container">
        <div className="tsc-feature__inner">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="tsc-feature__img-wrap"
          >
            <Image
              src="/images/about_lifestyle.webp"
              alt="The Sitting Company showroom"
              width={700}
              height={700}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Right: Content */}
          <FadeUp delay={0.2}>
            <span className="tsc-feature__label">Our Story</span>
            <h2 className="tsc-feature__title">
              Crafting Comfort<br />Since Day One
            </h2>
            <p className="tsc-feature__body">
              The Sitting Company was founded on a simple belief — that a great chair
              can change how you work, live, and feel. We obsess over every detail: the
              foam density, the lumbar curve, the fabric finish. Every product we sell
              is something we would sit in ourselves.
            </p>
            <p className="tsc-feature__body" style={{ marginTop: "-0.75rem" }}>
              From our workshop in New Delhi, we supply offices, homes, hotels and
              co-working spaces across India — always at transparent prices, with
              zero compromise on quality.
            </p>

            {/* Stats row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1.5rem",
                marginTop: "2rem",
                paddingTop: "2rem",
                borderTop: "1px solid var(--border)",
              }}
            >
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                >
                  <p
                    style={{
                      fontSize: "1.875rem",
                      fontWeight: 800,
                      letterSpacing: "-0.025em",
                      color: "var(--ink)",
                      lineHeight: 1,
                    }}
                  >
                    {s.value}
                  </p>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--muted)",
                      marginTop: "0.35rem",
                    }}
                  >
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
