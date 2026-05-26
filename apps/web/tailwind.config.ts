import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "hsl(var(--color-ink) / <alpha-value>)",
        paper: "hsl(var(--color-paper) / <alpha-value>)",
        surface: "hsl(var(--color-surface) / <alpha-value>)",
        clay: "hsl(var(--color-clay) / <alpha-value>)",
        mint: "hsl(var(--color-mint) / <alpha-value>)",
        saffron: "hsl(var(--color-saffron) / <alpha-value>)",
        plum: "hsl(var(--color-plum) / <alpha-value>)",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(20,20,20,0.10)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
