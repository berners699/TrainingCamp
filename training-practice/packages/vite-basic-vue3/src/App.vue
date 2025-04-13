<script setup>
import "@styles/index.css";
import HelloWorld from "./components/HelloWorld.vue";
import { titleSize } from "@styles/example.module.css";
import "@styles/sass-test.scss";
import "@styles/less-test.less";
import "@styles/stylus-test.styl";
import logo from "./assets/vue.svg?url";
import main from "./main.js?raw";
console.log("--logo---", logo);
console.log("--main---", main);
const imgUrl = new URL("./assets/vue.svg", import.meta.url).href;
console.log("---imgUrl---", imgUrl);
console.log("---env--", import.meta.env);
</script>

<template>
  <div class="app">
    <div>
      <router-link to="/home">首页</router-link>
      <router-link to="/about">关于</router-link>
      <router-view></router-view>
    </div>
    <h3 class="title">postcss 内联和变基</h3>
    <a href="https://vite.dev" target="_blank">
      vite
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      vue3
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
    <span :class="titleSize">内置css modules</span>
    <span class="title2">内置Sass</span>
    <span class="title3">内置less</span>
    <span class="title4">内置stylus</span>
    <img :src="logo" alt="logo" />
    <img :src="imgUrl" alt="logo2" />
  </div>
  <HelloWorld msg=" Hello11221 Vite + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
