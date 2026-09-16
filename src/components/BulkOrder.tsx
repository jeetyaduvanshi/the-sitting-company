"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { trackWhatsAppClick } from "@/lib/metaPixel";

const benefits = [
  "Minimum Order: 10+ Chairs",
  "Custom Requirements Accepted",
  "PAN India Delivery Available",
  "Dedicated Account Support",
];

export default function BulkOrder() {
  return (
    <section
      id="bulk-orders"
      className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #D4B359 0%, #C49E3D 50%, #B38C2E 100%)",
        color: "#140E0A",
      }}
    >
      {/* Subtle background ambient overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: "radial-gradient(circle at 10% 20%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 90% 80%, rgba(0,0,0,0.15) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start relative z-10">
        {/* Left Side: Business Info */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start pt-2 sm:pt-4"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#2A1F14] mb-3 inline-block">
            Commercial &amp; Contract
          </span>

          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#140E0A] leading-[1.04] mb-6"
            style={{ fontFamily: "var(--font-jakarta)" }}
          >
            CHAIRS FOR <br className="hidden sm:inline" />
            YOUR BUSINESS
          </h2>

          <p className="text-sm sm:text-base text-[#241A12] max-w-xl leading-relaxed mb-8 font-medium">
            Hotels, offices, institutes &amp; event companies — we supply premium chairs in bulk
            across India with bespoke customization options and wholesale contract pricing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#140E0A] text-[#C9A84C] flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="text-sm font-bold text-[#140E0A]">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Enquiry Form Panel */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#140E07] text-[#FAF7F2] p-6 sm:p-8 md:p-10 rounded-xl shadow-2xl border border-[#C9A84C]/20 relative w-full min-w-0"
        >
          <EnquiryForm />
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ENQUIRY FORM COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
function EnquiryForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    quantity: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct the WhatsApp message text
    const messageText =
      `*New Bulk Order Enquiry*\n` +
      `─────────────────────────\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📧 *Email:* ${formData.email}\n` +
      `📞 *Phone / WhatsApp:* ${formData.phone}\n` +
      `📦 *Est. Quantity:* ${formData.quantity}\n` +
      `📝 *Requirements:* ${formData.message.trim() || "None"}`;

    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/919868705995?text=${encodedText}`;

    // Track Meta pixel click event
    trackWhatsAppClick();

    // Open WhatsApp in new tab
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", phone: "", quantity: "", message: "" });
    }, 5000);
  };

  if (formSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/40 text-[#C9A84C] flex items-center justify-center mb-5 animate-bounce">
          <CheckCircle2 size={32} />
        </div>
        <h3
          className="text-2xl font-extrabold text-[#FAF7F2] mb-2"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          Enquiry Received
        </h3>
        <p className="text-xs text-stone-400 max-w-xs leading-relaxed">
          Thank you for reaching out! Opening WhatsApp... Our corporate account manager will contact you within 2 business hours.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-w-0">
      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A84C] block mb-5">
        REQUEST A BULK ORDER
      </span>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">
              Your Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Rahul Sharma"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-[#1D150B] border border-[#2D2115] focus:border-[#C9A84C] text-[#FAF7F2] placeholder:text-stone-600 focus:outline-none px-3.5 py-2.5 rounded text-xs w-full transition-colors"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">
              Corporate Email *
            </label>
            <input
              type="email"
              placeholder="name@company.com"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-[#1D150B] border border-[#2D2115] focus:border-[#C9A84C] text-[#FAF7F2] placeholder:text-stone-600 focus:outline-none px-3.5 py-2.5 rounded text-xs w-full transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="bg-[#1D150B] border border-[#2D2115] focus:border-[#C9A84C] text-[#FAF7F2] placeholder:text-stone-600 focus:outline-none px-3.5 py-2.5 rounded text-xs w-full transition-colors"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">
              Est. Quantity * (Min: 10)
            </label>
            <input
              type="number"
              placeholder="10"
              required
              min="10"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              className="bg-[#1D150B] border border-[#2D2115] focus:border-[#C9A84C] text-[#FAF7F2] placeholder:text-stone-600 focus:outline-none px-3.5 py-2.5 rounded text-xs w-full transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">
            Special Requirements (Dimensions, custom branding, colors)
          </label>
          <textarea
            placeholder="Tell us about the project, design preference, delivery timeline..."
            rows={2}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="bg-[#1D150B] border border-[#2D2115] focus:border-[#C9A84C] text-[#FAF7F2] placeholder:text-stone-600 focus:outline-none px-3.5 py-2.5 rounded text-xs w-full resize-none leading-relaxed transition-colors"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-[#FAF7F2] hover:bg-[#C9A84C] text-[#140E0A] font-extrabold uppercase tracking-[0.16em] text-xs rounded transition-all shadow-md mt-1 flex items-center justify-center gap-2 group"
        >
          <span>SUBMIT ENQUIRY</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </form>

      {/* Direct Contact Alternatives */}
      <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col items-start w-full sm:w-auto">
          <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
            <Phone size={10} className="text-[#C9A84C]" />
            OR CALL US DIRECTLY
          </span>
          <div className="flex flex-col gap-1 w-full">
            <Link
              href="tel:+919868705995"
              className="text-xs font-bold text-[#FAF7F2] hover:text-[#C9A84C] transition-colors"
            >
              +91 98687 05995
            </Link>
            <Link
              href="tel:+919810964905"
              className="text-xs font-bold text-[#FAF7F2] hover:text-[#C9A84C] transition-colors"
            >
              +91 98109 64905
            </Link>
            <Link
              href="tel:+917678497341"
              className="text-xs font-bold text-[#FAF7F2] hover:text-[#C9A84C] transition-colors"
            >
              +91 76784 97341
            </Link>
          </div>
        </div>

        <Link
          href="https://wa.me/919868705995?text=Hello%2C%20I%20am%20interested%20in%20making%20a%20bulk%20enquiry%20with%20The%20Sitting%20Company."
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackWhatsAppClick}
          className="py-2.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white uppercase tracking-wider text-[11px] font-bold transition-all flex items-center gap-2 rounded shadow-md"
        >
          <div className="relative w-4 h-4">
            <Image
              src="/images/whatsapp_logo.webp"
              alt="WhatsApp Logo"
              fill
              className="object-contain"
            />
          </div>
          <span>WHATSAPP</span>
        </Link>
      </div>
    </div>
  );
}
