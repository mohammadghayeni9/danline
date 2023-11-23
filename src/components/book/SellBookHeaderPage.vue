<script setup>
import { useRouter } from "vue-router";
import sellStatusIcon from "@/assets/icons/sell-status.png";

const router = useRouter();

const goToBasket = () => router.push("/sell-basket");
</script>

<template>
	<div class="book-header-page" @click="goToBasket">
		<img :src="sellStatusIcon" />
	</div>
</template>

<style lang="scss" scoped>
.book-header-page {
	position: relative;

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
