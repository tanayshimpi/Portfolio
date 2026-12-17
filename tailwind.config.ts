import type { Config } from "tailwindcss";

/**
 * Tailwind CSS v4 uses `@theme inline` in `src/app/globals.css` as the primary
 * token source. This config mirrors content paths and token names for tooling.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/sections/**/*.{js,ts,jsx,tsx}",
    "./src/content/**/*.{js,ts,jsx,tsx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        background: "#060507",
        surface: "#0D0B10",
        foreground: "#F2EEE8",
        muted: "#A39EA8",
        subtle: "#6E6974",
        accent: "#C9A0F0",
        coral: "#FF5C5C",
      },
    },
  },
  plugins: [],
};

export default config;
