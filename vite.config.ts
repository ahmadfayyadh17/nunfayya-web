import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// For GitHub Pages project sites the app is served from /<repo-name>/.
// Override at build time with: VITE_BASE=/your-repo/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE ?? "/nunfayya-web/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
