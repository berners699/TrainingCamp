# 响应性
* 响应性表示当前状态变更，系统会自动更新关联状态。
* 在web的场景下，就是不断变化的状态反映到DOM上的变化。
* vue实现,模拟场景b总是a的10倍
  > onAchange(()=> { b = a * 10 })
  >
  > 转换为更接近web开发的问题  
  > 
  > <\span class="cell b1"></\span>  
  > 
  > onStateChanged(() => {  
  >  
  >  document.querySelector('.cell.b1').textContent = state.a * 10 
  >
  > })
  > 
  > 进一步抽象代码,为一个模板解析库   
  > 
  > <\span class=".cell .b1"> {{ state.a * 10 }} </\span>  
  >  
  > onSteteChaned(()=> { view = render(state) })  
  > 
  > let update  
  >  
  > const onStateChagned = _update => { update = _update }  
  > 
  > const setState = newState => { state = newState; update() }
  > 
  > setState({ a: 5 }) 调用特定函数变更状态，负责把旧状态替换为新状态，然后调用> 更新函数
  > 
  > 它是所有视图渲染系统的高度抽象形式, react 的响应性就是如此调用setState。vue是 state.a = 5 这样调用的。直接操作state而不需要调用setState。在angular中，它是利用脏值检测实现，拦截你的事件，例如点击。然后检测所有属性，判断是否更改。
  在vue中，做得更细，它把对象转换为响应性的，使用ES5中的Object.definePorpery重写所有属性的 getter和 setter方法，监听到属性变化触发update函数，更新视图。这些是依赖跟踪的基本形式
* 练习：mini data observer 迷你数据观察器  
  目标：实现 observe() 和 autorun() ,但对象发生图标时触发重新计算

## 依赖跟踪


# 编写插件 Vue.use
# 渲染函数和JSX
## 虚拟DOM
# 状态管理
# 路由
# 表单验证
# 国际化


