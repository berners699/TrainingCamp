<template>
    <div>
        <div>大家好， SFC好</div>
        <h2><span>{{ count }}</span></h2>
        <button @click="add">点击</button>
    </div>
</template>
<script>
import { ref } from 'vue'

export default {
    setup() {
        const count = ref(0);
        function add() {
            count.value++;
        }
        return { count, add };
    }
}
</script>
