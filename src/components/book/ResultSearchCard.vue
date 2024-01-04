<script setup>
import { computed, toRefs } from "vue";
import apiConstants from "@/constants/api";

const props = defineProps({
	bookCardData: {
		type: Object,
		default: {},
	},
});

const { bookCardData } = toRefs(props);

const bookImageComputed = computed(() =>
	Array.isArray(bookCardData.value?.pictures)
		? apiConstants.baseURL + bookCardData.value?.pictures?.[0]
		: apiConstants.baseURL + bookCardData.value?.pictures
);
</script>

<template>
	<div class="book-card">
		<img :src="bookImageComputed" alt="" />
		<div class="book-card__content">
			<div class="book-card__content--title">
				{{
					bookCardData.name?.length > 48
						? bookCardData.name?.slice(0, 48) + " ..."
						: bookCardData.name
				}}
			</div>
			<div class="book-card__content--author">
				{{ bookCardData?.writer }}
			</div>
			<div class="book-card__content--category">
				{{ bookCardData?.category }}
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
.book-card {
	background-color: var(--color-background-lighter);
	border-radius: var(--border-radius-secondary);
	display: flex;
	justify-content: flex-start;
	align-items: center;
	gap: 10px;
	padding: 6px;
	cursor: pointer;
	box-shadow: var(--box-shadow-secondary);
	width: 100%;

	img {
		min-width: 70px;
		max-width: 70px;
		min-height: 90px;
		max-height: 90px;
		object-fit: contain;
		border-radius: var(--border-radius-secondary);
		border: 2px solid var(--color-background-yellow);
	}

	&__content {
		display: flex;
		flex-direction: column;
		text-align: start;
		gap: 6px;
		width: 100%;

		&--title {
			font-size: 0.9rem;
			color: black;
		}

		&--author {
			font-size: 0.7rem;
		}

		&--category {
			font-size: 0.7rem;
		}
	}
}
</style>
