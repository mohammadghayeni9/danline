<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import cameraImage from "@/assets/images/camera.png";
import SellBookHeaderPage from "@/components/book/SellBookHeaderPage.vue";
import { computed, ref, onMounted, reactive } from "vue";
import { useRouter } from "vue-router";
import { useBookStore } from "@/stores/book";
import { useGlobalStore } from "@/stores/global";
import { useToast } from "vue-toastification";
import BaseButton from "@/components/Base/BaseButton.vue";
import RulePopup from "@/components/popup/RulePopup.vue";

const router = useRouter();
const bookStore = useBookStore();
const globalStore = useGlobalStore();
const toast = useToast();

const coverPicture = ref(null);
const certificatePicture = ref(null);
const otherPicture = ref(null);
const uploadedPictures = ref([]);
const isOpenRulePopup = ref(false);

const bookData = reactive({
	title: "",
	author: "",
	subject: "",
	price: null,
	status: "",
	description: "",
	kind: "",
});

const statusItems = computed(
	() => bookStore.statusItems?.data?.data?.quality_list
);
const subjectItems = computed(
	() => bookStore.subjectItems?.data?.data?.category
);
const kindItems = ref([
	{ title: "کتاب", value: "B" },
	{ title: "جزوه", value: "H" },
]);

const isCheckedRules = ref(false);

const saveBookForSale = () => {
	if (bookData.title) {
		if (bookData.author) {
			if (bookData.price && bookData.price >= 0) {
				if (bookData.kind) {
					if (bookData.subject) {
						if (bookData.status) {
							if (bookData.description) {
								if (
									uploadedPictures.value[0] &&
									uploadedPictures.value[1]
								) {
									if (isCheckedRules.value) {
										globalStore.visibleLoading();
										bookStore
											.saveBookForSale(bookData)
											.then(async () => {
												if (
													bookStore.sellBookData
														?.status == 200
												) {
													for (const picture of uploadedPictures.value) {
														const bookId =
															bookStore
																.sellBookData
																.data.data
																.book_id;
														await uploadBookPicture(
															picture,
															bookId
														);
													}
													toast.success(
														"محصول با موفقیت ثبت شد\n وضعیت محصولات ثبت‌شده توسط شما در سبد فروش شما قابل مشاهده‌می‌باشد"
													);
													router.push("/sell-basket");
													globalStore.inVisibleLoading();
												} else {
													toast.error(
														"مشکلی رخ داده‌است لطفا دقایقی بعد مجددا تلاش کنید"
													);
													globalStore.inVisibleLoading();
												}
											})
											.catch((error) => {
												toast.error(
													"مشکلی رخ داده‌است لطفا دقایقی بعد مجددا تلاش کنید"
												);
												globalStore.inVisibleLoading();
											});
									} else {
										toast.error(
											"تایید قوانین انجام نشده است"
										);
									}
								} else {
									toast.error(
										"بارگذاری دو عکس اول الزامی می‌باشد "
									);
								}
							} else {
								toast.error(
									"لطفا توضیحاتی در رابطه با محصول وارد کنید"
								);
							}
						} else {
							toast.error("لطفا وضعیت محصول را وارد کنید");
						}
					} else {
						toast.error("لطفا موضوع محصول را وارد کنید");
					}
				} else {
					toast.error("لطفا نوع محصول را مشخص کنید");
				}
			} else {
				toast.error("لطفا قیمت محصول را به درستی وارد کنید");
			}
		} else {
			toast.error("لطفا نویسنده محصول را وارد کنید");
		}
	} else {
		toast.error("لطفا عنوان محصول را وارد کنید");
	}
};

const uploadBookPicture = async (picture, bookId) => {
	if (picture) {
		const formData = new FormData();
		formData.append("picture", picture);
		formData.append("book_id", bookId);
		await bookStore.uploadBookPicture(formData);
	}
};

