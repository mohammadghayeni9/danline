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
import BookHeaderPage from "@/components/book/BookHeaderPage.vue";
import SellBookHeaderPage from "@/components/book/SellBookHeaderPage.vue";
import { computed, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useBookStore } from "@/stores/book";

const router = useRouter();
const bookStore = useBookStore();

const searchInputValue = ref(null);
const activeSearch = ref(false);
const loading = ref(false);

</script>

<template>
	<div class="book-search">
		<Background />
		<HeaderPage back-url="/book-search" :rightSectionHeader="SellBookHeaderPage" />
        <div>لطفا اطلاعات مورد نظر را تکمیل نمایید:</div>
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
}
</style>
