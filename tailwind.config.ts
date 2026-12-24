import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "480px",
      ...defaultTheme.screens,
    },
    extend: {
      colors: {
        brand: {
          // Light cream palette (primary)
          cream:   "#faf7f2",
          "cream-alt": "#f5f0e8",
          white:   "#ffffff",
          ink:     "#111111",
          black:   "#0a0a0a",
          muted:   "#888888",
          border:  "#e8e3da",
          // Brand accent — TSC gold
          gold:    "#C9A84C",
          "gold-dark": "#b8933a",
          // Legacy tokens kept for upload/admin page
          card:    "#1A1209",
          grey:    "#9A8F84",
          divider: "#2A1F14",
        },
      },
      fontFamily: {
        jakarta: ["var(--font-jakarta)", "sans-serif"],
        dmsans:  ["var(--font-dm-sans)", "sans-serif"],
        // kept for upload page
        cormorant: ["var(--font-cormorant)", "serif"],
      },
      letterSpacing: {
        widest: "0.2em",
        wide:   "0.15em",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
        fluid:  "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
