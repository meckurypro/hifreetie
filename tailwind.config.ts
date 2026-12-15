import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06231A",
        deep: "#0B3A29",
        forest: "#0F5132",
        leaf: "#1E7A47",
        gold: { DEFAULT: "#C9A24B", light: "#E8D39A", dark: "#9C7A2C" },
        champagne: "#F1E4BC",
        ivory: "#FBF7EC",
        paper: "#F4EEDC",
        charcoal: "#1B2420",
      },
      fontFamily: {
        display: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Instrument Sans Variable"', "system-ui", "sans-serif"],
      },
      maxWidth: { page: "1240px" },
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
