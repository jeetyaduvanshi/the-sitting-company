"use client";

const items = [
  "AMAZON",
  "FLIPKART",
  "OFFICE CHAIRS",
  "E-COMMERCE CATALOGUE",
  "ERGONOMIC SEATING",
  "PRODUCT CONTENT",
  "BULK B2B ORDERS",
  "BOSS CHAIRS",
  "MARKETPLACE LISTING",
  "VISITOR CHAIRS",
  "DIRECT TO CONSUMER",
  "BAR STOOLS",
];

export default function Marquee() {
  // Render two identical copies of items for seamless infinite -50% translateX loop
  const tickerItems = [...items, ...items];

  return (
    <section className="tsc-ticker-section" aria-hidden="true">
      {/* Centered Focus Label */}
      <div className="tsc-ticker-label">
        Marketplaces & Focus Areas
      </div>

      {/* Ticker Viewport with edge gradient fading mask */}
      <div className="tsc-ticker-viewport">
        <div className="tsc-ticker-track">
          {tickerItems.map((item, i) => (
            <span className="tsc-ticker-item" key={i}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
