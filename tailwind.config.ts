import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // LIGHT MODE PALETTE
        background: "#FFFFFF",        // Pure White
        surface: "#F8FAFC",           // Light Slate Gray (Card Background)
        border: "#E2E8F0",            // Subtle Gray Border
        
        primary: {
          DEFAULT: "#0055FF",         // Slightly darker blue for contrast on white
          foreground: "#FFFFFF",
        },
        accent: {
          teal: "#06B6D4",            // Darker Cyan for readability
          purple: "#7C3AED", 
          dark: "#0F172A"             // The new "Black" for text
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;