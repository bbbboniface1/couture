import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"]
      },
      colors: {
        ink: "#111111",
        noir: "#0B0B0A",
        bronze: "#B88B5A",
        mist: "#F5F3EF",
        stone: "#D9D2C7",
        ember: "#D57A42",
        emerald: "#0F5B4F",
        cloud: "#F8F8F5",
        paper: "#F7F2EA"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(17, 17, 17, 0.08)",
        frame: "0 28px 80px rgba(17, 17, 17, 0.12)",
        luxe: "0 36px 90px rgba(8, 8, 8, 0.18)"
      },
      backgroundImage: {
        "grain-fade":
          "radial-gradient(circle at top left, rgba(213, 122, 66, 0.14), transparent 32%), radial-gradient(circle at 80% 20%, rgba(15, 91, 79, 0.18), transparent 24%), linear-gradient(180deg, rgba(255,255,255,0.95), rgba(245,243,239,0.92))"
      },
      animation: {
        "fade-up": "fade-up 0.8s ease both"
      },
      keyframes: {
        "fade-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(16px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)"
          }
        }
      }
    }
  },
  plugins: []
};

export default config;
