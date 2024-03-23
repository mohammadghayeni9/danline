<script setup>
import BaseButton from '@/components/Base/BaseButton.vue'
import { ref } from "vue"
import { useAuthStore } from '@/stores/auth.js';
import { useToast } from 'vue-toastification';

const authStore = useAuthStore();
const toast = useToast();

const currentPassword = ref(null)
const newPassword = ref(null)
const newPasswordRepetition = ref(null)
const loading = ref(false)

const changePassword = () => {
    if (!newPassword.value || !newPasswordRepetition.value) {
        toast.error("کلمه عبور نمی‌تواند خالی باشد")
        return;
    }
    if (newPassword.value == newPasswordRepetition.value) {
        loading.value = true
        authStore.changePassword(newPassword.value)
            .then(() => {
                console.log(authStore.changePasswordData, authStore.changePasswordError)
                if (authStore.changePasswordData?.status == 200) {
                    toast.success("کلمه عبور با موفقیت تغییر کرد")
                    currentPassword.value = ""
                    newPassword.value = ""
                    newPasswordRepetition.value = ""
                } else {
                    toast.error("مشکلی رخ داده‌است لطفا دقایقی بعد مجدد تلاش نمایید")
                }
                loading.value = false;
            })
            .catch(() => {
                loading.value = false;
            })
    } else {
        toast.error("کلمات عبور وارد شده یکسان نیستند")
    }
}

</script>

<template>
    <div class="change-password">
        <p class="change-password__title">
            تغییر کلمه عبور
        </p>
        <div class="change-password__form">
            <!-- <v-text-field label="کلمه عبور فعلی *" v-model="currentPassword"
                base-color="var(--color-primary-main)" color="var(--color-primary-main)"
                variant="underlined" type="password"></v-text-field> -->
            <v-text-field label="کلمه عبور جدید *" v-model="newPassword"
                base-color="var(--color-primary-main)" color="var(--color-primary-main)"
                variant="underlined" type="password"></v-text-field>
            <v-text-field label="تکرار کلمه عبور جدید *" v-model="newPasswordRepetition"
                base-color="var(--color-primary-main)" color="var(--color-primary-main)"
                variant="underlined" type="password"></v-text-field>
            <BaseButton class="change-password__form--btn" height="40px" background-color="var(--color-background-secondary)" color="var(--color-text-primary)"
                title="تغییر کلمه عبور" :isLoading="loading" @click="changePassword"></BaseButton>
        </div>
    </div>
</template>

<style scoped lang="scss">
.change-password {
    &__title {
        padding-left: 10px;
        padding-right: 10px;
        padding-bottom: 1rem;
    }

    &__form {
        padding: 0 45px;
        max-width: 320px;
        margin: -5px auto 0 auto;
        
        &--btn {
            margin: 16px auto 10px auto;
            max-width: 150px;
        }
    }
}
</style>