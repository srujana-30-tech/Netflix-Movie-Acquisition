import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090e",
        foreground: "#f3f4f6",
        brand: {
          dark: "#09090e",
          card: "#12121c",
          panel: "#181824",
          border: "#262638",
          muted: "#9ca3af",
          accent: "#00e5ff", // Electric Cyan CTA & score highlight
          cyan: "#00e5ff",
          crimson: "#f43f5e",
          emerald: "#10b981",
          amber: "#f59e0b",
          indigo: "#6366f1",
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(180deg, rgba(9,9,14,0.3) 0%, rgba(9,9,14,0.8) 70%, rgba(9,9,14,1) 100%)',
        'card-gradient': 'linear-gradient(180deg, rgba(18,18,28,0.4) 0%, rgba(18,18,28,0.95) 100%)',
      },
      boxShadow: {
        'cyan-glow': '0 0 25px -5px rgba(0, 229, 255, 0.4)',
        'crimson-glow': '0 0 25px -5px rgba(244, 63, 94, 0.4)',
        'emerald-glow': '0 0 25px -5px rgba(16, 185, 129, 0.4)',
      },
      animation: {
        'pulse-subtle': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
