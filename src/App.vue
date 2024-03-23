<script setup>
import Menu from "@/components/menu/Menu.vue";
import { computed, ref, onMounted } from "vue";
import { RouterView, useRoute } from "vue-router";
import { useGlobalStore } from "@/stores/global";

const route = useRoute();
const globalStore = useGlobalStore();

const isOnLine = computed(() => globalStore.getIsOnLine());

const isAccountView = computed(() => route.name == "account");

const reloadPage = () => location.reload();

</script>

<template>
	<div v-if="!isOnLine" class="offline">
		<div class="offline--text">
			شما برخط نیستید، لطفا اینترنت خود را چک کنید
		</div>
		<button class="offline--btn" @click="reloadPage">تلاش مجدد</button>
	</div>
	<RouterView
		class="router-view"
		:style="{ paddingBottom: isAccountView ? '2rem' : '7.5rem' }"
	/>
	<Menu v-if="!isAccountView" />
</template>

<style lang="scss" scoped>
.offline {
	position: absolute;
	width: 100%;
	height: 100vh;
	background-color: var(--color-primary-main);
	color: var(--color-text-white);
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	z-index: 100000;

	&--btn {
		position: absolute;
		bottom: 2rem;
		width: 90%;
		max-width: var(--width-max-size);
		background-color: var(--color-text-white);
		color: var(--color-text-primary);
		border-radius: var(--border-radius-secondary);
		padding: 8px 12px;
	}
}

.router-view {
	padding: 1.5rem 1rem 7.5rem 1rem;
	margin: auto;
	max-width: var(--width-max-size);
	overflow-x: hidden;

	@media screen and (min-width: --width-max-size) {
		box-shadow: var(--box-shadow-secondary);
	}
}
</style>
