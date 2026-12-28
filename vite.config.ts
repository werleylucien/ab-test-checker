import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "./", // works under any GitHub Pages repo path
  plugins: [react()],
  test: { environment: "jsdom" },
});
