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
        matcha: {
          DEFAULT: "#8CB369",
          light: "#A8D08D",
          dark: "#6B9650",
          50: "#F4F8F0",
          100: "#E8F1E1",
          200: "#D1E3C3",
          300: "#BAD5A5",
          400: "#A3C787",
          500: "#8CB369",
          600: "#7AA356",
          700: "#5F7F43",
          800: "#455B31",
          900: "#2A371E",
        },
        dark: {
          DEFAULT: "#0a0a0a",
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "matcha-gradient": "linear-gradient(135deg, #8CB369 0%, #6B9650 100%)",
        "dark-gradient": "linear-gradient(135deg, #0a0a0a 0%, #262626 100%)",
      },
      boxShadow: {
        "matcha": "0 10px 40px -10px rgba(140, 179, 105, 0.4)",
        "matcha-lg": "0 20px 60px -15px rgba(140, 179, 105, 0.5)",
        "dark": "0 10px 40px -10px rgba(0, 0, 0, 0.3)",
        "glass": "0 8px 32px 0 rgba(31, 38, 135, 0.1)",
      },
    },
  },
  plugins: [],
};
export default config;

