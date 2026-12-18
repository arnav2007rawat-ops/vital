import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "./" keeps asset paths relative, so the same build works on GitHub Pages
// (any repo name) and inside the Android app.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "dist" },
  // The dev server only accepts the host set for this run.
  server: {
    allowedHosts: (process.env.VITE_ALLOWED_HOST ?? "")
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean),
  },
});
