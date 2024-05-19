<template>
  <div>
    <button @click="delSecond">删除第一个</button><button @click="addFromSecond">从第二个增加一个</button>
    <ul>
      <item v-for="(item,index) in list" :key="index"></item>
    </ul>
  </div>
</template>

<script>
export default {
  name: "IndexC",
  data() {
    return {
      list: ['a', 'b', 'c', 'd']
    }
  },
  components: {
    item: {
      template: `<li>{{ Math.random() }}</li>`
    }
  },
  methods: {
    delSecond() {
      this.list.splice(0, 1)
      console.log('-----删除第一个之后的结果--------', this.list)
    },
    addFromSecond() {
      this.list.splice(1, 0, '从第二个增加的项')
      console.log('-----从第二个增加一个后的结果--------', this.list)
    }
  }
  
};
</script>

<style scoped>

</style>
