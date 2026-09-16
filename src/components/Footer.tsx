"use client";

import Link from "next/link";
import { Phone, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="tsc-footer">
      <div className="tsc-container">
        <div className="tsc-footer__grid">
          {/* Brand */}
          <div>
            <p className="tsc-footer__brand-name">
              The Sitting <span>Company</span>
            </p>
            <p className="tsc-footer__brand-tag">
              Premium Seating Solutions — India
            </p>
            <p className="tsc-footer__brand-desc">
              Ergonomic, executive, and lifestyle chairs crafted for offices,
              homes, and hospitality. Trusted by 30,000+ customers across
              Amazon & Flipkart.
            </p>
          </div>

          {/* Collections */}
          <div>
            <p className="tsc-footer__col-title">Collections</p>
            <nav className="tsc-footer__links">
              <Link href="/category/folding-chairs">Folding Chairs</Link>
              <Link href="/category/office-chairs">Office Chairs</Link>
              <Link href="/category/boss-chairs">Boss Chairs</Link>
              <Link href="/category/ergonomic-chairs">Ergonomic Chairs</Link>
              <Link href="/category/visitor-conference">Visitor & Conference</Link>
              <Link href="/category/bar-stools">Bar Stools</Link>
              <Link href="/category/gaming-chairs">Gaming Chairs</Link>
            </nav>
          </div>

          {/* Company */}
          <div>
            <p className="tsc-footer__col-title">Company</p>
            <nav className="tsc-footer__links">
              <Link href="/#about">About Us</Link>
              <Link href="/#bulk-orders">Bulk Orders</Link>
              <Link href="/#testimonials">Reviews</Link>
              <a
                href="https://www.amazon.in/s?k=THE+SITTING+COMPANY"
                target="_blank"
                rel="noopener noreferrer"
              >
                Shop on Amazon ↗
              </a>
              <a
                href="https://www.flipkart.com/search?q=the+sitting+company"
                target="_blank"
                rel="noopener noreferrer"
              >
                Shop on Flipkart ↗
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="tsc-footer__col-title">Contact</p>
            <div className="tsc-footer__connect">
              <a href="tel:+919868705995" className="tsc-footer__connect-item">
                <Phone size={14} />
                +91 98687 05995
              </a>
              <a href="tel:+919810964905" className="tsc-footer__connect-item">
                <Phone size={14} />
                +91 98109 64905
              </a>
              <a href="tel:+917678497341" className="tsc-footer__connect-item">
                <Phone size={14} />
                +91 76784 97341
              </a>
              <span className="tsc-footer__connect-item" style={{ cursor: "default" }}>
                <MapPin size={14} />
                New Delhi, India
              </span>
              <a
                href="https://wa.me/919868705995?text=Hello%2C%20I%20am%20interested%20in%20premium%20chairs%20from%20The%20Sitting%20Company."
                target="_blank"
                rel="noopener noreferrer"
                className="tsc-footer__connect-item"
              >
                <ExternalLink size={14} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <div className="tsc-footer__bottom">
          <p className="tsc-footer__copy">
            © 2026 The Sitting Company. All rights reserved.
          </p>
          <div className="tsc-footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
