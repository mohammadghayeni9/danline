<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import CollectingBookCard from "@/components/book/CollectingBookCard.vue";
import { useBookStore } from "@/stores/book.js";
import { onMounted, computed, ref, watch } from "vue";

const bookStore = useBookStore();

const waitingBooksComputed = computed(
	() => bookStore.waitingBooks?.data?.data?.books
);

const collectingBooksComputed = computed(
	() => bookStore.collectingBooks?.data?.data?.books
);

const filteredBooksComputed = computed(() => {
	switch (category.value) {
		case "new":
			return waitingBooksComputed?.value?.filter(
				(book) => book.status == "W"
			);
		case "confirm":
			return collectingBooksComputed?.value;
		case "reject":
			return waitingBooksComputed?.value?.filter(
				(book) => book.status == "E"
			);
		default:
			return [];
	}
});

const category = ref("new");

const getWaitingBooks = () => {
	bookStore.getWaitingBooks();
};

const getCollectingBooks = () => {
	bookStore.getCollectingBooks();
};

const watchChangeTab = () => {
	watch(
		category,
		() => {
			getWaitingBooks();
			getCollectingBooks();
		},
		{ immediate: true }
	);
};

onMounted(() => {
	watchChangeTab();
});
</script>

<template>
	<div class="book-recipient">
		<Background />
		<HeaderPage back-url="/profile" />
		<div class="book-recipient__container">
			<div class="book-recipient__container--title">
				کتاب‌ها و جزوه‌ها ({{ filteredBooksComputed?.length ?? 0 }})
			</div>
			<div class="book-recipient__container__orders">
				<div class="book-recipient__container__orders__category">
					<v-radio-group
						v-model="category"
						inline
						class="book-recipient__container__orders__category__wrapper"
					>
						<v-radio label="جدید" value="new"></v-radio>
						<v-radio label="تحویل شده" value="confirm"></v-radio>
						<v-radio label="رد شده" value="reject"></v-radio>
					</v-radio-group>
				</div>
				<div
					class="book-recipient__container__orders--empty"
					v-if="!filteredBooksComputed?.length"
				>
					کتابی برای تحویل وجود ندارد
				</div>
				<div
					class="book-recipient__container__orders__wrapper"
					v-for="book in filteredBooksComputed"
				>
					<CollectingBookCard
						:bookCardData="book"
						bookCardType="receiving"
					/>
				</div>
			</div>
		</div>
	</div>
</template>

<style>
.book-recipient .v-input__control {
	width: 100%;
}

.book-recipient .v-selection-control-group {
	width: 100%;
	display: flex;
	justify-content: space-around;
}
</style>

<style lang="scss" scoped>
.book-recipient {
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

		&__orders {
			margin-top: 24px;
			margin-bottom: 2rem;
			display: flex;
			flex-direction: column;
			gap: 15px;

			&--empty {
				text-align: center;
			}

			&__category {
				display: flex;
				width: 100%;

				&__wrapper {
					display: flex;
					width: 100%;
					justify-content: space-around;
				}
			}
		}
	}
}
</style>
