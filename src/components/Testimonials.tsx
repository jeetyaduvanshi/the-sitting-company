"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Review {
  stars: number;
  text: string;
  name: string;
  city: string;
}

const reviews: Review[] = [
  {
    stars: 5,
    text: "The Sovereign Lounge is the centrepiece of our home. It's not just a chair — it's a sculpture of pure comfort. Absolutely stellar workmanship.",
    name: "Aarav Sharma",
    city: "Mumbai",
  },
  {
    stars: 5,
    text: "Ordered 150 custom ergonomic chairs for our Bengaluru HQ. The quality is exceptional, delivery was seamless, and the team was incredibly responsive.",
    name: "Priyan Singh",
    city: "Bengaluru",
  },
  {
    stars: 5,
    text: "The orthopedic lumbar alignment on the Aeron Pro completely relieved my workspace posture fatigue. An investment that pays off every single day.",
    name: "Ananya Das",
    city: "New Delhi",
  },
];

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

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="tsc-section tsc-section--white">
      <div className="tsc-container">
        {/* Header */}
        <FadeUp>
          <div style={{ marginBottom: "3.5rem" }}>
            <span
              className="tsc-label tsc-label--amber"
              style={{ display: "block", marginBottom: "0.75rem" }}
            >
              Testimonials
            </span>
            <h2 className="tsc-section-title">
              What Customers <em>Say</em>
            </h2>
          </div>
        </FadeUp>

        {/* Desktop: 3-col grid */}
        <div className="tsc-testimonials-grid hidden-mobile">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="tsc-testimonial"
            >
              <div>
                <div className="tsc-testimonial__stars">
                  {Array.from({ length: review.stars }).map((_, j) => (
                    <span key={j}>★</span>
                  ))}
                </div>
                <p className="tsc-testimonial__quote">&ldquo;{review.text}&rdquo;</p>
              </div>
              <div>
                <div className="tsc-testimonial__divider" />
                <p className="tsc-testimonial__name">{review.name}</p>
                <p className="tsc-testimonial__city">{review.city}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Animated carousel */}
        <div className="show-mobile" style={{ position: "relative", minHeight: "280px" }}>
          <div style={{ overflow: "hidden", position: "relative", height: "260px" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="tsc-testimonial"
                style={{ position: "absolute", inset: 0, height: "100%" }}
              >
                <div>
                  <div className="tsc-testimonial__stars">
                    {Array.from({ length: reviews[activeIndex].stars }).map((_, j) => (
                      <span key={j}>★</span>
                    ))}
                  </div>
                  <p className="tsc-testimonial__quote">&ldquo;{reviews[activeIndex].text}&rdquo;</p>
                </div>
                <div>
                  <div className="tsc-testimonial__divider" />
                  <p className="tsc-testimonial__name">{reviews[activeIndex].name}</p>
                  <p className="tsc-testimonial__city">{reviews[activeIndex].city}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: "0.6rem", marginTop: "1.5rem" }}>
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                style={{
                  height: "8px",
                  borderRadius: "9999px",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  background: activeIndex === i ? "var(--amber)" : "var(--border)",
                  width: activeIndex === i ? "24px" : "8px",
                }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .hidden-mobile { display: grid; }
        .show-mobile { display: none; }
        @media (max-width: 600px) {
          .hidden-mobile { display: none; }
          .show-mobile { display: block; }
        }
      `}</style>
    </section>
  );
}
