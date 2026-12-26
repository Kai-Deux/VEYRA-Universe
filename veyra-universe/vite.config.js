import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: false,
  preview: {
    allowedHosts: ["heated-apparel-gabriel-triple.trycloudflare.com"],
  },
  plugins: [react()],
});
