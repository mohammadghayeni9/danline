<script setup>
import Menu from '@/components/menu/Menu.vue';
import { computed } from 'vue';
import { RouterView, useRoute } from 'vue-router'

const route = useRoute();

const isAccountView = computed(() => route.name == 'account')

</script>

<template>
	<RouterView class="router-view" :style="{ paddingBottom: isAccountView ? '2rem' : '6rem' }" />
	<Menu v-if="!isAccountView" />
</template>

<style lang="scss" scoped>
.router-view {
	padding: 1.5rem 1rem 6.25rem 1rem;
	margin: auto;
	max-width: var(--width-max-size);

	@media screen and (min-width: 420px) {
		border-radius: var(--border-radius-primary);
		box-shadow: var(--box-shadow-primary);
	}
}
</style>
