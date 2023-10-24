<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import BasketBookCard from "@/components/book/BasketBookCard.vue";
import { useRoute } from "vue-router";
import { useOrderStore } from "@/stores/order.js";
import { onMounted, computed } from "vue";

const route = useRoute();
const orderStore = useOrderStore();

let index = 1;
const ordersComputed = computed(() => orderStore.orders?.data);
const ordersMappedComputed = computed(() =>
	ordersComputed.value?.map((order) => {
		order.id = index;
		order.name = "سفارش " + index;
		index++;
		return order;
	})
);
const orderDetailComputed = computed(() => ordersMappedComputed.value?.filter((order) => order.id == route.params.id)?.[0]);

const getOrders = () => {
	orderStore.getOrders();
};

onMounted(() => {
	getOrders();
	index = 1;
	console.log(orderDetailComputed)
});

</script>

<template>
	<div class="order-detail">
		<Background />
		<HeaderPage back-url="/orders-history" />
		<div class="order-detail__container">
			<div class="order-detail__container__header">
				<div class="order-detail__container__header--title">
					{{ orderDetailComputed?.name }}
				</div>
				<div class="order-detail__container__header--status">
					{{ orderDetailComputed?.status }}
				</div>
			</div>
			<div class="order-detail__container__basket">
				<div class="order-detail__container__basket--title">
					محصولات
				</div>
				<BasketBookCard
					v-for="book in orderDetailComputed?.books"
					:bookCardData="book"
					:isCounterVisible="false"
				/>
			</div>
			<div class="order-detail__container__address">
				<div class="order-detail__container__address--header">آدرس</div>
				<div class="order-detail__container__address--main">
					{{ orderDetailComputed?.address }}
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.order-detail {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	overflow-x: hidden;

	&__container {
		display: flex;
		flex-direction: column;

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-top: 7rem;

			&--title {
				font-size: 1rem;
				font-weight: 600;
			}

			&--status {
				font-size: 0.9rem;
				padding: 4px 8px;
				border: 1px solid var(--color-background-yellow);
				border-radius: var(--border-radius-secondary);
				color: var(--color-primary-main);
			}
		}

		&__basket {
			width: 100%;
			display: flex;
			flex-direction: column;
			margin-top: 24px;
			gap: 12px;

			&--title {
				font-size: 0.9rem;
				font-weight: 600;
			}
		}

		&__address {
			margin-top: 24px;
			display: flex;
			flex-direction: column;
			gap: 12px;

			&--header {
				font-size: 0.9rem;
				font-weight: 600;
			}

			&--main {
				font-size: 0.8rem;
				font-weight: 500;
			}
		}
	}
}
</style>
