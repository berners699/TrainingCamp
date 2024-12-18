# 实现一个简易的webpack
- 可以将ES6语法转换成ES5语法
  - 通过 babylon 生成 AST
  - 通过 babel-core 将 AST 重新生成源码
- 可以分析模块之间的依赖关系
  - 通过 babel-traverse 的 importDeclaration 方法获取依赖属性
- 生成的 JS 文件可以在浏览器中运行
