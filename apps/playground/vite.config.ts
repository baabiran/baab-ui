import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.BAAB_BASE_PATH ?? (process.env.GITHUB_ACTIONS === "true" ? "/baab-ui/" : "/"),
  plugins: [react()],
  root: ".",
});