const uploadCover = (event) => {
	uploadedPictures.value[0] = event.target?.files?.[0];
	let reader = new FileReader();
	reader.readAsDataURL(uploadedPictures.value[0]);
	reader.onload = function () {
		coverPicture.value = reader.result;
	};
};

const uploadCertificate = (event) => {
	uploadedPictures.value[1] = event.target?.files?.[0];
	let reader = new FileReader();
	reader.readAsDataURL(uploadedPictures.value[1]);
	reader.onload = function () {
		certificatePicture.value = reader.result;
	};
};

const uploadOtherPicture = (event) => {
	uploadedPictures.value[2] = event.target?.files?.[0];
	let reader = new FileReader();
	reader.readAsDataURL(uploadedPictures.value[2]);
	reader.onload = function () {
		otherPicture.value = reader.result;
	};
};

onMounted(() => {
	bookStore.getStatusItems();
	bookStore.getSubjectItems();
});
</script>

<template>
	<div class="sell-book-form">
		<Background />
		<HeaderPage
			back-url="/book-search"
			:rightSectionHeader="SellBookHeaderPage"
		/>
		<div class="sell-book-form__header">
			لطفا اطلاعات مورد نظر را تکمیل نمایید
		</div>
		<div class="sell-book-form__form">
			<v-text-field
				v-model="bookData.title"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="عنوان *"
				variant="underlined"
			></v-text-field>
			<v-text-field
				v-model="bookData.author"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="نویسنده *"
				variant="underlined"
			></v-text-field>
			<v-text-field
				v-model="bookData.price"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-text-primary)"
				label="قیمت(تومان) *"
				variant="underlined"
			></v-text-field>
			<v-select
				v-model="bookData.kind"
				:items="kindItems"
				class="sell-book-form__form--title"
				item-value="value"
				item-title="title"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="نوع *"
				variant="underlined"
				dir="rtl"
			></v-select>
			<v-select
				v-model="bookData.subject"
				:items="subjectItems"
				class="sell-book-form__form--title"
				item-value="id"
				item-title="name"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="موضوع *"
				variant="underlined"
				dir="rtl"
			></v-select>
			<v-select
				v-model="bookData.status"
				:items="statusItems"
				class="sell-book-form__form--title"
				item-value="id"
				item-title="name"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="وضعیت *"
				variant="underlined"
				dir="rtl"
			></v-select>
			<v-text-field
				v-if="bookData.kind == 'H'"
				v-model="bookData.course"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-text-primary)"
				label="درس مرتبط"
				variant="underlined"
			></v-text-field>
			<v-textarea
				v-model="bookData.description"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="توضیحات *"
				variant="underlined"
			></v-textarea>
		</div>
		<div class="sell-book-form__pictures">
			<div class="sell-book-form__pictures--header">تصاویر</div>
			<div class="sell-book-form__pictures__wrapper">
				<div class="sell-book-form__pictures__wrapper__picture-box">
					<img
						v-if="coverPicture"
						:src="coverPicture"
						class="sell-book-form__pictures__wrapper__picture-box--image"
					/>
					<label
						for="cover-image"
						class="sell-book-form__pictures__wrapper__picture-box--upload"
					>
						<img :src="cameraImage" />
					</label>
					<span
						class="sell-book-form__pictures__wrapper__picture-box--title"
					>
						جلد کتاب *
					</span>
					<input
						type="file"
						@change="uploadCover"
						hidden
						id="cover-image"
						capture="user"
						accept="image/*"
					/>
				</div>
				<div class="sell-book-form__pictures__wrapper__picture-box">
					<img
						v-if="certificatePicture"
						:src="certificatePicture"
						class="sell-book-form__pictures__wrapper__picture-box--image"
					/>
					<label
						for="certificate-image"
						class="sell-book-form__pictures__wrapper__picture-box--upload"
					>
						<img :src="cameraImage" />
					</label>
					<span
						class="sell-book-form__pictures__wrapper__picture-box--title"
					>
						صفحه شناسنامه *
					</span>
					<input
						type="file"
						@change="uploadCertificate"
						hidden
						id="certificate-image"
						capture="user"
						accept="image/*"
					/>
				</div>
				<div class="sell-book-form__pictures__wrapper__picture-box">
					<img
						v-if="otherPicture"
						:src="otherPicture"
						class="sell-book-form__pictures__wrapper__picture-box--image"
					/>
					<label
						for="other-image"
						class="sell-book-form__pictures__wrapper__picture-box--upload"
					>
						<img :src="cameraImage" />
					</label>
					<span
						class="sell-book-form__pictures__wrapper__picture-box--title"
					>
						صفحه‌ای از کتاب
					</span>
					<input
						type="file"
						@change="uploadOtherPicture"
						hidden
						id="other-image"
						capture="user"
						accept="image/*"
					/>
				</div>
			</div>
		</div>
		<div class="sell-book-form__action">
			<div class="sell-book-form__action__checkbox">
				<v-checkbox
					v-model="isCheckedRules"
					label="var(--color-primary-main)"
					color="var(--color-primary-main)"
					value="var(--color-primary-main)"
					hide-details
				>
					<template v-slot:label>
						<div>
							<span
								class="sell-book-form__action__checkbox--rule"
								@click.prevent="isOpenRulePopup = true"
							>
								قوانین
							</span>
							مربوط به فروش کتاب را مطالعه نموده‌ام
						</div>
					</template>
				</v-checkbox>
			</div>
			<BaseButton
				class="sell-book-form__action--btn"
				:class="{ 'disable-btn': !isCheckedRules }"
				title="بارگذاری"
				height="40px"
				background-color="var(--color-background-yellow)"
				@click="saveBookForSale"
			/>
		</div>
		<RulePopup
			v-if="isOpenRulePopup"
			@closePopup="isOpenRulePopup = false"
		/>
	</div>
