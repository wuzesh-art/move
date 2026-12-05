import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: "#0EA5B7",
          blue: "#2563EB",
        },
        ink: "#0B1220",
        muted: "#475569",
        surface: "#F8FAFC",
        line: "#E2E8F0",
      },
      fontSize: {
        "3xl": ["32px", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        "5xl": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
    },
  },
  plugins: [],
};

export default config;
