import { createRenderer } from '../runtime-core'
// runtime-dom
// 创建 app 实例
let renderer;

// dom平台特有的节点的操作
const renderOptions = {
    querySelector(selector) {
        return document.querySelector(selector);
    },
    insert(child, parent, anchor) {
        // anchor 为 null 时，等同于 appendChild
        parent.insertBefore(child, anchor || null);
    },
    setElementText(el, text) {
        el.textContent = text;
    },
    createElement(tag) {
        return document.createElement(tag);
    }
}

// 确保 renderer 单例
function ensureRenderer() {
    return renderer || (renderer = createRenderer(renderOptions));
}

export function createApp(rootComponent) {
    // console.log(rootComponent);
    // 接收根组件，返回 app实例
    const app = ensureRenderer().createApp(rootComponent);
    const mount = app.mount;
    app.mount = function (selectorOrContainer) {
        const container = document.querySelector(selectorOrContainer);
        mount(container)

    }
    return app;
}