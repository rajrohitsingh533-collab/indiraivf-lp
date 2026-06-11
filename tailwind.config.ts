import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          50: "#FFF5F8",
          100: "#FFE6EF",
          200: "#FFC9DD",
          300: "#FFA1C1",
          400: "#FF77A2",
          500: "#F25C8B",
          600: "#E04477",
          700: "#B83465",
        },
        plum: {
          50: "#F7F2FF",
          100: "#EDE2FF",
          200: "#DAC4FB",
          300: "#BFA2EF",
          400: "#A481E0",
          500: "#8A66CC",
          600: "#6E4DAE",
          700: "#553C8C",
        },
        ink: {
          900: "#121327",
          800: "#1F2140",
          700: "#363960",
          500: "#6B6E85",
          400: "#9A9DB2",
          300: "#C7C9D6",
        },
        cream: "#FFFBF7",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.025em",
      },
      boxShadow: {
        soft: "0 8px 28px -10px rgba(226, 90, 132, 0.18)",
        glow: "0 24px 60px -20px rgba(138, 102, 204, 0.30)",
        card: "0 6px 20px -10px rgba(27, 27, 58, 0.12)",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(at 85% 10%, rgba(255,201,221,0.45) 0%, transparent 55%), radial-gradient(at 10% 85%, rgba(218,196,251,0.45) 0%, transparent 55%), linear-gradient(180deg,#FFFBFC 0%,#F9F5FF 100%)",
        "btn-gradient":
          "linear-gradient(95deg, #F25C8B 0%, #E04477 50%, #B83465 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
