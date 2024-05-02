<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import SellBookCard from "@/components/book/SellBookCard.vue";
import { useBookStore } from "@/stores/book.js";
import { useGlobalStore } from "@/stores/global";
import { onMounted, computed } from "vue";

const bookStore = useBookStore();
const globalStore = useGlobalStore();

const salesBooksComputed = computed(() => bookStore.salesBooks?.data?.data?.books);

const getSalesBooks = async () => {
	await bookStore.getSalesBooks();
};

onMounted(async () => {
	globalStore.visibleLoading();
	await getSalesBooks();
	globalStore.inVisibleLoading();
});
</script>

<template>
	<div class="sell-book-list">
		<Background />
		<HeaderPage back-url="/book-search" />
		<div class="sell-book-list__container">
			<div class="sell-book-list__container--title">سبد فروش</div>
			<div class="sell-book-list__container__books">
				<div
					class="sell-book-list__container__books--empty"
					v-if="!salesBooksComputed?.length"
				>
					تا به حال کتابی برای فروش ثبت نکرده‌اید
				</div>
				<div
					class="sell-book-list__container__books__wrapper"
					v-for="book in salesBooksComputed"
				>
					<SellBookCard :bookCardData="book" />
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.sell-book-list {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;

	&__container {
		&--title {
			font-size: 1rem;
			font-weight: 700;
			margin-top: 7rem;
		}

		&__books {
			margin-top: 24px;
			display: flex;
			flex-direction: column;
			gap: 15px;
            padding-bottom: 3rem;

			&--empty {
				text-align: center;
			}
		}
	}
}
</style>
