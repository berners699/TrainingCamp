<template>
  <div>
    <div>{{ $dayjs(1691025478849).format('YYYY-MM-DD') }}</div>
    <NuxtRouteAnnouncer />
    <NuxtWelcome />
    
  </div>
</template>
<script setup>
const nuxtApp = useNuxtApp()
console.log(nuxtApp.$dayjs(1691025478849).format('YYYY-MM-DD HH:mm:ss'))
</script>
