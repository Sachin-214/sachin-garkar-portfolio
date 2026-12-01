import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FAFAF8",
        surface: "#FFFFFF",
        slateSurface: "#F3F5F8",
        ink: "#14243A",
        accent: "#315EF5",
        muted: "#5F6B7C",
        midnight: "#101D35",
        hairline: "#E3E7EE",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        editorial: "-0.045em",
        tighterDisplay: "-0.035em",
      },
    },
  },
  plugins: [],
};

export default config;
