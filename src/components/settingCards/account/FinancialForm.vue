<script setup>
import BaseButton from "@/components/Base/BaseButton.vue";
import { useAuthStore } from "@/stores/auth.js";
import { computed, onMounted, ref, watch } from "vue";
import { useToast } from "vue-toastification";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const toast = useToast();
const router = useRouter();

const loading = ref(false);
const financialData = computed(
	() => authStore.financialData?.data?.data
);

const cardNumber = ref(null);
const shebaNumber = ref(null);

const editFinancialInfo = () => {
	if (cardNumber.value && shebaNumber.value) {
		loading.value = true;
		authStore
			.editFinancialInfo({
				cardNumber: cardNumber.value,
				shebaNumber: shebaNumber.value,
			})
			.then(() => {
                console.log("edit" , authStore.completionFinancialData)
				if (authStore.completionFinancialData?.status == 200) {
					authStore.getFinancialInfo();
					toast.success("اطلاعات مالی با موفقیت ویرایش شد");
					router.push({
						query: {
							setting: "account-menu",
						},
					});
				} else {
					toast.error("مشکلی رخ داده است لطفا دقایقی بعد تلاش کنید");
				}
				loading.value = false;
			})
			.catch(() => {
				loading.value = false;
			});
	} else {
        toast.error("وارد کردن شماره کارت و شماره شبا الزامی می‌باشد")
    }
};

onMounted(() => {
	authStore.getFinancialInfo();
	watch(financialData, () => {
		cardNumber.value = financialData.value?.card_number;
		shebaNumber.value = financialData.value?.shaba_number;
	});
});
</script>

<template>
	<div class="financial-form">
		<p class="financial-form__title">اطلاعات مالی</p>
		<div class="financial-form__form">
			<v-text-field
				v-model="cardNumber"
				class="mt-4"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="شماره کارت *"
				variant="underlined"
			></v-text-field>
			<v-text-field
				v-model="shebaNumber"
				base-color="var(--color-primary-main)"
				color="var(--color-primary-main)"
				label="شماره شبا *"
				variant="underlined"
			></v-text-field>
			<BaseButton
				class="financial-form__form--btn"
				height="40px"
				background-color="var(--color-background-secondary)"
				color="var(--color-text-primary)"
				title="تکمیل اطلاعات مالی"
				:isLoading="loading"
				@click="editFinancialInfo"
			></BaseButton>
		</div>
	</div>
</template>

<style scoped lang="scss">
.financial-form {
	&__title {
		padding-left: 10px;
		padding-right: 10px;
		padding-bottom: 1rem;
	}

	&__form {
		padding: 0 45px;
		max-width: 320px;
		margin: -20px auto 0 auto;

		&__birth-date {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		&--btn {
			margin: 16px auto 10px auto;
			max-width: 150px;
		}
	}
}
</style>
