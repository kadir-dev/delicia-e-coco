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
          DEFAULT: "#FBF7F2",
          warm: "#F5ECE1",
          deep: "#EBE0D2",
        },
        sand: {
          DEFAULT: "#F3EAE0",
          dark: "#E5D5C3",
          accent: "#D4BEA7",
        },
        terracotta: {
          DEFAULT: "#B83B24",
          light: "#D15238",
          dark: "#8F2A17",
        },
        sun: {
          DEFAULT: "#F2B84B",
          light: "#F9D47E",
          dark: "#C98A22",
        },
        botanical: {
          DEFAULT: "#1E6B38",
          dark: "#144926",
        },
        charcoal: {
          DEFAULT: "#1B1C20",
          deep: "#121316",
        },
        espresso: {
          DEFAULT: "#1E140E",
          muted: "#5A4232",
          light: "#85654E",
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
        marquee: "marquee 32s linear infinite",
        "float-slow": "floatSlow 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
