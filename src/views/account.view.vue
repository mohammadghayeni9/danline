<script setup>
import mainLogoSVG from '@/components/svgs/main-logo.svg'
import HeaderPage from '@/components/header/HeaderPage.vue';
import LoginForm from '@/components/Forms/Account/LoginForm.vue';
import PhoneNumberForm from '@/components/Forms/Account/PhoneNumberForm.vue'
import VerificationCodeForm from '@/components/Forms/Account/VerificationCodeForm.vue'
import RegisterForm from '@/components/Forms/Account/RegisterForm.vue';
import SendCode from '@/components/Forms/Account/SendCode.vue';
import ForgetPassword from '@/components/Forms/Account/ForgetPassword.vue';
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue';
import InviteCode from '@/components/Forms/Account/InviteCode.vue';

const router = useRouter();
const route = useRoute();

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

        case 'invite-code':
            return InviteCode;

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
        <HeaderPage v-if="route.query.form != 'login'" />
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
    flex-direction: column;
    background-color: var(--color-background-secondary);
    min-height: 100vh;
    position: relative;

    &__wrapper {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        margin-top: 2.5rem;
        width: 100%;
        padding: 0 1.5rem;

        &-logo {}

        &-form {
            background-color: var(--color-background-primary);
            border-radius: var(--border-radius-primary);
            padding: 1.5rem;
            margin: 1rem auto;
            width: 100%;
            min-width: 100%;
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
