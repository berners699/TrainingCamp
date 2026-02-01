
import e from "express";
import { effect, reactive } from "../reactivity";
// runtime-core
// custom renderer api
export function createRenderer(options) {
    const {
        createElement: hostCreateElement,
        insert: hostInsert
    } = options;
    // 负责渲染组件内容
    const render = (vnode, container) => {
        // 挂载根组件到容器上
        console.log('mount', rootComponent, selector);
        // 1. 获取宿主
        // const container = options.querySelector(selector);
        // 2. 渲染视图
        // const observed = reactive(rootComponent.data());
        // 3. 为组件定义一个更新函数
        // const componentUpdateFn = () => {
        //     const el = rootComponent.render.call(observed);
        //     console.log('----el----', el)
        //     options.setElementText(el, '')
        //     // 4. 追加到宿主
        //     options.insert(el, container);
        // }

        // 设置激活的副作用
        //effect(componentUpdateFn);

        // 初始化执行一次
        //componentUpdateFn();

        // 挂载钩子
        // if (rootComponent.mounted) {
        //     rootComponent.mounted.call(observed);
        // }

        if (vnode) {
            patch(container._vnode || null, vnode, container)
        }
        container._vnode = vnode;



    }
    //
    const patch = (n1, n2, container) => {
        // 如果n2 中type 为字符，说明它是原生节点element, 
        // 否则是组件
        const { type } = n2;
        if (typeof type === 'string') {
            // element
            processElement(n1, n2, container)
        } else {
            processComponent(n1, n2, container)
        }
    }
    const processComponent = (n1, n2, container) => {
        if (n1 == null) {
            mountComponent(n2, container);
        } else {
            // patch
        }
    }

    // 挂载做三件事
    //1. 组件实例化
    //2. 状态初始化
    //3. 副作用安装
    const mountComponent = (initialVNode, container) => {
        //创建组件实例
        const instance = {
            data: {},
            vnode: initialVNode,
            isMounted: false,

        }
        // 初始化组件状态
        const { data: dataOptions } = instance.vnode.type

        instance.data = reactive(dataOptions());

        // 安装渲染函数的副作用
        setupRenderEeffect(instance, container);

    }
    const setupRenderEeffect = (instance, container) => {
        // 声明一下组件的更新函数
        const componentUpdateFn = () => {
            if (!instance.isMounted) {
                // 创建阶段
                // 执行组件的渲染函数获取其vnode
                const { render } = instance.vnode.type;
                const vnode = render.call(instance.data);
                // 递归 patch 嵌套的节点
                patch(null, vnode, container)

                // 挂载的钩子
                if (instance.vnode.type.isMounted) {
                    instance.vnode.type.isMounted.call(instance.data);
                }
            } else {
                // 更新阶段
            }
        }
        // 建立更新机制
        effect(componentUpdateFn)
        // 首次执行组件的更新函数
        componentUpdateFn()
    }

    const processElement = (n1, n2, container) => {
        if (n1 == null) {
            // 创建阶段
            mountElement(n2, container)
        } else {

        }
    }

    const mountElement = (vnode, container) => {
        const el = (vnode.el = hostCreateElement(vnode.type));

        // children如果为文本
        if (typeof vnode.children == 'string') {
            el.textContent = vnode.children
        } else {
            // 数组需要递归创建
            vnode.children.forEach(child => patch(null, child, el))
        }

        // 插入元素 
        hostInsert(el, container)

    }
    // 返回一个渲染器实例
    // 如果存在 vnode 则为 mount 或 patch
    return {
        render,
        createApp: createAppApi(render)
    }
}

export function createAppApi(render) {
    return function createApp(rootComponent) {
        const app = {
            mount(selector) {
                // 创建根组件的 vnode
                const vnode = createVNode(rootComponent)
                // 传入根组件vnode而非根组件配置，render作用
                // 是将虚拟dom 转换为 dom 并追加至宿主
                render(vnode, selector)
            }
        }
        return app;
    }
}