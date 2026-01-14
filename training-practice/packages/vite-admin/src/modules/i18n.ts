import { createI18n } from "vue-i18n";

import { UserModule } from './types';

// 自动加载locale 文件夹中的资源文件到 messages 对象中
import messages from "@intlify/unplugin-vue-i18n/messages";

export const install: UserModule = ({ app }) => {
    const i18n = createI18n({
        // legacy: false,
        locale: "zh-CN",
        messages,
    });
    app.use(i18n);
};

