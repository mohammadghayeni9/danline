<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import CollectingBookCard from "@/components/book/CollectingBookCard.vue";
import { useBookStore } from "@/stores/book.js";
import { useRoute } from "vue-router";
import { onMounted, computed } from "vue";

const bookStore = useBookStore();

const collectingBooksComputed = computed(
	() => bookStore.collectingBooks?.data?.data?.books
);

const getCollectingBooks = () => {
	bookStore.getCollectingBooks();
};

onMounted(() => {
	getCollectingBooks();
});
</script>

<template>
	<div class="book-collector">
		<Background />
		<HeaderPage back-url="/profile" />
		<div class="book-collector__container">
			<div class="book-collector__container--title">
				کتاب‌ها و جزوه‌ها ({{ collectingBooksComputed?.length }})
			</div>
			<div class="book-collector__container__orders">
				<div
					class="book-collector__container__orders--empty"
					v-if="!collectingBooksComputed?.length"
				>
					کتابی برای جمع‌آوری وجود ندارد
				</div>
				<div
					class="book-collector__container__orders__wrapper"
					v-for="book in collectingBooksComputed"
				>
					<CollectingBookCard
						:bookCardData="book"
						bookCardType="collecting"
					/>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.book-collector {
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
			margin-bottom: 2rem;
			display: flex;
			flex-direction: column;
			gap: 15px;

			&--empty {
				text-align: center;
			}
		}
	}
}
</style>
