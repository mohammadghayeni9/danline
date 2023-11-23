<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import WaitingBookCard from "@/components/book/WaitingBookCard.vue";
import { useBookStore } from "@/stores/book.js";
import { useRoute } from "vue-router";
import { onMounted, computed } from "vue";

const bookStore = useBookStore();

const waitingBooksComputed = computed(() => bookStore.waitingBooks?.data?.data?.books);

const getWaitingBooks = () => {
	bookStore.getWaitingBooks();
};

onMounted(() => {
	getWaitingBooks();
});
</script>

<template>
	<div class="book-recipient">
		<Background />
		<HeaderPage back-url="/profile" />
		<div class="book-recipient__container">
			<div class="book-recipient__container--title">کتاب‌ها</div>
			<div class="book-recipient__container__orders">
				<div
					class="book-recipient__container__orders--empty"
					v-if="!waitingBooksComputed?.length"
				>
					کتابی برای تحویل وجود ندارد
				</div>
				<div
					class="book-recipient__container__orders__wrapper"
					v-for="book in waitingBooksComputed"
				>
				<WaitingBookCard :bookCardData="book" />
					{{ book }}
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.book-recipient {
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
