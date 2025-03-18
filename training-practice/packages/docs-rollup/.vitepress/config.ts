import { demoBlockPlugin } from 'vitepress-theme-demoblock';
const sidebar = {
    '/': [
        { text: '首页', link: '/' },
        { text: '按钮', link: '/components/button/' },
        { text: '通用', children: [
            { text: '前言', link: '/general/introduce' },
            { text: '安装', link: '/general/install' },
            { text: '配置', link: '/general/config' },
            { text: '使用', link: '/general/use' }
        ] },
        { text: '业务', link: '/' },
    ]
}
const Config = {
    title: 'Lucky的博客',
    description: '组件库搭建的教学模型',
    author: 'Lucky',
    themeConfig: {
        sidebar,
    },
    config: md => {
        md.use(demoBlockPlugin)
    }
}

export default Config;