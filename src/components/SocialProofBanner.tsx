"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";

const FadeUp = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export default function SocialProofBanner() {
  return (
    <>
      {/* ── Pre-Footer Dark CTA ── */}
      <section id="bulk-orders" className="tsc-prefooter">
        <div className="tsc-container">
          <FadeUp>
            <h2 className="tsc-prefooter__title">
              Furnish Your Office<br />in Bulk?
            </h2>
            <p className="tsc-prefooter__sub">
              Custom configurations, volume pricing, and dedicated support for
              offices, hotels, and co-working spaces across India.
            </p>
            <div style={{ display: "flex", justifyContent: "center", marginTop: "1.75rem" }}>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link href="tel:+919868705995" className="tsc-btn tsc-btn--primary">
                  <span>Talk to Us Now</span>
                  <ArrowUpRight size={16} />
                </Link>
              </motion.div>
            </div>
            <div className="tsc-prefooter__links">
              <a href="tel:+919868705995" className="tsc-prefooter__link">
                <Phone size={15} />
                <span>+91 98687 05995</span>
              </a>
              <a href="tel:+919810964905" className="tsc-prefooter__link">
                <Phone size={15} />
                <span>+91 98109 64905</span>
              </a>
              <a
                href="https://wa.me/919868705995?text=Hello%2C%20I%20am%20interested%20in%20bulk%20seating%20from%20The%20Sitting%20Company."
                target="_blank"
                rel="noopener noreferrer"
                className="tsc-prefooter__link"
              >
                <Mail size={15} />
                <span>WhatsApp Enquiry</span>
              </a>
              <span className="tsc-prefooter__link" style={{ cursor: "default" }}>
                <MapPin size={15} />
                <span>New Delhi, India</span>
              </span>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
