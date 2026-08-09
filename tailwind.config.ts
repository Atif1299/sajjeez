import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#FFDD00",
          red: "#ED1B1F",
          "deep-red-hover": "#BA0004",
          "deep-red-strip": "#7A2314",
          charcoal: "#2A1D0D",
          "near-black": "#120E0A",
          orange: "#FF5500",
          gold: "#C79A5D",
          cream: "#FFFBF5",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "sans-serif"],
        display: ["var(--font-baloo)", "var(--font-outfit)", "sans-serif"],
        baloo: ["var(--font-baloo)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
