import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the repository under /<repo-name>/.
// Vercel (and local dev) serve from the root.
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  base: isGitHubPages ? "/nailara-beauty/" : "/",
  plugins: [react()],
  build: {
    target: "es2020",
    cssMinify: true,
  },
});