</template>

<style lang="scss" scoped>
.sell-book-form {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	text-align: center;

	&__header {
		margin: 6.5rem auto 2rem auto;
	}

	&__form {
		width: 95%;
		margin: auto;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		padding: 2rem;
		border-radius: var(--border-radius-primary);
		background: var(--color-background-lighter);

		&--title {
			width: 100%;
		}
	}

	&__pictures {
		display: flex;
		flex-direction: column;
		&--header {
			margin: 2rem 0 1.25rem;
			text-align: right;
			font-weight: 600;
		}

		&__wrapper {
			display: flex;
			align-items: center;
			justify-content: space-evenly;
			gap: 5px;

			&__picture-box {
				position: relative;
				width: 100px;
				height: 135px;
				border: 1px solid;
				border-radius: 5px;
				border: 2px solid var(--color-background-yellow);
				overflow: hidden;

				&--image {
					width: 100px;
					height: 135px;
					object-fit: contain;
				}

				&--title {
					position: absolute;
					right: 0;
					left: 0;
					bottom: 2px;
					margin: auto;
					font-size: 0.65rem;
					white-space: nowrap;
				}

				&--upload {
					position: absolute;
					right: 0;
					left: 0;
					top: 0;
					margin: auto;
					background-color: var(--color-background-lighter-25);
					height: 100%;

					img {
						top: 50%;
						transform: translateY(-50%);
					}
				}
			}
		}
	}

	&__action {
		margin-top: 2.75rem;
		margin-bottom: 2rem;
		display: flex;
		flex-direction: column;

		&__checkbox {
			&--rule {
				font-weight: bold;
				color: var(--color-primary-main);
				cursor: pointer;
				padding: 1px;
			}
		}

		&--btn {
			margin-top: -0.25rem;
			margin-right: auto;
			max-width: 85px;
			min-width: 85px;
			background-color: var(--color-primary-main);
			border-radius: var(--border-radius-primary);
			color: var(--color-text-white);
			font-size: 0.9rem;
			transition: opacity ease 0.3s;

			&.disable-btn {
				pointer-events: none;
				opacity: 0.5;
			}
		}
	}
}
</style>
