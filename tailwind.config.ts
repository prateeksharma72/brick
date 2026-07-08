import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#090807",
        charcoal: "#14110f",
        soot: "#1f1a17",
        clay: "#a94625",
        ember: "#ef7c32",
        copper: "#c17745",
        dust: "#b79a7c",
        sand: "#dcc8ac",
        concrete: "#77706b",
        bone: "#f3eadc"
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial", "sans-serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        ember: "0 0 60px rgba(239, 124, 50, 0.24)",
        glass: "inset 0 1px 0 rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.28)"
      }
    }
  },
  plugins: []
};

export default config;
