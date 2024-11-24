<template>
    <div>
        <ul>
            <li @click="comp = 'funtor'">柯里化|偏函数|thunk</li>
            <li @click="comp = 'tuple'">元组</li>
        </ul>
        <component :is="comp"/>
    </div>
</template>
<script>
import funtor from './funtor.vue'
import tuple from './tuple.vue'
export default {
    data() {
        return {
            comp: 'funtor'
        }
    },
    components: {
        funtor, tuple
    }
}
</script>
