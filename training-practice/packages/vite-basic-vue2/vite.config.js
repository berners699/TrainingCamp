import { defineConfig } from "vite";
import { createVuePlugin } from 'vite-plugin-vue2'
export default defineConfig({
  plugins: [
    createVuePlugin()
    // require("vite-plugin-html"),
    // require("@originjs/vite-plugin-federation")({
    //   name: "app1",
    //   filename: "remoteEntry.js",
    //   exposes: {
    //     "./App": "./src/App.vue",
    //   },
    //   shared: ["vue"],
    // }),
  ],
});