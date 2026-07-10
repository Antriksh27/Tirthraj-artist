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
        background: "#F7F3EC",
        foreground: "#1A1815",
        "ink-muted": "rgba(26, 24, 21, 0.6)",
        "series-indigo": "#1E2A4A",
        "series-red": "#8B1E2E",
        "series-electric-blue": "#1450C4",
        "border-hairline": "rgba(26, 24, 21, 0.1)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      spacing: {
        '12': '48px',
        '16': '64px',
        '24': '96px',
        '32': '128px',
      }
    },
  },
  plugins: [],
};
export default config;
