<script setup>
import mainLogoSVG from '@/components/svgs/main-logo.svg'
import rectangleBottomSVG from '@/components/svgs/rectangle-bottom.svg'
import backSVG from '@/components/svgs/back.svg'
import LoginForm from '@/components/Forms/Account/LoginForm.vue';
import PhoneNumberForm from '@/components/Forms/Account/PhoneNumberForm.vue'
import VerificationCodeForm from '@/components/Forms/Account/VerificationCodeForm.vue'
import RegisterForm from '@/components/Forms/Account/RegisterForm.vue';
import SendCode from '@/components/Forms/Account/SendCode.vue';
import ForgetPassword from '@/components/Forms/Account/ForgetPassword.vue';
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue';

const router = useRouter();
const route = useRoute();

const goBack = () => router.back();

const activeComponent = computed(() => {
    switch (route.query.form) {
        case 'login':
            return LoginForm;

        case 'register':
            return RegisterForm;

        case 'phone-number':
            return PhoneNumberForm;

        case 'verify-code':
            return VerificationCodeForm;

        case 'send-code':
            return SendCode;

        case 'forget-password':
            return ForgetPassword;

        default:
            router.push({
                query: {
                    form: 'login'
                }
            });
            return LoginForm;
    }
});

</script>

<template>
    <div class="account-view">
        <backSVG class="back-svg" @click="goBack" />
        <div class="account-view__wrapper">
            <div class="account-view__wrapper-logo">
                <mainLogoSVG />
            </div>
            <div class="account-view__wrapper-form">
                <component :is="activeComponent"></component>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.account-view {
    display: flex;
    justify-content: center;
    background-color: var(--color-background-secondary);
    min-height: 100vh;
    position: relative;
    padding: 0 2.25rem;

    .back-svg {
        position: absolute;
        top: 2.25rem;
        left: 2.25rem;
        cursor: pointer;
    }

    &__wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 5rem;
        width: 100%;

        &-logo {}

        &-form {
            background-color: var(--color-background-primary);
            border-radius: var(--border-radius-primary);
            padding: 1.5rem;
            margin: 2rem auto;
            width: 100%;
            min-width: 300px;
            max-width: auto;
            box-shadow: var(--box-shadow-primary);
            position: relative;
            z-index: 1;
        }
    }

    .rectangle-svg {
        position: absolute;
        bottom: 0;
        z-index: 0;
    }
}
</style>
