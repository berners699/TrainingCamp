// 服务器入口，仅运行于服务器
// 用于渲染首屏
import createApp from './app'

export default context => {
  // 创建app
  const { app, router } = createApp()
  // 进入首屏
  router.push(context.url)
  return new Promise((resolve, reject) => {
    router.onReady(() => {
    //   const matchedComponents = router.getMatchedComponents()
    //   if (!matchedComponents.length) {
    //     reject({ code: 404 })
    //   }
        resolve(app);
    }, reject)
  });
}