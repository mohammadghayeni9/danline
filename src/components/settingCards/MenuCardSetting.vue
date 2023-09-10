<script setup>
import { useRouter } from 'vue-router';

const router = useRouter()
const setQuery = (link) => {
    router.push({
        query: {
            setting: link
        }
    })
}
</script>

<template>
    <div class="menu-card">
        <button class="menu-card__link" @click="setQuery('account-menu')">
            حساب کاربری
        </button>
        <!-- <div class="menu-card__line"></div>
        <button class="menu-card__link" @click="setQuery('app-setting')">
            تنظیمات نرم‌افزار
        </button> -->
        <!-- <div class="menu-card__line"></div>
        <button class="menu-card__link" @click="setQuery('help')">
            راهنما
        </button> -->
        <div class="menu-card__line"></div>
        <button class="menu-card__link" @click="setQuery('contact-us')">
            ارتباط با ما
        </button>
    </div>
</template>

<style scoped lang="scss">
.menu-card {
    // display: flex;
    // flex-direction: column;
    // align-items: start;

    &__link {
        width: 100%;
        text-align: start;
        padding: 5px 10px;
        font-size: .9rem;
    }

    &__line {
        width: 100%;
        border-top: 1px solid var(--color-border-primary);
        margin: 5px auto;
    }
}
</style>