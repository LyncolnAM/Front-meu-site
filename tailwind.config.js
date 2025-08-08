// tailwind.config.js
import { defineConfig } from "tailwindcss";

export default defineConfig({
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
  theme: {
    extend: {
      colors: {
        darkBg: "#121212",
        primary: "#4F46E5",
        secondary: "#A78BFA",
        accent: "#8B5CF6",
        lightText: "#E0E0E0",
      },
    },
  },
});
