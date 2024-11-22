<script setup>
import BaseButton from "@/components/Base/BaseButton.vue";
import { useToast } from "vue-toastification";
import { computed, ref } from "vue";

const toast = useToast();
const loading = ref(false);
const title = ref(null);
const description = ref(null);
const isActive = computed(
	() => title.value?.length > 0 && description.value?.length > 0
);

const submitComment = () => {
	loading.value = true;
	toast.success("نظر شما با موفیت ثبت شد.");
	title.value = "";
	description.value = "";
	loading.value = false;
};
</script>

<template>
	<div class="contact-us">
		<p class="contact-us__title">ارتباط با ما</p>
		<div class="contact-us__content">
            نظرات، انتقادات و پیشنهادات خود را از طریق آدرس ایمیل info@danline.ir یا از طریق فرم زیر با ما به اشتراک بگذارید.
		</div>
		<div class="contact-us__form">
			<v-text-field label="عنوان" variant="underlined" v-model="title" />
			<v-textarea
				label="توضیحات"
				variant="underlined"
				v-model="description"
			/>
			<BaseButton
				title="ارسال"
				height="40px"
				background-color="var(--color-background-yellow)"
				class="contact-us__form--btn"
				:class="{ active: isActive }"
				:isLoading="loading"
				@click="submitComment"
			/>
		</div>
	</div>
</template>

<style scoped lang="scss">
.contact-us {
	padding-left: 10px;
	padding-right: 10px;

	&__title {
		padding-bottom: 1.5rem;
	}

	&__content {
		padding-bottom: 1rem;
		font-size: 0.8rem;
	}

	&__form {
		display: flex;
		flex-direction: column;

		&--label {
			display: flex;
			width: 100%;
		}

		&--btn {
			pointer-events: none;
			filter: grayscale(1);
		}
		.active {
			pointer-events: auto;
			filter: grayscale(0);
		}
	}
}
</style>
