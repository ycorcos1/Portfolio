/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: "#0B0F14", soft: "#0F1730" },
        brand: { DEFAULT: "#7C9EFF", fg: "#0B1226" },
        accent: { DEFAULT: "#22D3EE" },
        text: { DEFAULT: "#D6DEEA", muted: "#8A93A6" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,.35)",
        glow: "0 0 0 6px rgba(124,158,255,.15)",
      },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
