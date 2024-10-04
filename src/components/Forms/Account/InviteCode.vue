<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import BaseButton from "@/components/Base/BaseButton.vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth.js";
import { useToast } from "vue-toastification";

const router = useRouter();
const authStore = useAuthStore();
const toast = useToast();

const inviteCode = ref(null);
const loading = ref(false);

const setInviteCode = async () => {
	loading.value = true;
	try {
		authStore.setInviteCode(inviteCode.value).then(() => {
			if (
				authStore.inviteCodeData?.response?.status == 200 ||
				authStore.inviteCodeData?.status == 200
			) {
				localStorage.removeItem("token");
				toast.success("کد معرف با موفقیت ثبت شد");
			} else if (
				authStore.inviteCodeError?.response?.status == 400 ||
				authStore.inviteCodeError?.status == 400
			) {
				toast.error("کد معرف وارده شده صحیح نمی‌باشد");
			} else {
				toast.error("مشکلی رخ داده است لطفا دقایقی بعد مجدد تلاش کنید");
			}
			loading.value = false;
		});
	} catch (e) {
		toast.error("مشکلی رخ داده است لطفا دقایقی بعد مجدد تلاش کنید");
		loading.value = false;
	}
};

const cancelInviteCode = () => {
	localStorage.removeItem("token");
	router.push({
		query: {
			form: "login",
		},
	});
};
</script>

<template>
	<div class="invite-code">
		<p class="mx-auto">کد معرف خود را وارد کنید</p>
		<v-text-field
			v-model="inviteCode"
			type="number"
			:autofocus="true"
			base-color="var(--color-primary-main)"
			color="var(--color-primary-main)"
			label="کد معرف"
			variant="underlined"
		></v-text-field>
		<div class="invite-code__actions">
			<BaseButton
				title="کد معرف ندارم"
				backgroundColor="var(--color-background-red)"
				color="var(--color-text-white)"
				radius="var(--border-radius-primary)"
				@click="cancelInviteCode"
			/>
			<BaseButton
				title="تایید"
				backgroundColor="var(--color-background-secondary)"
				color="var(--color-text-primary)"
				radius="var(--border-radius-primary)"
				:isLoading="loading"
				@click="setInviteCode"
			/>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.invite-code {
	display: flex;
	justify-content: center;
	flex-direction: column;
	row-gap: 1rem;
	padding: 2rem 0.5rem;

	&__actions {
		display: flex;
		justify-content: space-between;
		align-items: center;
		text-align: center;
	}
}
</style>
