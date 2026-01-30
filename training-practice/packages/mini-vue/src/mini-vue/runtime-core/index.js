
import { effect, reactive } from "../reactivity";
// runtime-core
// custom renderer api
export function createRenderer(options) {
    // 负责渲染组件内容
    const render = (rootComponent, selector) => {
        // 挂载根组件到容器上
        console.log('mount', rootComponent, selector);
        // 1. 获取宿主
        const container = options.querySelector(selector);
        // 2. 渲染视图
        const observed = reactive(rootComponent.data());
        // 3. 为组件定义一个更新函数
        const componentUpdateFn = () => {
            const el = rootComponent.render.call(observed);
            options.setElementText(el, '')
            // 4. 追加到宿主
            options.insert(el, container);
        }

        // 设置激活的副作用
        effect(componentUpdateFn);

        // 初始化执行一次
        componentUpdateFn();

        // 挂载钩子
        if (rootComponent.mounted) {
            rootComponent.mounted.call(observed);
        }

    }
    // 返回一个渲染器实例
    return {
        render,
        createApp: createAppApi(render)
    }
}

export function createAppApi(render) {
    return function createApp(rootComponent) {
        const app = {
            mount(selector) {
                render(rootComponent, selector)
            }
        }
        return app;
    }
}