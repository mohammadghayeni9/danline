<script setup>
import { useRouter } from 'vue-router'
import backSVG from '@/components/svgs/back.svg';

const router = useRouter();

const setQuery = (link) => {
    console.log('kk');
    router.push({
        query: {
            setting: link
        }
    })
}

const goBack = () => router.back();
</script>

<template>
    <div class="account-menu">
        <backSVG class="back-svg" @click="goBack" />
        <p class="account-menu__title">
            حساب کاربری
        </p>

        <div class="account-menu__links">
            <button class="account-menu__links__link" @click="setQuery('account-profile')">
                تکمیل پروفایل
            </button>
            <div class="account-menu__links__line"></div>
            <button class="account-menu__links__link" @click="setQuery('account-change-password')">
                تغییر رمز عبور
            </button>
        </div>
    </div>
</template>

<style scoped lang="scss">
.account-menu {
    position: relative;
    width: 100%;

    &__title {
        padding-left: 10px;
        padding-right: 10px;
    }

    &__links {
        margin-top: 1.5rem;

        &__link {
            width: 100%;
            text-align: start;
            padding-left: 10px;
            padding-right: 10px;
            font-size: .75rem;
            padding-top: 6px;
            padding-bottom: 6px;
        }

        &__line {
            width: 100%;
            border-top: 1px solid var(--color-border-primary);
        }
    }

    .back-svg {
        cursor: pointer;
        margin-right: auto;
        position: absolute;
        left: 0;
        scale: .8;
        z-index: 20;
    }
}
</style>