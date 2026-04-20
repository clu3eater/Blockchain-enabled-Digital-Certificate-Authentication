/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        /** GRADMINT — Royal Purple primary */
        brand: {
          50:  "#f5f3ff",
          100: "#ece8fd",
          200: "#ddd4fc",
          300: "#c4b4fa",
          400: "#a389f6",
          500: "#6045F4",
          600: "#5538e8",
          700: "#4a2fd4",
          800: "#3d26b0",
          900: "#321f8a",
          950: "#1e1047",
        },
        /** Neon Mint accent */
        mint: {
          50:  "#edfcf9",
          100: "#d4f7f1",
          200: "#a8efe3",
          300: "#6ee4d4",
          400: "#53E6D4",
          500: "#53E6D4",
          600: "#3dd4c0",
          700: "#2bb8a5",
          800: "#259688",
          900: "#237a70",
        },
        /** Surfaces */
        surface: {
          light:  "#EBEBED",
          carbon: "#0F1417",
        },
      },
      fontFamily: {
        display: ["Syne", "ui-sans-serif", "system-ui", "sans-serif"],
        sans:    ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card:      "0 1px 2px rgb(15 20 23 / 0.06), 0 8px 24px rgb(15 20 23 / 0.08)",
        "card-dark":"0 1px 2px rgb(0 0 0 / 0.25), 0 8px 24px rgb(0 0 0 / 0.35)",
      },
    },
  },
  plugins: [],
};
