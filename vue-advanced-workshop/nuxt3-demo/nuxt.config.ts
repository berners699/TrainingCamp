// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-09-11',
  devtools: { enabled: true },
  modules: ['@element-plus/nuxt'],
  css: [
    'element-plus/dist/index.css',
    'element-plus/theme-chalk/display.css'
  ],
  app: {
    head: {
      viewport: 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no',
      title: '淳渔影视CMS-Nodejs快速搭建影视类网站',
      meta: [
        { name: 'keywords', content: '淳渔影视,最新电影，最新电视剧' },
        { name: 'description', content: '淳渔影视更新最快的影视网站之一，收集了全网最新高分电影,电视剧,综艺,动漫等热播剧目免费在线观看！' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
     ]
    }
  },
  experimental: {
    inlineSSRStyles: false,
  }
})
