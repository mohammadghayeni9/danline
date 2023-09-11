<script setup>
import { ref, computed } from 'vue';
import { useAuthStore } from '@/stores/auth.js';
import { useToast } from 'vue-toastification';
import { useRouter } from 'vue-router';
import BaseButton from '@/components/Base/BaseButton.vue';

const authStore = useAuthStore();
const toast = useToast()
const router = useRouter();

const forgetPasswordData = computed(() => authStore.forgetPasswordData);
const forgetPasswordError = computed(() => authStore.forgetPasswordError);
const phoneNumber = ref(null);
const loading = ref(false);

const recoveryPassword = () => {
    if (phoneNumber.value?.length == 11) {
        loading.value = true
        authStore.recoveryPassword(phoneNumber.value)
            .then(() => {
                if (forgetPasswordData.value?.status == 200) {
                    toast.success("کلمه عبور جدید با موفقیت برای شما ارسال شد")
                    router.push({
                        query: {
                            form: "login"
                        }
                    })
                } else if (forgetPasswordError.value.status == 400) {
                    toast.error("کاربری با این شماره تلفن یافت نشد")
                } else {
                    toast.error("مشکلی رخ داده است لطفا دقایقی بعد مجدد تلاش کنید")
                }
                loading.value = false
            })
            .catch(() => {
                toast.error("مشکلی رخ داده است لطفا دقایقی بعد مجدد تلاش کنید")
                loading.value = true
            })
    } else {
        toast.error("شماره تلفن باید ۱۱ رقمی باشد")
    }
}

</script>

<template>
    <div class="forget-password" @keyup.enter="recoveryPassword">
        <p class="text-center">شماره تلفن خود را وارد نمایید</p>
        <v-text-field v-model="phoneNumber" class="mt-3" :autofocus="true" label="شماره تلفن" base-color="var(--color-primary-main)" color="var(--color-primary-main)" variant="underlined"></v-text-field>
        <BaseButton class="mt-3" title="بازیابی کلمه عبور" :isLoading="loading" backgroundColor="var(--color-background-secondary)" color="var(--color-text-primary)" radius="var(--border-radius-primary)" @click="recoveryPassword" />
    </div>
</template>

<style lang="scss" scoped>
    .forget-password {
        display: flex;
        justify-content: center;
        flex-direction: column;
        padding: 2rem .5rem;
        row-gap: 1rem;
    }
</style>