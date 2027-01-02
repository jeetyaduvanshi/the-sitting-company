"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/bulk-orders", label: "Bulk Orders" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`tsc-header ${scrolled ? "tsc-header--scrolled" : ""}`}>
      <div className="tsc-header__inner">
        {/* Logo */}
        <Link href="/" className="tsc-header__logo">
          The Sitting <span>Company</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="tsc-header__nav">
          {navLinks.map((l) => {
            const isActive =
              l.href === "/collections"
                ? pathname === "/collections" || pathname.startsWith("/category/")
                : pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`tsc-nav-link ${isActive ? "active" : ""}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link href="/bulk-orders" className="tsc-header__cta">
            <span>Contact Now</span>
            <ArrowUpRight size={14} className="tsc-header__cta-arrow" />
          </Link>
        </motion.div>

        {/* Mobile Menu Button */}
        <button
          className="tsc-header__menu-btn"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="tsc-header__mobile-nav overflow-hidden"
          >
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link href="/bulk-orders" className="tsc-mobile-cta" onClick={() => setOpen(false)}>
              Contact Now ↗
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
