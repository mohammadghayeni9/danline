<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import SubjectType from "@/components/book/pages/SubjectType.vue";
import AuthorType from "@/components/book/pages/AuthorType.vue";
import BookType from "@/components/book/pages/BookType.vue";
import { useRoute } from "vue-router";
import { useBookStore } from "@/stores/book.js";
import { computed, onMounted } from "vue";
import BookHeaderPage from "@/components/book/BookHeaderPage.vue";
import { useGlobalStore } from "@/stores/global";

const route = useRoute();
const bookStore = useBookStore();
const globalStore = useGlobalStore();

const activePageType = computed(() => {
	switch (route.query.type) {
		case "subject":
			return SubjectType;
		case "writer":
			return AuthorType;
		case "book":
			return BookType;
		case "handout":
			return BookType;
		default:
			return null;
	}
});

const bookDetailComputed = computed(
	() => bookStore.bookDetail?.data?.data?.book
);

const getBookDetail = async () => {
	try {
		await bookStore.getBookDetail(route.params.id);
	} catch (error) {
		console.log(error.response);
	}
};

const getWriterDetail = async () => {
	try {
		bookStore.getWriterDetail(bookDetailComputed.value?.writer);
	} catch (error) {
		console.log(error.response);
	}
};

const getSubjectDetail = async () => {
	try {
		bookStore.getSubjectDetail(bookDetailComputed.value?.category);
	} catch (error) {
		console.log(error.response);
	}
};

onMounted(async () => {
	globalStore.visibleLoading();
	await getBookDetail();
	await getWriterDetail();
	await getSubjectDetail();
	globalStore.inVisibleLoading();
});
</script>

<template>
	<div class="books">
		<Background />
		<HeaderPage
			:searchInput="false"
			back-url="/book-search"
			:rightSectionHeader="BookHeaderPage"
		/>
		<div class="books_wrapper">
			<component :is="activePageType"></component>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.books {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	text-align: center;

	&_wrapper {
		margin-top: 0.5rem;
	}
}
</style>
