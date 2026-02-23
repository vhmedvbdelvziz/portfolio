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
        light: {
          bg: "#f6f6f6",
          text: "#000000",
        },
        dark: {
          bg: "#0f0f0f",
          text: "#ffffff",
        },
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "system-ui", "-apple-system"],
      },
    },
  },
  plugins: [],
  darkMode: "class",
};

export default config;
