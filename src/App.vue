<script setup>
import { RouterView } from 'vue-router'

</script>

<template>
  <RouterView class="router-view" />
</template>

<style lang="scss" scoped>
.router-view {
  padding: 2rem;
  margin: auto;
  max-width: var(--width-max-size);

  @media screen and (min-width: 420px) {
    border-radius: var(--border-radius-primary);
    box-shadow: var(--box-shadow-primary);
  }
}
</style>
