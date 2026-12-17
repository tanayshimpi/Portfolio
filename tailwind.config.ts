import type { Config } from "tailwindcss";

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
        background: "#080B12",
        surface: "#101522",
        foreground: "#F5F7FA",
        muted: "#929BAA",
        subtle: "#647084",
        cyan: "#00E5FF",
        violet: "#8B5CF6",
        amber: "#FFB547",
        accent: "#00E5FF",
        coral: "#FF5C5C",
      },
    },
  },
  plugins: [],
};

export default config;
