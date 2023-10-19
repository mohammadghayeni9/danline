<script setup>
import BookProfile from "../BookProfile.vue";
import PersonalInfo from "@/components/profile/PersonalInfo.vue";
import BookList from "@/components/book/BookList.vue";
import apiConstants from "@/constants/api";
import basketIcon from "@/assets/icons/basket-header.png";
import BaseButton from "@/components/Base/BaseButton.vue";
import { useBookStore } from "@/stores/book.js";
import { computed, onMounted, ref } from "vue";
import { useToast } from "vue-toastification";

const bookStore = useBookStore();
const toast = useToast();

const bookDetailComputed = computed(
	() => bookStore.bookDetail?.data?.data?.book
);
const writerBooksComputed = computed(
	() => bookStore.writerDetail?.data?.data?.books
);
const subjectBooksComputed = computed(
	() => bookStore.subjectDetail?.data?.data?.books
);
const writerBooksFilteredComputed = computed(() =>
	writerBooksComputed.value?.filter(
		(book) => book.id != bookDetailComputed.value?.id
	)
);
const subjectBooksFilteredComputed = computed(() =>
	subjectBooksComputed.value?.filter(
		(book) => book.id != bookDetailComputed.value?.id
	)
);
const bookImageComputed = computed(
	() => apiConstants.baseURL + bookDetailComputed.value?.pictures?.[0]
);
const bookPriceComputed = computed(() =>
	Number(bookDetailComputed?.value?.price)?.toLocaleString("en-US")
);
const basketCountComputed = computed(() => bookStore.basket?.length)

const addBookToBasket = () => {
	isBookInBasket.value = true;
	bookStore.addBookToBasket(bookDetailComputed.value);
	toast.success("کتاب با موفقیت به سبد خرید اضافه شد");
};

const removeBookFromBasket = () => {
	isBookInBasket.value = false;
	bookStore.removeBookFromBasket(bookDetailComputed.value);
	toast.success("کتاب با موفقیت از سبد خرید حذف شد");
};

const showToastForDisableItems = () => {
	toast.info("در حال حاضر فقط امکان خرید یک نسخه از هر کتاب وجود دارد");
};

const isBookInBasket = computed(() =>
	bookStore.basket.some((book) => book.id == bookDetailComputed.value?.id)
);
onMounted(() => {
	if (localStorage.getItem("basket")) {
		bookStore.basket = JSON.parse(localStorage.getItem("basket"));
	}
});
</script>

<template>
	<div class="book-type">
		<div class="book-type__title">
			<BookProfile
				:image="bookImageComputed"
				:title="bookDetailComputed?.name"
				:author="bookDetailComputed?.writer"
			></BookProfile>
		</div>
		<PersonalInfo
			:information="bookDetailComputed"
			type="book"
			title="اطلاعات بیشتر"
		/>
		<div class="book-type__shop">
			<div class="book-type__shop--price">
				قیمت:
				{{ bookPriceComputed }}
				ریال
			</div>
			<div class="book-type__shop__basket">
				<BaseButton
					v-if="!isBookInBasket"
					class="book-type__shop__basket--btn"
					title="افزودن به سبد"
					height="38px"
					background-color="var(--color-background-yellow)"
					:isLoading="loading"
					@click="addBookToBasket"
				/>
				<div v-else class="book-type__shop__basket__status">
					<span class="book-type__shop__basket__status--plus-icon" @click="showToastForDisableItems">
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
					<span class="book-type__shop__basket__status--count">
						1
					</span>
					<span
						class="book-type__shop__basket__status--minuse-icon"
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
				<!-- <span>{{ basketTextComputed }}</span>
				<img :src="basketIcon" alt="" /> -->
			</div>
		</div>
		<BookList
			title="از همین نویسنده"
			v-if="writerBooksFilteredComputed?.length"
			:books="writerBooksFilteredComputed"
		></BookList>
		<BookList
			title="با همین موضوع"
			v-if="subjectBooksFilteredComputed?.length"
			:books="subjectBooksFilteredComputed"
		></BookList>
	</div>
</template>

<style lang="scss" scoped>
.book-type {
	&__title {
		display: flex;
		justify-content: center;
		align-items: center;
		margin: 0 0 18px 0;
	}

	&__shop {
		width: 100%;
		margin: 18px 0;
		padding: 6px 14px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-radius: var(--border-radius-primary);
		background-color: var(--color-background-lighter);
		font-size: 0.9rem;
		box-shadow: var(--box-shadow-secondary);

		&__basket {
			max-height: 40px;
			&--btn {
				box-shadow: none;
			}

			&__status {
				display: flex;
				align-items: center;
				// background-color: white;
				// box-shadow: var(--box-shadow-secondary);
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
</style>
