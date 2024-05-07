<script setup>
import { toRefs, computed } from "vue";
import apiConstants from "@/constants/api";
import bookPlaceholderImage from "@/assets/images/book-placeholder.png";
import { useBookStore } from "@/stores/book.js";
import { useGlobalStore } from "@/stores/global";
import { useToast } from "vue-toastification";

const bookStore = useBookStore();
const globalStore = useGlobalStore();
const toast = useToast();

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

const statusKeyComputed = computed(() => bookCardData?.value?.status);
const statusComputed = computed(
	() => apiConstants["status"][statusKeyComputed?.value]
);

const kindComputed = computed(() =>
	bookCardData?.value?.kind == "B" ? "کتاب " : "جزوه "
);

const removeBtnTextComputed = computed(() => {
	if (statusKeyComputed?.value == "W") {
		return "حذف";
	} else if (
		statusKeyComputed?.value == "C" ||
		statusKeyComputed?.value == "A"
	) {
		return "انصراف از فروش";
	}
});

const removeMyBook = async () => {
	bookStore
		.removeMyBook(bookCardData.value.id)
		.then(() => {
			if (bookStore?.removeBookStatus?.status == 200) {
				toast.success(bookStore.removeBookStatus.data.data.msg);
			} else {
				toast.info(bookStore.removeBookStatusError.data.error.msg);
			}
		})
		.catch(() => {});
};

const removeBook = async () => {
	globalStore.visibleLoading();
	await removeMyBook();
	await bookStore.getSalesBooks();
	globalStore.inVisibleLoading();
};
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
					{{ bookCardData?.name }}
				</div>
				<div class="sell-book-card__info__container--author">
					{{ bookCardData?.writer }}
				</div>
				<div class="sell-book-card__info__container__counter-price">
					{{ bookPriceComputed }}
					تومان
				</div>
			</div>
			<div class="sell-book-card__info__actions">
				<div class="sell-book-card__info__actions--status">
					{{ statusComputed }}
				</div>
				<div
					v-if="
						statusKeyComputed == 'W' ||
						statusKeyComputed == 'C' ||
						statusKeyComputed == 'A'
					"
					class="sell-book-card__info__actions__btn-wrapper"
				>
					<button @click="removeBook">{{ removeBtnTextComputed }}</button>
				</div>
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
		align-items: center;
		gap: 12px;
		height: 100%;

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
				font-size: 0.8rem;
				font-weight: bold;
				margin-bottom: 2px;
				white-space: nowrap;
				text-overflow: ellipsis;
				max-width: calc(90px + 3vw);
				overflow: hidden;
			}

			&--author {
				font-size: 0.75rem;
				white-space: nowrap;
				text-overflow: ellipsis;
				max-width: calc(90px + 3vw);
				overflow: hidden;
			}

			&__counter-price {
				width: 100%;
				font-size: 0.75rem;
				margin: 12px 0 6px 0;
			}
		}

		&__actions {
			display: flex;
			flex-direction: column;
			align-items: end;
			justify-content: space-between;
			height: 100%;
			margin-bottom: auto;

			&--status {
				font-size: 0.75rem;
				padding: 5px 8px;
				border: 1px solid var(--color-background-yellow);
				border-radius: var(--border-radius-secondary);
				color: var(--color-primary-main);
				white-space: nowrap;
				min-height: 25%;
				
			}

			&__btn-wrapper {
				display: flex;
				justify-content: end;
				flex-grow: 1;
				min-height: 58px;
				align-self: end;
				margin-top: auto;

				button {
					display: flex;
					margin-top: auto;
					justify-content: end;
					padding: 4px 15px;
					font-size: 0.75rem;
					color: var(--color-text-white);
					background-color: var(--color-background-red);
					border-radius: var(--border-radius-secondary);
					white-space: nowrap;
					cursor: pointer;
				}
			}
		}
	}
}
</style>
