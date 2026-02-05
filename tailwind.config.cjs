/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"] ,
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          50: "#fdf8f2",
          100: "#f6efe6",
          200: "#efe6db",
          300: "#e7dccf",
          400: "#c9b39b",
          500: "#b08b5a",
          700: "#5f452d",
          900: "#2f251c",
        },
      },
      boxShadow: {
        glow: "0 30px 80px rgba(20, 12, 2, 0.12)",
      },
      borderRadius: {
        xl2: "20px",
      },
    },
  },
  plugins: [],
};
