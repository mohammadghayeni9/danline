<script setup>
import { useBookStore } from "@/stores/book.js";
import { toRefs, computed } from "vue";
import apiConstants from "@/constants/api";
import { useToast } from "vue-toastification";

const toast = useToast();
const props = defineProps({
	bookCardData: {
		type: Object,
		default: {},
	},
	isCounterVisible: {
		type: Boolean,
		default: true
	}
});
const { bookCardData } = toRefs(props);
const bookStore = useBookStore();

const bookImageComputed = computed(
	() => Array.isArray(bookCardData.value?.pictures) ? (apiConstants.baseURL + bookCardData.value?.pictures?.[0]) : (apiConstants.baseURL + bookCardData.value?.pictures) 
);
const bookPriceComputed = computed(() =>
	Number(bookCardData?.value?.price)?.toLocaleString("en-US")
);
const removeBookFromBasket = () => {
	bookStore.removeBookFromBasket(bookCardData.value);
};
const showToastForDisableItems = () => {
	toast.info("در حال حاضر فقط امکان خرید یک نسخه از هر کتاب وجود دارد");
};
</script>

<template>
	<div class="basket-book-card">
		<div class="basket-book-card__info">
			<img
				class="basket-book-card__info--image"
				:src="bookImageComputed"
				alt=""
			/>
			<div class="basket-book-card__info__container">
				<div class="basket-book-card__info__container--name">
					{{ bookCardData?.name }}
				</div>
				<div class="basket-book-card__info__container--author">
					{{ bookCardData?.writer }}
				</div>
				<div class="basket-book-card__info__container__counter-price">
					<div
						class="basket-book-card__info__container__counter-price--price"
					>
						{{ bookPriceComputed }}
						تومان
					</div>
					<div
						v-if="isCounterVisible"
						class="basket-book-card__info__container__counter-price__basket"
					>
						<div
							class="basket-book-card__info__container__counter-price__basket__status"
						>
							<span
								class="basket-book-card__info__container__counter-price__basket__status--plus-icon"
								@click="showToastForDisableItems"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="10px"
									height="10px"
									viewBox="0 0 24 24"
									fill="none"
								>
									<path
										d="M4 12H20M12 4V20"
										stroke="var(--color-background-yellow)"
										stroke-width="3"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
								</svg>
							</span>
							<span
								class="basket-book-card__info__container__counter-price__basket__status--count"
							>
								1
							</span>
							<span
								class="basket-book-card__info__container__counter-price__basket__status--minuse-icon"
								@click="removeBookFromBasket"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									xmlns:xlink="http://www.w3.org/1999/xlink"
									fill="var(--color-background-yellow)"
									version="1.1"
									id="Capa_1"
									width="9px"
									height="9px"
									viewBox="0 0 83 83"
									xml:space="preserve"
								>
									<g>
										<path
											d="M81,36.166H2c-1.104,0-2,0.896-2,2v6.668c0,1.104,0.896,2,2,2h79c1.104,0,2-0.896,2-2v-6.668   C83,37.062,82.104,36.166,81,36.166z"
										/>
									</g>
								</svg>
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.basket-book-card {
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	border-radius: var(--border-radius-primary);
	box-shadow: var(--box-shadow-primary);
	background-color: var(--color-background-lighter);
	padding: 8px;

	&__info {
		display: flex;
		flex-direction: row;
		align-items: end;
		gap: 12px;

		&--image {
			min-width: 70px;
			max-width: 70px;
			min-height: 90px;
			max-height: 90px;
			object-fit: contain;
			border-radius: var(--border-radius-secondary);
			border: 2px solid var(--color-background-yellow);
		}

		&__container {
			width: 100%;
			display: flex;
			flex-direction: column;
			align-items: start;

			&--name {
				font-size: 0.9rem;
				font-weight: bold;
				margin-bottom: 2px;
			}

			&--author {
				font-size: 0.8rem;
			}

			&__counter-price {
				width: 100%;
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				align-items: baseline;

				&--price {
					font-size: 0.8rem;
					margin: 12px 0 6px 0;
				}

				&__basket {
					max-height: 40px;
					&--btn {
						box-shadow: none;
					}

					&__status {
						display: flex;
						align-items: center;
						border: 1px solid var(--color-text-secondary);
						border-radius: var(--border-radius-primary);
						padding: 8px 16px;
						color: var(--color-background-yellow);
						gap: 25px;
						font-size: 0.9rem;

						&--plus-icon {
							display: flex;
							align-items: center;
							justify-content: center;
							margin: auto;
							max-height: 10px;
							transform: scale(1.75);
							cursor: pointer;
						}

						&--count {
							transform: scale(1.5);
							color: var(--color-text-secondary);
						}

						&--minuse-icon {
							display: flex;
							align-items: center;
							justify-content: center;
							margin: auto;
							max-height: 10px;
							transform: scale(1.75);
							cursor: pointer;
						}
					}
				}
			}
		}
	}
}
</style>
