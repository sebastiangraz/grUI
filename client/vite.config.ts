import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defaultClientConditions, defaultServerConditions, defineConfig } from "vite";

export default defineConfig({
  resolve: {
    conditions: ["@grui/source", ...defaultClientConditions],
  },
  ssr: {
    resolve: {
      conditions: ["@grui/source", ...defaultServerConditions],
    },
  },
  plugins: [tanstackStart(), viteReact()],
});
