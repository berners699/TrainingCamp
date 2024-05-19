import babel from "rollup-plugin-babel";
import serve from "rollup-plugin-serve";

export default {
  input: "./src/index.js", //打包的入口文件
  output: {
    file: "dist/vue.js",
    format: "umd", // 把vue放到window上
    name: "Vue",
    sourcemap: true, //支持映射
  }, //打包的出口文件
  plugins: [
    babel({
      exclude: "node_modules/**",
    }),
    serve({
      port: 3000,
      contentBase: "", // ''当前目录
      openPage: "/index.html",
    }),
  ],
};
