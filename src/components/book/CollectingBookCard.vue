<script setup>
import { useBookStore } from "@/stores/book.js";
import { toRefs, computed, ref } from "vue";
import apiConstants from "@/constants/api";
import { useToast } from "vue-toastification";
import VerifyPopup from "@/components/VerifyPopup.vue";

const toast = useToast();
const props = defineProps({
	bookCardData: {
		type: Object,
		default: {},
	},
	bookCardType: {
		type: String,
	},
});
const { bookCardData, bookCardType } = toRefs(props);
const bookStore = useBookStore();

const bookImageComputed = computed(() =>
	Array.isArray(bookCardData.value?.pictures)
		? apiConstants.baseURL + bookCardData.value?.pictures?.[0]
		: apiConstants.baseURL + bookCardData.value?.pictures
);

const statusComputed = computed(
	() => apiConstants["status"][bookCardData?.value?.status]
);

const kindComputed = computed(() =>
	bookCardData?.value?.kind == "B" ? "کتاب " : "جزوه "
);

const popupTextRef = ref("آیا اطمینان دارید؟");
const isVerificationPopupOpen = ref(false);

const verifyBook = async () => {
	if (bookCardType.value == "collecting") {
		await bookStore.collectBook(bookCardData.value?.id);
		if (bookStore.bookStatus?.status == 200) {
			await bookStore.getCollectingBooks();
			toast.success("جمع‌آوری کتاب با موفقیت ثبت شد");
		} else {
			toast.error("مشکلی رخ داده است لطفا مجدد تلاش کنید");
		}
	} else if (bookCardType.value == "receiving") {
		await bookStore.receiveBook(bookCardData.value?.id);
		if (bookStore.bookStatus?.status == 200) {
			await bookStore.getWaitingBooks();
			toast.success("تحویل کتاب با موفقیت ثبت شد");
		} else {
			toast.error("مشکلی رخ داده است لطفا مجدد تلاش کنید");
		}
	}
	isVerificationPopupOpen.value = false;
};
const rejectBook = async () => {
	await bookStore.rejectBook(bookCardData.value?.id, bookCardType.value);
	if (bookCardType.value == "collecting") {
		if (bookStore.bookStatus?.status == 200) {
			await bookStore.getCollectingBooks();
			toast.success("رد کتاب با موفقیت ثبت شد");
		} else {
			toast.error("مشکلی رخ داده است لطفا مجدد تلاش کنید");
		}
	} else if (bookCardType.value == "receiving") {
		if (bookStore.bookStatus?.status == 200) {
			await bookStore.getWaitingBooks();
			toast.success("رد کتاب با موفقیت ثبت شد");
		} else {
			toast.error("مشکلی رخ داده است لطفا مجدد تلاش کنید");
		}
	}
	isVerificationPopupOpen.value = false;
};

const actionComputed = () => {
	if (isVerifyAction.value) {
		verifyBook();
	} else {
		rejectBook();
	}
};

const isVisibleActionBtnComputed = computed(
	() =>
		bookCardType.value == "collecting" ||
		(bookCardType.value == "receiving" && bookCardData.value.status == "W")
);

const isVerifyAction = ref(null);

const openVerificationPopup = (isVerify) => {
	popupTextRef.value =
		"آیا از " +
		(isVerify ? "تایید " : "رد ") +
		kindComputed.value +
		" " +
		bookCardData.value?.name +
		" اطمینان دارید؟";
	isVerifyAction.value = isVerify;
	isVerificationPopupOpen.value = true;
};
</script>

<template>
	<div class="collecting-book-card">
		<img
			class="collecting-book-card--image"
			:src="bookImageComputed"
			alt=""
		/>
		<div class="collecting-book-card__info">
			<div class="collecting-book-card__info__container">
				<div class="collecting-book-card__info__container__wrapper">
					<div
						class="collecting-book-card__info__container__wrapper--name"
					>
						{{ kindComputed }} {{ bookCardData?.name }}
					</div>
					<div
						class="collecting-book-card__info__container__wrapper--author"
					>
						{{ bookCardData?.owner?.first_name }}
						{{ bookCardData?.owner?.last_name }}
					</div>
					<div
						class="collecting-book-card__info__container__wrapper--author"
					>
						وضعیت: {{ bookCardData?.quality }}
					</div>
				</div>
				<div class="collecting-book-card__info__container--status">
					{{ statusComputed }}
				</div>
			</div>
			<div class="collecting-book-card__actions" v-if="isVisibleActionBtnComputed">
				<div
					v-if="bookCardType == 'receiving'"
					@click="openVerificationPopup(false)"
					class="collecting-book-card__actions--no-btn"
				>
					رد {{ kindComputed }}
				</div>
				<div
					@click="openVerificationPopup(true)"
					class="collecting-book-card__actions--yes-btn"
				>
					تایید {{ kindComputed }}
				</div>
			</div>
		</div>
		<VerifyPopup
			v-if="isVerificationPopupOpen"
			:popupText="popupTextRef"
			@verifyAction="actionComputed"
			@cancelAction="() => (isVerificationPopupOpen = false)"
		/>
	</div>
</template>

<style lang="scss" scoped>
.collecting-book-card {
	display: flex;
	justify-content: flex-start;
	border-radius: var(--border-radius-primary);
	box-shadow: var(--box-shadow-primary);
	background-color: var(--color-background-lighter);
	padding: 8px;
	gap: 12px;
	position: relative;
	align-items: center;

	&--image {
		min-width: 70px;
		max-width: 70px;
		min-height: 90px;
		max-height: 90px;
		object-fit: contain;
		border-radius: var(--border-radius-secondary);
		border: 2px solid var(--color-background-yellow);
	}

	&__info {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 12px;
		width: 100%;

		&__container {
			width: 100%;
			display: flex;
			align-items: start;
			gap: 12px;

			&__wrapper {
				flex-grow: 1;

				&--name {
					font-size: 0.9rem;
					font-weight: bold;
					margin-bottom: 2px;
				}

				&--author {
					font-size: 0.8rem;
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

	&__actions {
		display: flex;
		align-items: end;
		justify-content: end;
		gap: 12px;

		&--no-btn {
			padding: 4px 15px;
			font-size: 0.82rem;
			color: var(--color-text-white);
			background-color: var(--color-background-red);
			border-radius: var(--border-radius-secondary);
			white-space: nowrap;
			cursor: pointer;
		}

		&--yes-btn {
			padding: 4px 15px;
			font-size: 0.82rem;
			color: var(--color-text-white);
			background-color: var(--color-background-green);
			border-radius: var(--border-radius-secondary);
			white-space: nowrap;
			cursor: pointer;
		}
	}
}
</style>
