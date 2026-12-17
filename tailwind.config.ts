import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#052A1D",
        deep: "#083526",
        forest: "#0E4A33",
        leaf: "#2C7A50",
        gold: { DEFAULT: "#C2A05A", light: "#E6D3A3", dark: "#7C5F22" },
        champagne: "#E9EFE8",
        ivory: "#FCFDFB",
        paper: "#F2F5F0",
        charcoal: "#23302A",
      },
      fontFamily: {
        display: ['"Hifreety Display"', "Georgia", "serif"],
        sans: ['"DM Sans Variable"', '"Mulish Variable"', "system-ui", "sans-serif"],
      },
      maxWidth: { page: "1200px" },
      keyframes: {
        draw: { from: { strokeDashoffset: "1" }, to: { strokeDashoffset: "0" } },
        rise: { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        pop: { "0%": { transform: "scale(.9)" }, "60%": { transform: "scale(1.06)" }, "100%": { transform: "scale(1)" } },
      },
      animation: {
        draw: "draw 2.6s cubic-bezier(.22,.8,.2,1) .2s both",
        draw2: "draw 3s cubic-bezier(.22,.8,.2,1) .5s both",
        rise: "rise .9s cubic-bezier(.2,.7,.2,1) both",
        pop: "pop .35s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
