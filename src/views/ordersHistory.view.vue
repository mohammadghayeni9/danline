<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import OrderCard from "@/components/order/OrderCard.vue";
import { useRoute } from "vue-router";

const ordersComputed = [
	{ id: 1, name: "سفارش اول", status: "آماده‌سازی" },
	{ id: 2, name: "سفارش دوم", status: "ارسال‌شده" },
	{ id: 3, name: "سفارش سوم", status: "تحویل‌شده" },
];
const route = useRoute();
</script>

<template>
	<div class="orders-history">
		<Background />
		<HeaderPage back-url="/basket" />
		<div class="orders-history__container">
			<div class="orders-history__container--title">سفارشات پیشین</div>
			<div class="orders-history__container__orders">
				<div class="orders-history__container__orders--empty" v-if="!ordersComputed?.length">
					سفارشی وجود ندارد
				</div>
				<div class="orders-history__container__orders__wrapper" v-for="order in ordersComputed">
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
        }
	}
}
</style>
