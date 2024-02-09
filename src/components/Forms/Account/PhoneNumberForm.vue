<script setup>
import { ref } from "vue";
import BaseButton from "@/components/Base/BaseButton.vue";
import { useAuthStore } from "@/stores/auth.js";
import { useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import PrivacyPopup from "@/components/popup/PrivacyPopup.vue";

const authStore = useAuthStore();
const router = useRouter();
const toast = useToast();

const phoneNumber = ref(null);
const loading = ref(false);
const isOpenPrivacyPopup = ref(false);

const getVerifyCodeWitPhonehNumber = async () => {
	if (!phoneNumber.value) {
		toast.error("شماره تلفن نمی‌تواند خالی باشد");
	} else {
		try {
			loading.value = true;
			authStore
				.getVerifyCodeWitPhonehNumber(phoneNumber.value)
				.then(() => {
					if (authStore.otpCodeData?.status == 200) {
						toast.success("کد تایید با موفقیت برای شما ارسال شد");
						router.push({
							query: {
								form: "verify-code",
							},
						});
					} else if (authStore.otpCodeError?.status == 400) {
						toast.error(authStore.otpCodeError.data.error.message);
					} else {
						toast.error(
							"مشکلی رخ داده‌ است لطفا دقایقی بعد تلاش کنید"
						);
					}
					loading.value = false;
				})
				.catch(() => {
					loading.value = false;
				});
		} catch (error) {
			loading.value = false;
		}
	}
};
</script>

<template>
	<div class="phone-number-form" @keyup.enter="getVerifyCodeWitPhonehNumber">
		<div class="text-center">شماره تلفن خود را وارد کنید</div>
		<v-text-field
			v-model="phoneNumber"
			typr="number"
			class="mt-4"
			:autofocus="true"
			base-color="var(--color-primary-main)"
			color="var(--color-primary-main)"
			label="شماره تلفن"
			variant="underlined"
		></v-text-field>
		<BaseButton
			title="ارسال کد تأیید ثبت‌ نام"
			backgroundColor="var(--color-background-secondary)"
			color="var(--color-text-primary)"
			radius="var(--border-radius-primary)"
			:isLoading="loading"
			@click="getVerifyCodeWitPhonehNumber"
		/>
		<div class="phone-number-form__privacy">
			شرایط استفاده از خدمات و
			<span
				class="phone-number-form__privacy--btn"
				@click="isOpenPrivacyPopup = true"
				>حریم خصوصی</span
			>
			را می‌پذیرم.
		</div>
	</div>
	<PrivacyPopup
		v-if="isOpenPrivacyPopup"
		@closePopup="isOpenPrivacyPopup = false"
	/>
</template>

<style lang="scss" scoped>
.phone-number-form {
	display: flex;
	justify-content: center;
	flex-direction: column;
	row-gap: 1rem;
	padding: 2rem 0.5rem;

	&__privacy {
		font-size: 0.75rem;
		text-align: center;

		&--btn {
			color: var(--color-background-main);
			font-weight: bold;
			cursor: pointer;
		}
	}
}
</style>
