import { defineConfig } from "vite";
import path from "path";
import Vue from "@vitejs/plugin-vue";
import Unocss from "unocss/vite";
import Pages from "vite-plugin-pages";
import AutoImport from "unplugin-auto-import/vite";
import AutoComponents from "unplugin-vue-components/vite";
import Layouts from "vite-plugin-vue-layouts";
import VueI18n from "@intlify/unplugin-vue-i18n/vite";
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
            exclude: ["**/components/*.vue"],
            extensions: ["vue"],
        }),
        AutoImport({
            imports: [
                "vue",
                "pinia",
                "vue-router",
                "vue-i18n",
                "@vueuse/core",
                "@vueuse/head"
            ], // 针对三方包
            dts: 'src/auto-imports.d.ts',
            vueTemplate: true, // 针对vue模板中的标签
            dirs: [ // 针对项目内文件
                "src/composables"
            ]
        }),
        AutoComponents({
            dirs: ["src/components", "src/pages/**/components"],
            extensions: ['vue'],
            include: [/\.vue$/],
            dts: 'src/components.d.ts'
        }),
        Layouts(),
        VueI18n({
            include: [path.resolve(__dirname, "./src/locales/**")],
            runtimeOnly: true,
            compositionOnly: true,
        })
    ],
})