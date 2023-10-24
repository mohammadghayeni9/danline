<script setup></script>

<template>
	<router-link to="/orders-history" class="order-page-link-btn">
		سفارشات پیشین
	</router-link>
</template>

<style lang="scss" scoped>
.order-page-link-btn {
	font-size: 0.8rem;
	padding: 5px 10px;
	color: var(--color-text-white);
	border-radius: var(--border-radius-secondary);
    background-color: var(--color-background-main);
	cursor: pointer;
}
</style>
