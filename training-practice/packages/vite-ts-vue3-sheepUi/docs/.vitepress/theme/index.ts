import Theme from 'vitepress/dist/client/theme-default'
import HelloWorld from '../../../src/components/HelloWorld.vue';
import Test from '../../../src/components/Test.tsx';
// import 'vitepress-theme-demoblock/dist/theme/style.css'
// import demoblock from 'vitepress-theme-demoblock/components/DemoBlock.vue'
// import demo from 'vitepress-theme-demoblock/components/Demo.vue'
export default {
    ...Theme,
    // 扩展应用程序实例
    enhanceApp({ app, router, siteData }) {
        // 注册组件
        app.component('HelloWorld', HelloWorld);
        app.component('Test', Test);
        // app.component('DemoBlock', demoblock);
        // app.component('Demo', demo);
    }
}