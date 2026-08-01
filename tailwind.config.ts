import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          950: "#241344",
          900: "#2f1a57",
          800: "#3d2270",
        },
        ochre: {
          500: "#7c3aed",
          600: "#6d28d9",
          400: "#a78bfa",
        },
        cream: "#f7f5fb",
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
