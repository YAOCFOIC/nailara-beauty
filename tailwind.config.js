/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F9F5EE",
        cream: "#F3ECE1",
        sand: "#E7DAC7",
        rose: "#D8B3A9",
        "rose-deep": "#B67C6E",
        blush: "#EFE0D8",
        gold: "#B08A5B",
        "gold-deep": "#84613A",
        "gold-light": "#D4B98F",
        ink: "#1E1A17",
        "ink-soft": "#3B332C",
        muted: "#6C5F52",
        chocolate: "#241C17",
        line: "rgba(30, 26, 23, 0.14)",
      },
      fontFamily: {
        display: ['"Italiana"', "serif"],
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ['"Jost"', "sans-serif"],
      },
      screens: {
        xs: "420px",
        "3xl": "1800px",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.08)", opacity: "0.85" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "spin-slow": "spinSlow 28s linear infinite",
        "pulse-soft": "pulseSoft 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
