<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import cameraImage from "@/assets/images/camera.png"
import SellBookHeaderPage from "@/components/book/SellBookHeaderPage.vue";
import { computed, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useBookStore } from "@/stores/book";

const router = useRouter();
const bookStore = useBookStore();

const title = ref(null);
const author = ref(null);
const subject = ref(null);
const price = ref(null);
const status = ref(null);
const statusItems = ref([
	{ title: "نو", value: "نو" },
	{ title: "در حد نو", value: "در حد نو" },
	{ title: "قابل قبول", value: "قابل قبول" },
]);
const description = ref(null);
const loading = ref(false);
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
				v-model="title"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="عنوان *"
				variant="underlined"
			></v-text-field>
			<v-text-field
				v-model="author"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="نویسنده *"
				variant="underlined"
			></v-text-field>
			<v-text-field
				v-model="subject"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="موضوع *"
				variant="underlined"
			></v-text-field>
			<v-text-field
				v-model="price"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-text-primary)"
				label="قیمت(تومان) *"
				variant="underlined"
			></v-text-field>
			<v-select
				v-model="status"
				:items="statusItems"
				class="sell-book-form__form--title"
				item-value="value"
				item-title="title"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="وضعیت *"
				variant="underlined"
				dir="rtl"
			></v-select>
			<v-textarea
				v-model="description"
				class="sell-book-form__form--title"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="توضیحات"
				variant="underlined"
			></v-textarea>
		</div>
		<div class="sell-book-form__pictures">
			<div class="sell-book-form__pictures--header">تصاویر</div>
			<div class="sell-book-form__pictures__wrapper">
				<div class="sell-book-form__pictures__wrapper__picture-box">
                    <img :src="profileImageComputed" class="sell-book-form__pictures__wrapper__picture-box--image">
                    <label for="upload-image" class="sell-book-form__pictures__wrapper__picture-box--upload">
                        <img :src="cameraImage">
                    </label>
                    <input type="file" @change="uploadImage" hidden id="upload-image">
                </div>
                <div class="sell-book-form__pictures__wrapper__picture-box">
                    <img :src="profileImageComputed" class="sell-book-form__pictures__wrapper__picture-box--image">
                    <label for="upload-image" class="sell-book-form__pictures__wrapper__picture-box--upload">
                        <img :src="cameraImage">
                    </label>
                    <input type="file" @change="uploadImage" hidden id="upload-image">
                </div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.sell-book-form {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	overflow-x: hidden;
	text-align: center;
	padding: 0 2rem;

	&__header {
		margin: 6.5rem auto 2rem auto;
	}

	&__form {
		width: 95%;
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
            justify-content: space-around;

            &__picture-box {
                overflow: hidden;
                position: relative;
                width: 110px;
                height: 152px;
                border: 1px solid;
                border-radius: 5px;
                border: 2px solid var(--color-background-yellow);

                &--image {

                }

                &--upload {
                    position: absolute;
                    right: 0;
                    left: 0;
                    margin: auto;
                    background-color: var(--color-background-lighter);
                    height: 100%;

                    img {
                        top: 50%;
                        transform: translateY(-50%);
                    }
                }
            }
        }
    }
}
</style>
