/**
 * Meta Pixel utility — safe client-side event helpers.
 *
 * All functions silently no-op when:
 *   - called during SSR (window is undefined)
 *   - fbq has not yet loaded (window.fbq is not a function)
 *
 * Do NOT call fbq('init') here — the Pixel is already initialised in
 * MetaPixel.tsx via next/script. These helpers only fire track events.
 */

type FbqParams = Record<string, unknown>;

/** Internal safe wrapper around window.fbq */
function safeFbq(
  command: "track" | "trackCustom",
  event: string,
  params?: FbqParams
): void {
  if (
    typeof window === "undefined" ||
    typeof window.fbq !== "function"
  ) {
    return;
  }
  if (params) {
    window.fbq(command, event, params);
  } else {
    window.fbq(command, event);
  }
}

// ─── Standard Events ──────────────────────────────────────────────────────────

/**
 * Fire when a visitor views a category/collection listing page.
 * Uses content_type 'product_group' because this is a collection page,
 * not an individual product detail page.
 */
export function trackViewContent(categoryName: string): void {
  safeFbq("track", "ViewContent", {
    content_type: "product_group",
    content_name: categoryName,
  });
}

/**
 * Fire after the backend confirms a successful callback/enquiry submission.
 * Do NOT fire this on button click — only fire when res.ok is true.
 */
export function trackLead(): void {
  safeFbq("track", "Lead");
}

// ─── Custom Events ────────────────────────────────────────────────────────────

/**
 * Fire when a user clicks the Amazon outbound link for a product.
 * NOTE: Do NOT use the Purchase event — the sale happens on Amazon, not here.
 */
export function trackAmazonClick(productId: string, productName: string): void {
  safeFbq("trackCustom", "AmazonClick", {
    content_type: "product",
    content_ids: [productId],
    content_name: productName,
  });
}

/**
 * Fire when a user clicks the Flipkart outbound link for a product.
 * NOTE: Do NOT use the Purchase event — the sale happens on Flipkart, not here.
 */
export function trackFlipkartClick(productId: string, productName: string): void {
  safeFbq("trackCustom", "FlipkartClick", {
    content_type: "product",
    content_ids: [productId],
    content_name: productName,
  });
}

/**
 * Fire when a user clicks any WhatsApp button/link on the site.
 */
export function trackWhatsAppClick(): void {
  safeFbq("trackCustom", "WhatsAppClick", {
    content_type: "contact",
  });
}
