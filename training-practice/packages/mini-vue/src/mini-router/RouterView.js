import { defineComponent, h, unref, getCurrentInstance } from "vue";

export default defineComponent({
    setup() {

        return () => {

            // 获取组件实例
            const { proxy: { $router } } = getCurrentInstance();
            // 1. 获取想要渲染的组件
            // 1.1 获取配置 routes
            // 1.2 通过 current 地址找到匹配的项
            // 1.3 获取组件的配置项 component
            let component;
            const route = $router.options.routes.find(
                (route) => route.path === unref($router.current),
            );
            // 找到了匹配的组件
            if (route) {
                component = route.component;
                return h(component, "router-view")
            } else {
                return h("div", "404 Not Found")
            }

        }
    }
}) 