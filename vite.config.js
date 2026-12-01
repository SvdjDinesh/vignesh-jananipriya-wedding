import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Served at https://svdjdinesh.github.io/3d-tamil-wedding-invitation/
  base: "/3d-tamil-wedding-invitation/",
  plugins: [react(), tailwindcss()],
});
