<script setup>
import { onMounted } from 'vue';
import { RouterLink, RouterView } from 'vue-router'

const loading = ref(false);

onMounted(() => {
  setTimeout(() => loading.value = true)
}, 5000)

</script>

<template>
  <header v-if="false">
  </header>

  <RouterView v-if="loading" />
</template>

<style lang="scss" scoped>
</style>
