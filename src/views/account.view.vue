<script setup>
import mainLogoSVG from '@/components/svgs/main-logo.svg'
import LoginForm from '@/components/forms/account/LoginForm.vue';

</script>

<template>
    <div class="account-view">
        <div class="account-view__wrapper">
            <div class="account-view__wrapper-logo">
                <mainLogoSVG />
            </div>
            <div class="account-view__wrapper-form">
                <LoginForm />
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
    
    &__wrapper {
        display: flex;
        flex-direction: column;
        margin-top: 5rem;
        &-logo {

        }

        &-form {
            background-color: var(--color-background-primary);
            border-radius: var(--border-radius-primary);
            padding: 1rem;
        }
    }
}
</style>
