import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors (Oxfam-inspired Green)
        "oxfam-green": "#61A534",
        "deep-green": "#3D7E2C",
        "light-green": "#A8D884",
        "mint-green": "#D4EFC5",

        // Analytics Card Colors
        "card-blue": "#2563EB",
        "card-purple": "#7C3AED",
        "card-orange": "#F97316",
        "card-pink": "#EC4899",
        "card-teal": "#14B8A6",
        "card-indigo": "#6366F1",
        "card-amber": "#F59E0B",
        "card-cyan": "#06B6D4",

        // Status Colors
        success: "#10B981",
        warning: "#FBBF24",
        error: "#EF4444",
        info: "#3B82F6",

        // Neutral Colors
        dark: "#1F2937",
        "gray-dark": "#374151",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Courier New", "monospace"],
      },
      scale: {
        "102": "1.02",
      },
    },
  },
  plugins: [],
};

export default config;
