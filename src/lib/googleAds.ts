/**
 * Google Ads conversion tracking helper.
 *
 * Safely no-ops during SSR or when gtag has not loaded (e.g. ad blocker).
 */

import { GOOGLE_ADS_LEAD_SEND_TO } from "@/components/GoogleTag";

export function trackGoogleAdsLeadConversion(value = 1.0): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", "conversion", {
    send_to: GOOGLE_ADS_LEAD_SEND_TO,
    value,
    currency: "INR",
  });
}
