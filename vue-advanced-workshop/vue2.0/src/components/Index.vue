<template>
    <div>
        <ul>
            <li @click="comp = 'funtor'">柯里化|偏函数|thunk</li>
            <li @click="comp = 'tuple'">元组</li>
            <li @click="comp = 'echarts'">3D 饼图</li>
        </ul>
        <component :is="comp"/>
    </div>
</template>
<script>
import funtor from './funtor.vue'
import tuple from './tuple.vue'
import echarts from './echarts.vue'
export default {
    data() {
        return {
            comp: 'funtor'
        }
    },
    components: {
        funtor, tuple, echarts
    }
}
</script>
