<script setup>
import { ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';
import { useAuthStore } from '@/stores/auth.js';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const authStore = useAuthStore()
const router = useRouter();

const error = computed(() => authStore.otpCodeError)
const phoneNumber = ref(null)
const loading = ref(false)

const getVerifyCodeWitPhonehNumber = async () => {
    try {
        loading.value = true
        authStore.getVerifyCodeWitPhonehNumber(phoneNumber.value).
            then(() => {
                if (authStore.otpCodeData.status === 200) {
                    router.push({
                        query: {
                            form: 'verify-code'
                        }
                    })
                }
                loading.value = false
            }).catch(() => {
                loading.value = false;
            })
    } catch (error) {
        console.log(error.response);
        loading.value = false
    }
}

</script>

<template>
    <div class="phone-number-form" @keyup.enter="getVerifyCodeWitPhonehNumber">
        <div class="text-center">شماره تلفن خود را وارد کنید</div>
        <v-text-field v-model="phoneNumber" class="mt-4" :autofocus="true" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="شماره تلفن" variant="underlined"></v-text-field>
        <BaseButton title="ارسال کد تأیید ثبت‌ نام" backgroundColor="var(--color-background-secondary)"
            color="var(--color-text-primary)" radius="var(--border-radius-primary)" :isLoading="loading"
            @click="getVerifyCodeWitPhonehNumber" />
    </div>
</template>

<style lang="scss" scoped>
.phone-number-form {
    display: flex;
    justify-content: center;
    flex-direction: column;
    row-gap: 2rem;
    padding: 2rem .5rem;
}</style>