<script setup>
import { useRouter } from "vue-router";
import sellStatusIcon from "@/assets/icons/sell-status.svg";

const router = useRouter();

const goToBasket = () => router.push("/sell-basket");
</script>

<template>
	<div class="book-header-page" @click="goToBasket">
		<sellStatusIcon class="book-header-page__icon" />
	</div>
</template>

<style lang="scss" scoped>
.book-header-page {
	position: relative;

	&__icon {
		max-width: 35px;
		min-width: 35px;
		cursor: pointer;
		fill: var(--color-background-main);
		transform: scale(0.8);
	}
}
</style>
