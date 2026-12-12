import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      scale: {
        115: "1.15",
      },
      colors: {
        cyber: {
          bg: "#07090b",
          raised: "#0d1117",
          surface: "#111620",
          hover: "#171f2c",
          border: "#1e2634",
          "border-bright": "rgba(77, 255, 136, 0.25)",
          green: "#4dff88",
          "green-bright": "#33ff99",
          "green-dim": "#237340",
          cyan: "#38bdf8",
          "cyan-bright": "#61e7ff",
          amber: "#fbbf24",
          yellow: "#facc15",
          red: "#f87171",
          purple: "#a855f7",
          text: "#f1f5f9",
          muted: "#94a3b8",
          dim: "#64748b",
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
          "\"JetBrains Mono\"",
          "\"Modern DOS\"",
          "\"VT323\"",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
        editorial: [
          "Cinzel",
          "\"Trajan Pro\"",
          "Georgia",
          "Cambria",
          "\"Times New Roman\"",
          "serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
