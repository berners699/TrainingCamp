<template>
    <button @click="toggleDark()">
        {{ isDark ? '🌙' : '☀️' }}
    </button>
</template>
<script>
export default {
    setup() {

    }
}
</script>