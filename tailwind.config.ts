import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        ink: {
          950: "#0B1120",
          900: "#0F172A",
          700: "#334155",
          500: "#64748B",
        },
        surface: {
          50: "#FAFAFA",
          100: "#F4F5F7",
          200: "#E5E7EB",
        },
      },
    },
  },
  plugins: [],
};

export default config;
