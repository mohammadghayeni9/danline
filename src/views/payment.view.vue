<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import { useRoute } from 'vue-router'

const route = useRoute();
</script>

<template>
    <div class="payment">
        <Background />
        <HeaderPage />
        <div class="payment__success" v-if="route.query.STATUS == 'OK'">پرداخت با <span class="success">موفقیت</span> انجام شد</div>
        <div class="payment__error" v-else-if="route.query.STATUS == 'NOK'">پرداخت با <span class="danger">شکست</span> همراه شد</div>
        <div class="payment__undefind" v-else >نتیجه پرداخت نامشخص</div>
        <router-link to="/orders-history" class="payment__back-btn">بازگشت به صفحه سفارشات</router-link>
    </div>
</template>

<style lang="scss" scoped>
.payment {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &__success {
        text-align: center;
        font-size: 1rem;
        margin-top: 2.5rem;

        span {
            border-bottom: 2px solid rgb(0, 180, 0);
            color: rgb(0, 180, 0);
            font-size: 1.25rem;
            font-weight: bold;
        }
    }

    &__error {
        text-align: center;
        font-size: 1rem;
        margin-top: 2.5rem;

        span {
            border-bottom: 2px solid red;
            color: red;
            font-size: 1.25rem;
            font-weight: bold;
        }
    }

    &__undefind {
        text-align: center;
        font-size: 1rem;
        margin-top: 2.5rem;
    }

    &__back-btn {
        display: flex;
        justify-content: center;
        margin: 6rem auto;
        color: initial;
        border-radius: var(--border-radius-primary);
        border: 1px solid var(--color-text-primary);
        max-width: 200px;
        font-size: 0.9rem;
        padding: 5px;
    }
}
</style>