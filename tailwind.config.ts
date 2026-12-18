import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#101820", panel: "#18232d", lime: "#b8f36b" } } },
  plugins: []
} satisfies Config;
