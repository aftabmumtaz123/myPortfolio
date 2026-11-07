import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#09090F",
        panel: "#11111B",
        elevated: "#171725",
        purple: "#8B5CF6",
        lavender: "#A78BFA",
        muted: "#9292A5",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 70px rgba(139, 92, 246, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
