import { defineConfig } from "vite";
import path from "path";
import Vue from "@vitejs/plugin-vue";
import Unocss from "unocss/vite";
import Pages from "vite-plugin-pages";
import AutoImport from "unplugin-auto-import/vite";
import AutoComponents from "unplugin-vue-components/vite";
export default defineConfig({

    resolve: {
        alias: {

            "~/": `${path.resolve(__dirname, "src")}/`,
        },
    },
    plugins: [
        Vue({
            include: [/\.vue$/]
        }),
        Pages({
            dirs: [
                {
                    dir: path.resolve(__dirname, "./src/pages"),
                    baseRoute: "/",
                },
            ],
            extensions: ["vue"],
        }),
        AutoImport({
            imports: [
                "vue",
                "pinia",
                "vue-router"
            ],
            dts: 'src/auto-imports.d.ts',

        }),
        AutoComponents({
            extensions: ['vue'],
            include: [/\.vue$/],
            dts: 'src/components.d.ts'
        })
    ],
})