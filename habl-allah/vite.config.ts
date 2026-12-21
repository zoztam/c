import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The built app goes to app/ and is served as static files (e.g. GitHub Pages: /c/habl-allah/app/).
// It reads the audited data from ../public/data/, the single committed copy, so public/ is not copied.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "app", emptyOutDir: true, copyPublicDir: false, chunkSizeWarningLimit: 1200 },
});
