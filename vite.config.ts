import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// O site fica na raiz do endereço (studiobalottytattoo1-web.github.io). O workflow define BASE_PATH como "/".
// Se o site for servido em subcaminho, defina BASE_PATH com esse caminho.
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
});
