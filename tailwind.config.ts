import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Inter", "Segoe UI", "Roboto", "Helvetica", "Arial", "Apple Color Emoji", "Segoe UI Emoji"]
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-30%)" },
          "100%": { transform: "translateX(30%)" }
        }
      },
      animation: {
        shimmer: "shimmer 2.2s ease-in-out infinite"
      }
    }
  },
  plugins: []
} satisfies Config;
