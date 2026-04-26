import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        movementGreen: "#16a34a",
        movementBlack: "#111111",
      },
    },
  },
  plugins: [],
};

export default config;
