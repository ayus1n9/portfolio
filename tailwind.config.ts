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
        patr: {
          void: "#02011f",
          deep: "#040529",
          navy: "#081042",
          panel: "#061144",
          cyan: "#00d4ff",
          cobalt: "#2a3bff",
          ice: "#c8d6f0",
          slate: "#8ca4d0",
        },
        cyber: {
          bg: "#030422",
          raised: "#060b35",
          surface: "#081042",
          hover: "#0c1756",
          border: "#1d2c7a",
          "border-bright": "rgba(0, 212, 255, 0.45)",
          green: "#4dff88",
          "green-bright": "#33ff99",
          "green-dim": "#237340",
          cyan: "#00d4ff",
          "cyan-bright": "#55eaff",
          amber: "#fbbf24",
          yellow: "#facc15",
          red: "#ff4466",
          purple: "#a855f7",
          text: "#f1f5f9",
          muted: "#9eb2d8",
          dim: "#768dbb",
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
        patr: [
          "\"Chakra Petch\"",
          "\"Space Grotesk\"",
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
          "\"Chakra Petch\"",
          "Cinzel",
          "Georgia",
          "serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
