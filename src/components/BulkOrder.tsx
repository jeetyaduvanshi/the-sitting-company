"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Phone, ArrowUpRight, MessageCircle } from "lucide-react";
import { trackWhatsAppClick } from "@/lib/metaPixel";
import { trackGoogleAdsLeadConversion } from "@/lib/googleAds";

const benefits = [
  "Minimum Order: 6+ Chairs",
  "Custom Requirements Accepted",
  "PAN India Delivery Available",
  "Dedicated Account Support",
];

const BULK_WHATSAPP_URL =
  "https://wa.me/919718375640?text=Hello%2C%20I%20am%20interested%20in%20bulk%20%2F%20wholesale%20orders%20(6%2B%20chairs)%20from%20The%20Sitting%20Company.%20Please%20share%20best%20rates.";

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
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 90% 80%, rgba(0,0,0,0.15) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Side: Business Info */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start pt-2 sm:pt-4"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-block px-4 py-1.5 rounded-md bg-[#140E0A] text-[#E6C76E] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] shadow-md">
              Min. 6+ Chairs
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#2A1F14]">
              Commercial &amp; Contract
            </span>
          </div>

          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#140E0A] leading-[1.04] mb-6"
            style={{ fontFamily: "var(--font-jakarta)" }}
          >
            BULK ORDERS <br className="hidden sm:inline" />
            <span className="text-[#2A1F14]/85 text-3xl sm:text-4xl lg:text-5xl">
              FOR YOUR BUSINESS
            </span>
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

        {/* Right Side: Direct WhatsApp & Call Panel (No Form Friction) */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#140E07] text-[#FAF7F2] p-6 sm:p-8 md:p-10 rounded-xl shadow-2xl border border-[#C9A84C]/25 relative w-full min-w-0"
        >
          <div className="mb-6 pb-4 border-b border-[#C9A84C]/25">
            <span className="inline-block px-3 py-1 mb-2.5 rounded bg-[#C9A84C]/15 border border-[#C9A84C]/40 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E6C76E]">
              Min. 6 Chairs · Best Wholesale Price
            </span>
            <h3
              className="text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.04em] text-[#E6C76E] leading-tight"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Direct Bulk Contact
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
              No form needed — message or call us directly for instant wholesale pricing.
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            {/* Primary WhatsApp CTA */}
            <Link
              href={BULK_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick();
                trackGoogleAdsLeadConversion(1.0);
              }}
              className="w-full py-4 px-5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-lg transition-all shadow-lg flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-6 h-6 flex-shrink-0">
                  <Image
                    src="/images/whatsapp_logo.webp"
                    alt="WhatsApp"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="block text-sm sm:text-base font-extrabold uppercase tracking-wider leading-tight">
                    WhatsApp for Quote
                  </span>
                  <span className="block text-[11px] font-medium text-white/90">
                    +91 97183 75640 · Instant Reply
                  </span>
                </div>
              </div>
              <ArrowUpRight
                size={20}
                className="flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>

            {/* Primary Call CTA */}
            <a
              href="tel:+919718375640"
              onClick={() => trackGoogleAdsLeadConversion(1.0)}
              className="w-full py-4 px-5 bg-[#FAF7F2] hover:bg-[#E6C76E] text-[#140E0A] rounded-lg transition-all shadow-md flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#140E0A] text-[#E6C76E] flex items-center justify-center flex-shrink-0">
                  <Phone size={16} />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-600 leading-none mb-1">
                    Call Sales · Primary
                  </span>
                  <span className="block text-base sm:text-lg font-extrabold tracking-tight leading-none">
                    +91 97183 75640
                  </span>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>

            {/* Secondary Call CTA */}
            <a
              href="tel:+919868705995"
              onClick={() => trackGoogleAdsLeadConversion(1.0)}
              className="w-full py-3.5 px-5 bg-[#1D150B] hover:bg-[#2A1F14] border border-[#C9A84C]/30 hover:border-[#C9A84C] text-[#FAF7F2] rounded-lg transition-all flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C9A84C]/15 text-[#E6C76E] flex items-center justify-center flex-shrink-0">
                  <Phone size={14} />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 leading-none mb-1">
                    Alternate Line
                  </span>
                  <span className="block text-sm sm:text-base font-bold tracking-tight leading-none">
                    +91 98687 05995
                  </span>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#E6C76E] flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-[11px] font-semibold text-stone-400 text-center">
            <MessageCircle size={13} className="text-[#C9A84C] flex-shrink-0" />
            <span>Instant Wholesale Quote · PAN India Delivery · GST Billing</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
