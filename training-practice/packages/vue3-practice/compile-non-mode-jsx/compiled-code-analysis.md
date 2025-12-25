## 编译后代码分析 ##
- `_createVNode` 是 `vue` 的 `createVNode` 函数，用于创建虚拟节点（Vnode）
- `_openBlock` 和 `_createBlock` 是 `vue3` 在编译优化中引入的，用于跟踪动态子节点，
- 从而在后续的 `diff` 过程中跳过静态节点
- `_withDirectives` 用于给 `VNode` 添加指令，这里我们是用`v-bind` 指令，它被转换成了
- `vModelText` 指令和`onUpdate:modelValue` 事件监听
- 在编译后的代码中，静态部分和动态部分被标记。这些标记被称为`pathFlages`,用于进行时优化
- 通过`@vue/babel-plugin-jsx`插件，我们可以将 `jsx`代码转换为`vue3`的非编译模式的代码。
- 这样，我们就可以利用`jsx`的灵活性来编写组件，同时享受`vue3` 运行时的好处。

## 实际编译操作步骤 ##
- 安装必要的依赖：`pnpm add @vue/babel-plugin-jsx @babel/core @babel/cli @babel/preset-env -D` 
- 配置 `.babelrc` 文件，添加 `jsx` 插件：`{ presets: ["@vue/preset-env"], plugins: [['@vue/bable-plugin-jsx', {'optimaze': true}]]}` 
- 运行编译命令：`npx babel src --out-dir lib`
