"use client";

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

const offers = [
  {
    num: "01",
    title: "Office & Ergonomic Chairs",
    desc: "Scientifically designed for long work hours — adaptive lumbar, 3D armrests, and weight-activated tilt mechanisms.",
  },
  {
    num: "02",
    title: "Boss & Executive Chairs",
    desc: "Premium Napa leather, polished aluminum bases — crafted to project authority and comfort in equal measure.",
  },
  {
    num: "03",
    title: "Gaming & Pro-Series Chairs",
    desc: "Full-recline bucket support, reinforced steel frames — built to outlast your longest sessions.",
  },
  {
    num: "04",
    title: "Bar Stools & Lounge Seating",
    desc: "Sleek counter-height seating for kitchens, cafes, and premium living spaces.",
  },
  {
    num: "05",
    title: "Visitor & Conference Chairs",
    desc: "Professional, stackable, and elegant — perfect for reception areas and boardrooms.",
  },
  {
    num: "06",
    title: "Bulk B2B Corporate Orders",
    desc: "Custom configurations for offices, co-working spaces, and hospitality businesses. Volume pricing available.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="tsc-section tsc-section--white">
      <div className="tsc-container">
        <FadeUp>
          <h2 className="tsc-section-title" style={{ marginBottom: "2.5rem" }}>
            What We <em>Offer</em>
          </h2>
        </FadeUp>

        <div>
          {offers.map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="tsc-numbered-item"
            >
              <span className="tsc-numbered-item__num">{item.num}</span>
              <div className="tsc-numbered-item__body">
                <span className="tsc-numbered-item__title">{item.title}</span>
                <span className="tsc-numbered-item__desc">{item.desc}</span>
              </div>
              <ArrowUpRight size={16} className="tsc-numbered-item__arrow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
