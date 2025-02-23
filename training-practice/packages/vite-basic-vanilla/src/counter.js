import { foo } from "./foo"

foo()

if (import.meta.hot) {
  // 监听模块更新
  import.meta.hot.accept('./foo', (newModule) => {
    if (newModule.cache.amount > 5) {
      // 刷新模块·
      import.meta.hot.invalidate()
    } else {
      newModule.foo()
    }
  })
  // import.meta.hot.decline()
}

export function setupCounter(element) {
  let counter = 0
  const setCounter = (count) => {
    counter = count
    element.innerHTML = `count is ${counter}`
  }
  element.addEventListener('click', () => setCounter(counter + 1))
  setCounter(0)
}
