import { createApp } from 'vue';
import router from '@/router';
import App from '@/App.vue';
import { createPinia } from "pinia";
import { createI18n } from 'vue-i18n';

import '@/style.css';

createApp(App)
    .use(router)
    .use(createPinia())
    .use(createI18n({
        locale: 'en',
        lagacy: false
    }))
    .mount("#app");



