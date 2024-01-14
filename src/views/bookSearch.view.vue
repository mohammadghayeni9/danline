<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import mainLogoSVG from "@/components/svgs/main-logo.svg";
import BaseSearch from "@/components/Base/BaseSearch.vue";
import SearchBook from "@/components/tab/SearchBook.vue";
import BaseButton from "@/components/Base/BaseButton.vue";
import SearchTypes from "@/components/tab/SearchTypes.vue";
import ResultSearchCard from "@/components/book/ResultSearchCard.vue";
import loadingDots from "@/components/loadingDots.vue";
import loadingLogoWithText from "@/components/loadingLogoWithText.vue";
import BookHeaderPage from "@/components/book/BookHeaderPage.vue";
import SellBookHeaderPage from "@/components/book/SellBookHeaderPage.vue";
import { computed, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useBookStore } from "@/stores/book";
import CategoryCard from "@/components/category/CategoryCard.vue";

const router = useRouter();
const bookStore = useBookStore();

const searchInputValue = ref(null);
const activeSearch = ref(false);
const loading = ref(false);
const searchBooksResultComputed = computed(
	() => bookStore.searchBooksResult?.data
);
const subjectItemsComputed = computed(
	() => bookStore.subjectItems?.data?.data?.category
);

const goToDetailPageWithIdAndType = (id, key) => {
	const type = computeBookTypeByKey(key);
	router.push({ name: "book", params: { id }, query: { type } });
};

const searchBooks = async () => {
	if (searchInputValue.value) {
		try {
			loading.value = true;
			activeSearch.value = true;
			bookStore.searchInputValue = searchInputValue.value;
			bookStore
				.searchBooks(searchInputValue.value)
				.then(() => {
					loading.value = false;
				})
				.catch(() => (loading.value = false));
		} catch (error) {
			loading.value = false;
		}
	}
};

const searchCategoryBooks = async (value) => {
	try {
		loading.value = true;
		activeSearch.value = true;
		bookStore.searchInputValue = value;
		searchInputValue.value = value;
		bookStore
			.searchBooks(value)
			.then(() => {
				loading.value = false;
			})
			.catch(() => (loading.value = false));
	} catch (error) {
		loading.value = false;
	}
};

const searchingType = ref("all");
const setSearchType = (value) => {
	searchingType.value = value;
};
const searchBooksResultFilteredComputed = computed(() =>
	searchBooksResultComputed.value?.filter(
		(book) =>
			searchingType.value === book.kind || searchingType.value === "all"
	)
);

const computeBookTypeByKey = (key) => {
	switch (key) {
		case "B":
			return "book";
		case "H":
			return "handout";
		case "S":
			return "subject";
		case "A":
			return "author";
		default:
			return "notFound";
	}
};
const isBuyTabActive = ref(true);
const changeTab = (value) => {
	isBuyTabActive.value = value;
};

const goToBookSellForm = () => {
	router.push("/sell-book-form");
};

onMounted(() => {
	bookStore.getSubjectItems();
});
</script>

<template>
	<div class="book-search" @keyup.enter="searchBooks">
		<Background />
		<HeaderPage
			back-url="/"
			:rightSectionHeader="
				isBuyTabActive ? BookHeaderPage : SellBookHeaderPage
			"
		/>
		<div class="book-search__header" :class="{ active: activeSearch }">
			<mainLogoSVG class="book-search__header-logo" />
			<SearchBook
				class="book-search__header-tab"
				v-if="!activeSearch"
				@selectSearchType="changeTab"
			/>
			<BaseSearch
				v-if="isBuyTabActive"
				class="book-search__header-search mt-5"
				placeholder="عنوان کتاب، نام نویسنده..."
				v-model="searchInputValue"
				:buttonSearchIsVisible="activeSearch"
				:searchHandler="searchBooks"
			/>
			<BaseButton
				v-if="!activeSearch && isBuyTabActive"
				color="var(--color-text-white)"
				background-color="var(--color-background-main)"
				radius="15px"
				class="book-search_btn"
				title="جستجو"
				@click="searchBooks"
				height="40px"
			/>
			<BaseButton
				v-if="!isBuyTabActive"
				color="var(--color-text-white)"
				background-color="var(--color-background-main)"
				radius="15px"
				class="book-search__header--sell-btn"
				title="ثبت کتاب جدید"
				@click="goToBookSellForm"
				height="40px"
			/>
		</div>
		<div class="book-search__content" v-if="activeSearch">
			<loadingLogoWithText v-if="loading" />
			<div
				class="book-search__content_body"
				v-else-if="searchBooksResultFilteredComputed?.length"
			>
				<ResultSearchCard
					v-for="book in searchBooksResultFilteredComputed"
					:bookCardData="book"
					class="mb-3"
					@click="goToDetailPageWithIdAndType(book.id, book.kind)"
				/>
			</div>
			<div class="text-center" v-else>موردی یافت نشد</div>
		</div>
		<div class="book-search__content" v-else-if="isBuyTabActive">
			<div class="book-search__content--title">دسته‌بندی‌ ها</div>
			<div class="book-search__content__container">
				<CategoryCard
					class="book-search__content--category-card"
					v-for="subject in subjectItemsComputed"
					:categoryData="subject"
					@click="searchCategoryBooks(subject.name)"
				/>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.book-search {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	overflow-x: hidden;
	text-align: center;

	&__header {
		margin-top: 5rem;
		transition: all 0.4s ease;
		position: relative;

		&-logo {
			transition: all 0.2s ease;
			margin-bottom: 1rem;
			opacity: 1;
		}

		&-tab {
			display: flex;
			justify-content: center;
		}

		&.active {
			margin-top: -5rem;

			.book-search__header-logo {
				opacity: 0;
				margin-top: -6.5rem;
			}

			.book-search__header-search {
				margin-top: -6rem;
			}
		}

		&--sell-btn {
			font-size: 0.9rem;
			width: fit-content;
			margin: 2.5rem auto;
		}

		&-search {
			border: 1px solid var(--color-primary-main);
			padding: 5px;
		}

		.what-is-shabak {
			font-size: 12px;
			cursor: pointer;
			position: absolute;
			left: 0;
			margin-top: 10px;
			color: black;
			background: transparent;
		}
	}

	&_btn {
		width: 120px;
		margin: auto;
		margin-top: 20px;
		font-size: 0.9rem;
	}

	&__content {
		display: flex;
		flex-direction: column;
		row-gap: 1.15rem;
		padding: 1rem 0;

		&--title {
			color: var(--color-primary-text);
			font-size: 1.1rem;
			margin-left: auto;
			font-weight: bold;
		}

		&--category-card {
			flex-basis: 45%;
		}

		&_types {
			padding-bottom: 0.75rem;
		}

		&__container {
			margin-top: -10px;
			padding: 10px 4px 20px 4px;
			overflow-x: auto;
			display: flex;
			gap: 15px;
			margin-bottom: 1rem;
		}
	}
}
</style>
