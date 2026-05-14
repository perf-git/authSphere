/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Segoe UI", "Inter", "Roboto", "Arial", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#05060a",
          900: "#0a0b11",
          800: "#0f111a",
          700: "#171a26",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 10px 50px rgba(0,0,0,0.55), 0 0 80px rgba(99,102,241,0.14)",
        neon: "0 0 0 1px rgba(255,255,255,0.08), 0 0 40px rgba(168,85,247,0.25), 0 0 80px rgba(34,211,238,0.14)",
      },
      backdropBlur: {
        glass: "18px",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-60%)" },
          "100%": { transform: "translateX(60%)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        shimmer: "shimmer 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
