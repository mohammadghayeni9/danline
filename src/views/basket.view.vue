<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import BasketBookCard from "@/components/book/BasketBookCard.vue";
import BaseButton from "@/components/Base/BaseButton.vue";
import { onMounted, computed, ref } from "vue";
import { useBookStore } from "@/stores/book.js";
import { useToast } from "vue-toastification";

const bookStore = useBookStore();
const toast = useToast();
const basketBooks = computed(() => {
	if (bookStore.basket.length) {
		return bookStore.basket;
	} else {
		return JSON.parse(localStorage.getItem("basket"));
	}
});

const removeAllBooks = () => bookStore.removeAllBooks();

const sumPriceComputed = computed(() => {
	let sum = 0;
	if (basketBooks.value?.length) {
		basketBooks.value.map((book) => {
			sum += Number(book.price);
		});
	}
	return sum.toLocaleString("en-US");
});

const address = ref(null);
const postalCode = ref(null);
const isFinalStep = ref(false);
const loading = ref(false);

const orderBtnTitleComputed = computed(() =>
	isFinalStep.value ? "پرداخت" : "ثبت سفارش"
);

const finalizeOrder = () => {
	if (isFinalStep.value) {
		if (
			address.value &&
			postalCode.value &&
			postalCode.value?.length == 10
		) {
			try {
				loading.value = true;
				let basketBookIds = basketBooks.value?.map((book) => {return {id: book.id}});
				bookStore
					.finalizeOrder(basketBookIds, postalCode.value, address.value)
					.then(() => {
						loading.value = false;
						if (bookStore.paymentLink?.status == 200) {
							removeAllBooks();
							window.location.href =
								bookStore.paymentLink?.data?.data?.url;
						} else {
							toast.error(
								"مشکلی رخ داده است لطفا دقایقی یعد مجدد تلاش کنید"
							);
						}
					})
					.catch((error) => {
						loading.value = false;
					});
			} catch (error) {
				loading.value = false;
			}
		} else if (!address.value) {
			toast.error("آدرس نمی‌تواند خالی باشد");
		} else if (!postalCode.value) {
			toast.error("کد پستی نمی‌تواند خالی باشد");
		} else if (postalCode.value?.length != 10) {
			toast.error("کد پستی باید ۱۰ رقی باشد");
		}
	} else {
		isFinalStep.value = true;
	}
};

onMounted(() => {
	if (localStorage.getItem("basket")) {
		bookStore.basket = JSON.parse(localStorage.getItem("basket"));
	}
});
</script>

<template>
	<div class="basket">
		<Background />
		<HeaderPage :searchInput="false" back-url="/book-search" />
		<div class="basket__container">
			<div class="basket__container__header">
				<div class="basket__container__header--title">سبد خرید شما</div>
				<router-link
					to="/orders-history"
					class="basket__container__header--options"
				>
					سفارشات پیشین
				</router-link>
			</div>
			<div class="basket__container__main">
				<div
					class="basket__container__main--empty"
					v-if="!basketBooks?.length"
				>
					سبد خرید شما خالی می‌باشد
				</div>
				<BasketBookCard
					v-if="!isFinalStep"
					v-for="book in basketBooks"
					:bookCardData="book"
				/>
				<div
					class="basket__container__main__info"
					v-else-if="basketBooks?.length"
				>
					<div class="basket__container__main__info--alert">
						در حال حاضر فقط امکان ارسال سفارش در شهر مشهد وجود دارد
					</div>
					<v-textarea
						base-color="var(--color-primary-main)"
						color="var(--color-primary-main)"
						v-model="address"
						label="آدرس"
						variant="filled"
						rows="3"
					></v-textarea>
					<v-text-field
						v-model="postalCode"
						base-color="var(--color-primary-main)"
						color="var(--color-primary-main)"
						label="کد پستی"
						variant="filled"
					></v-text-field>
				</div>
				<div
					class="basket__container__main--divider"
					v-if="basketBooks?.length"
				></div>
				<div
					class="basket__container__main__actions"
					v-if="basketBooks?.length"
				>
					<div class="basket__container__main__actions__price">
						<div
							class="basket__container__main__actions__price--text"
						>
							جمع سبد خرید
						</div>
						<div
							class="basket__container__main__actions__price--price"
						>
							{{ sumPriceComputed }}
						</div>
					</div>
					<BaseButton
						class="basket__container__main__actions__btn"
						:title="orderBtnTitleComputed"
						height="41px"
						background-color="var(--color-background-yellow)"
						:isLoading="loading"
						@click="finalizeOrder"
					/>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.basket {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	overflow-x: hidden;
	text-align: center;

	&__container {
		width: 100%;
		margin-top: 7rem;
		display: flex;
		flex-direction: column;

		&__header {
			width: 100%;
			display: flex;
			justify-content: space-between;
			align-items: center;

			&--title {
				font-weight: 700;
			}

			&--options {
				font-size: 0.8rem;
				padding: 5px 10px;
				color: var(--color-primary-main);
				border: 1px solid var(--color-background-yellow);
				border-radius: var(--border-radius-secondary);
				cursor: pointer;
			}
		}

		&__main {
			margin-top: 24px;
			width: 100%;
			display: flex;
			flex-direction: column;
			gap: 12px;

			&__info {
				margin: 2px 0 0 0;

				&--alert {
					margin-bottom: 12px;
					color: var(--color-background-red);
					text-align: center;
					font-size: 0.8rem;
					font-weight: 600;
				}
			}

			&--divider {
				margin: 10px auto;
				width: 100%;
				height: 1px;
				background-color: var(--color-background-light);
			}

			&__actions {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 8px 4px;

				&__price {
					&--text {
						font-size: 0.7rem;
						margin-bottom: 4px;
					}

					&--price {
						font-size: 0.9rem;
						font-weight: bold;
					}
				}

				&__btn {
					max-width: 150px;
					min-width: 150px;
					margin-top: 1rem;
					margin-right: auto;
				}
			}
		}
	}
}
</style>
