import { defineConfig } from "vite";

export default defineConfig({
  build: {
    cssTarget: "esnext",
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
    },
    rolldownOptions: {
      external: [/^react(-dom)?($|\/)/, /^@base-ui\/react($|\/)/],
    },
  },
});
