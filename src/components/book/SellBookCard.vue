<script setup>
import { toRefs, computed } from "vue";
import apiConstants from "@/constants/api";
import bookPlaceholderImage from "@/assets/images/book-placeholder.png";

const props = defineProps({
	bookCardData: {
		type: Object,
		default: {},
	},
});
const { bookCardData } = toRefs(props);

const bookImageComputed = computed(() =>
	bookCardData.value?.pictures?.length > 0
		? Array.isArray(bookCardData.value?.pictures)
			? apiConstants.baseURL + bookCardData.value?.pictures?.[0]
			: apiConstants.baseURL + bookCardData.value?.pictures
		: bookPlaceholderImage
);
const bookPriceComputed = computed(() =>
	Number(bookCardData?.value?.price)?.toLocaleString("en-US")
);

const statusComputed = computed(
	() => apiConstants["status"][bookCardData?.value?.status]
);

const kindComputed = computed(() =>
	bookCardData?.value?.kind == "B" ? "کتاب " : "جزوه "
);
</script>

<template>
	<div class="sell-book-card">
		<div class="sell-book-card__info">
			<img
				class="sell-book-card__info--image"
				:src="bookImageComputed"
				alt=""
			/>
			<div class="sell-book-card__info__container">
				<div class="sell-book-card__info__container--name">
					{{ kindComputed }} {{ bookCardData?.name }}
				</div>
				<div class="sell-book-card__info__container--author">
					{{ bookCardData?.writer }}
				</div>
				<div class="sell-book-card__info__container__counter-price">
					{{ bookPriceComputed }}
					تومان
				</div>
			</div>
			<div class="sell-book-card__info--status">
				{{ statusComputed }}
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.sell-book-card {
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
		align-items: start;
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
			justify-content: space-between;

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
				font-size: 0.8rem;
				margin: 12px 0 6px 0;
			}
		}

		&--status {
			font-size: 0.8rem;
			padding: 4px 8px;
			border: 1px solid var(--color-background-yellow);
			border-radius: var(--border-radius-secondary);
			color: var(--color-primary-main);
			white-space: nowrap;
		}
	}
}
</style>
