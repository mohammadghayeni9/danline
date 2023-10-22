<script setup>
import { useRouter } from "vue-router";
import { useBookStore } from "@/stores/book.js";
import { computed } from "vue";
import basketIcon from "@/assets/icons/basket-header.png";

const router = useRouter();
const bookStore = useBookStore();

const basketListCountComputed = computed(() => bookStore.basket?.length);

const goToBasket = () => router.push("/basket");
</script>

<template>
	<div class="book-header-page" @click="goToBasket">
		<img :src="basketIcon" />
		<div class="book-header-page--counter" v-if="basketListCountComputed > 0">
			{{ basketListCountComputed }}
		</div>
	</div>
</template>

<style lang="scss" scoped>
.book-header-page {
	position: relative;

	&--counter {
		position: absolute;
		right: -6px;
		bottom: 6px;
		color: var(--color-text-white);
		background-color: var(--color-background-red);
		display: flex;
		align-items: center;
		justify-content: center;
		width: 18.5px;
		height: 18.5px;
		font-size: 0.85rem;
		padding-top: 2px;
		border-radius: 50%;
	}

	img {
		max-width: 40px;
		min-width: 40px;
		max-height: 40px;
		min-height: 40px;
		margin-right: -6px;
		cursor: pointer;
	}
}
</style>
