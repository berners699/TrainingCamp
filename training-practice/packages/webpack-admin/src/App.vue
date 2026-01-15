<template>
    <div>
        <h1>{{ msg }}</h1>
        <h2>{{ user.count }}</h2>
        <button @click="user.add()">add</button>
        <router-link to="/">首页</router-link>
        <router-link to="/react">react</router-link>
        <router-view></router-view>
    </div>
</template>
<script lang="ts" setup>
// setup 语法糖，简化组件的编写方式
import { ref, Ref } from "vue"
import { useUserStore } from "./stores/user";
const user = useUserStore();
// export default {
//     setup() {
const msg: Ref<number> = ref(1)
setInterval(() => {
    msg.value++
}, 1000)
//         return { msg }
//     }
// }
</script>
<style scoped>
h1 {
    color: red;
}
</style>