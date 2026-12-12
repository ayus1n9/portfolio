import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Preserved for GlitchCursor exact appearance
        cyber: {
          bg: "#07090b",
          green: "#4dff88",
          red: "#f87171",
        },
      },
      fontFamily: {
        dos: [
          "\"Modern DOS\"",
          "\"VT323\"",
          "\"Courier New\"",
          "ui-monospace",
          "monospace",
        ],
        win95: [
          "Tahoma",
          "\"MS Sans Serif\"",
          "\"Segoe UI\"",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "\"Modern DOS\"",
          "\"VT323\"",
          "\"Courier New\"",
          "ui-monospace",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
