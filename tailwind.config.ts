import type { Config } from "tailwindcss";

// Brand colours live here. Change them once and the whole site updates.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EAF8F1",  // very light green (section backgrounds)
          100: "#CFF0E0",
          500: "#14A36B", // main green (buttons, highlights)
          600: "#0F8A5A", // button hover
          900: "#0B3D2E", // deep green (headings, footer)
        },
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
