import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Served at https://svdjdinesh.github.io/vignesh-jananipriya-wedding/
  base: "/vignesh-jananipriya-wedding/",
  plugins: [react(), tailwindcss()],
});
