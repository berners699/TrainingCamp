<script setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <div>

    <!-- 路由导航 -->
    <router-link to="/">首页</router-link>
    <router-link to="/about">关于</router-link>
    <p @click="$store.commit('add')">count: {{ $store.state.count }}</p>
    <p @click="$store.dispatch('add')">async: {{ $store.state.count }}</p>
  </div>
  <HelloWorld msg="Vite + Vue" />
  <router-view></router-view>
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
