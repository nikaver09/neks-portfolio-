/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        tech: ["'Oxanium'", "sans-serif"],
        display: ["'Oxanium'", "'Bricolage Grotesque'", "'Bebas Neue'", "sans-serif"],
        heading: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "'Courier New'", "monospace"],
      },
      colors: {
        ink: "rgb(var(--background-rgb) / <alpha-value>)",
        surface: "rgb(var(--background-rgb) / <alpha-value>)",
        card: {
          DEFAULT: "rgb(var(--card-rgb) / <alpha-value>)",
          foreground: "rgb(var(--foreground-rgb) / <alpha-value>)",
        },
        background: "rgb(var(--background-rgb) / <alpha-value>)",
        foreground: "rgb(var(--foreground-rgb) / <alpha-value>)",
        muted: {
          DEFAULT: "rgb(var(--muted-bg-rgb) / <alpha-value>)",
          foreground: "rgb(var(--muted-fg-rgb) / <alpha-value>)",
        },
        border: "rgb(var(--foreground-rgb) / 0.16)",
        input: "rgb(var(--foreground-rgb) / 0.28)",
        ring: "rgb(var(--accent-rgb) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          foreground: "rgb(var(--background-rgb) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--card-rgb) / <alpha-value>)",
          foreground: "rgb(var(--foreground-rgb) / <alpha-value>)",
        },
        destructive: { DEFAULT: "#E49A91", foreground: "#282C34" },
        accent: {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          foreground: "rgb(var(--background-rgb) / <alpha-value>)",
        },
        acid: "rgb(var(--accent-rgb) / <alpha-value>)",
        accentLime: "rgb(var(--accent-rgb) / <alpha-value>)",
        accent2: "var(--surface-hover)",
        ghost: "rgb(var(--muted-fg-rgb) / <alpha-value>)",
        snow: "rgb(var(--foreground-rgb) / <alpha-value>)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 15s linear infinite",
        marquee: "marquee 18s linear infinite",
        "marquee-left": "marquee-left var(--marquee-duration) linear var(--marquee-loop-count)",
        "marquee-right": "marquee-right var(--marquee-duration) linear var(--marquee-loop-count)",
        "marquee-left-rtl": "marquee-left-rtl var(--marquee-duration) linear var(--marquee-loop-count)",
        "marquee-right-rtl": "marquee-right-rtl var(--marquee-duration) linear var(--marquee-loop-count)",
        "marquee-up": "marquee-up var(--marquee-duration) linear var(--marquee-loop-count)",
        "marquee-down": "marquee-down var(--marquee-duration) linear var(--marquee-loop-count)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(30px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-left": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(calc(-100% - var(--marquee-gap)))" },
        },
        "marquee-right": {
          "0%": { transform: "translateX(calc(-100% - var(--marquee-gap)))" },
          "100%": { transform: "translateX(0%)" },
        },
        "marquee-up": {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(calc(-100% - var(--marquee-gap)))" },
        },
        "marquee-down": {
          "0%": { transform: "translateY(calc(-100% - var(--marquee-gap)))" },
          "100%": { transform: "translateY(0%)" },
        },
        "marquee-left-rtl": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(calc(100% + var(--marquee-gap)))" },
        },
        "marquee-right-rtl": {
          "0%": { transform: "translateX(calc(100% + var(--marquee-gap)))" },
          "100%": { transform: "translateX(0%)" },
        },
      },
    },
  },
  plugins: [],
};
