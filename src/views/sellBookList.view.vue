<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import OrderCard from "@/components/order/OrderCard.vue";
import { useOrderStore } from "@/stores/order.js";
import { useRoute } from "vue-router";
import { onMounted, computed } from "vue";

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
const ordersReversedComputed = computed(() => ordersMappedComputed.value?.reverse())
const getOrders = () => {
	orderStore.getOrders();
};

onMounted(() => {
	getOrders();
	index = 1;
});
</script>

<template>
	<div class="orders-history">
		<Background />
		<HeaderPage back-url="/book-search" />
		<div class="orders-history__container">
			<div class="orders-history__container--title">سبد فروش</div>
			<div class="orders-history__container__orders">
				<div
					class="orders-history__container__orders--empty"
					v-if="!ordersComputed?.length"
				>
					تا به حال کتابی برای فروش ثبت نکرده‌اید
				</div>
				<div
					class="orders-history__container__orders__wrapper"
					v-for="order in ordersReversedComputed"
				>
					<OrderCard :oredrCardData="order" />
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.orders-history {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	overflow-x: hidden;

	&__container {
		&--title {
			font-size: 1rem;
			font-weight: 700;
			margin-top: 7rem;
		}

		&__orders {
			margin-top: 24px;
			display: flex;
			flex-direction: column;
			gap: 12px;

			&--empty {
				text-align: center;
			}
		}
	}
}
</style>
