import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cosmos: {
          50:  "#eef0ff",
          100: "#d5d9ff",
          200: "#a8b1ff",
          300: "#7a89ff",
          400: "#5b6ff5",
          500: "#4256d5",
          600: "#2c3aa4",
          700: "#1d2772",
          800: "#101545",
          900: "#070716",
          950: "#04040d",
        },
        amber: { 500: "#f59e0b" },
        violet: { 500: "#a78bfa" },
        teal: { 500: "#6ee7d3" },
        rose: { 500: "#f59ec1" },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        serif: ['"Spectral"', 'Georgia', 'serif'],
        zh: ['"Noto Serif SC"', '"Source Han Serif SC"', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { prose: "68ch" },
    },
  },
  plugins: [],
};
export default config;
