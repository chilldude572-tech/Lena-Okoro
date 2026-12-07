import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: { DEFAULT: "#f7f4ef", deep: "#ede7dd", line: "#d9d1c4" },
        ink: { DEFAULT: "#1f1c19", soft: "#6b645c" },
        clay: { DEFAULT: "#b07d5a", dark: "#8f6143" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { eyebrow: "0.18em" },
      maxWidth: { page: "76rem" },
    },
  },
  plugins: [],
};

export default config;
