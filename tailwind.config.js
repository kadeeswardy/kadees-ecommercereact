/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      maxWidth: {
        container: "1440px",
      },
      screens: {
        xs: "320px",
        sm: "375px",
        sml: "500px",
        md: "667px",
        mdl: "768px",
        lg: "960px",
        lgl: "1024px",
        xl: "1280px",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        display: ["Georgia", "serif"],
      },
      colors: {
        paper: "#f4f1e9",
        ink: "#191a17",
        muted: "#77786f",
        signal: "#e34d2e",
        primeColor: "#191a17",
        lightText: "#77786f",
        cyan: {
          50: "#ecf9ff",
          100: "#d9f3ff",
          300: "#9fe5ff",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
        },
      },
      boxShadow: {
        soft: "0 18px 50px -30px rgba(25,26,23,.35)",
      },
      borderRadius: { editorial: "1.25rem" },
    },
  },
  plugins: [require("tailwind-scrollbar")],
};
