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
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        cream: {
          DEFAULT: "#FAF6F0",
          warm: "#F2E9DD",
          deep: "#E7DAC8",
        },
        ink: {
          DEFAULT: "#1C1E21",
          soft: "#2B2E33",
        },
        espresso: {
          DEFAULT: "#241914",
          muted: "#5C473B",
          light: "#8A7162",
        },
        terracotta: {
          DEFAULT: "#B83B24",
          dark: "#922C19",
        },
        amber: {
          DEFAULT: "#F2B84B",
          deep: "#C88A1E",
        },
        botanical: {
          DEFAULT: "#1E6B38",
          light: "#E8F3EC",
        },
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-6px) rotate(1.5deg)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        "float-slow": "floatSlow 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
