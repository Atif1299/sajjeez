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
          yellow: "#fd0",
          red: "#ed1b1f",
          "deep-red-hover": "#ba0004",
          "deep-red-strip": "#7a2314",
          charcoal: "#2a1d0d",
          "near-black": "#120e0a",
          orange: "#f50",
          gold: "#c79a5d",
          cream: "#fffbf5",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "sans-serif"],
        display: ["var(--font-outfit)", "sans-serif"],
        baloo: ["var(--font-baloo)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
