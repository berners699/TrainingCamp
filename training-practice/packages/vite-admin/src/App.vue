<template>
    <!-- <div>{{ num }}</div>
    <button @click="add">add</button>
    <button @click="router.push('/')">首页</button>
    <button @click="router.push('/about')">关于</button>
    <button @click="user.increment()">{{ user.count }}</button>
    <button>{{ user.doubleCount }}</button>
    <card></card>
    <cart></cart> -->
    <router-view></router-view>
</template>
<script setup lang="ts">

import { useCounterStore } from "~/stores/user";
const user = useCounterStore();
const router = useRouter();
const num = ref(0);
const add = () => num.value++;
</script>