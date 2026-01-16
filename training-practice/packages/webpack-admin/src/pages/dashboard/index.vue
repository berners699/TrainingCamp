<template>
    <div>
        面包屑
        页面
    </div>
    <button @click="toggleLocales()">toggle language</button>
    {{ t("dashboard") }}
    {{ t("language") }}
    <abc></abc>
</template>
<script lang="ts" setup>
import { useI18n } from 'vue-i18n';

const { t, availableLocales, locale } = useI18n();
const toggleLocales = () => {
    const locales = availableLocales;
    locale.value = locales[(locales.indexOf(locale.value) + 1) % locales.length];
};
</script>
<route lang="yaml">
meta:
    layout: default
</route>