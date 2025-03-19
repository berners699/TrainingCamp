// 1. 函数式组件
// export default () => <div>test tsx</div>


import { defineComponent, withModifiers, ref } from 'vue'
// 2. render 函数
// export default defineComponent({
//   render() {
//     return <div>test tsx 22
//   },
// })

// 3. 组合式
// 彻底摒弃this, 这样不会影响tsx的类型推断
// 借助 babel-plugin-jsx
// vue 中独特的概念：修饰符、slot, directive, emit
// withModifiers 修饰符
// v-if不能用在tsx中，需要用三目运算符
// v-for不能用在tsx中，需要用map
// 自定义指令使用 directives
// jsx 中使用插槽 v-slots
export default defineComponent({
    directives: {
        focus: {
            mounted(el) {
                el.focus()
            }
        }
    },
    emits: ['increment', 'click'],
    // setup 函数中，可以直接返回一个 render 函数
  setup(props, { slots, emit }) {
    const count = ref(0)
    const condition = ref(true);
    const increment = () => {
        count.value++;
        emit('click')
    }
    const list = ref<string[]>(['1', '2', '3'])
    return () => {
        const span = condition ? <span>A</span> : <span>B</span>
        return <div onClick={withModifiers(increment, ['self'])}>
            test tsx 33 {count.value}
            <input type="text" v-focus v-model={count.value} />
            <div>{ span }</div>
            <ul>
                {
                    list.value.map(item => <li key={item}>{ item }</li>)
                }
            </ul>
            {/* 默认插槽内容 */}
            <div>{ slots.default ? slots.default() : 'default content'}</div>
        </div>
    }
  },
})