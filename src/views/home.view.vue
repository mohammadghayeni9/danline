<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router'
import Background from '@/components/background/Background.vue';

const router = useRouter();
const pagesInfo = ref([
    {
        title: 'ارزشیابی اساتید',
        url: 'teacher-search'
    },
    {
        title: 'کتاب',
        url: 'books'
    },
])

const goToPage = (url) => router.push(url)
</script>

<template>
    <div class="home">
        <Background />
        <div class="home-title">
            این صفحه در دست ساخت می‌باشد
        </div>

        <div class="home-tiles">
            <div class="home-tiles__title">
                صفحات تکمیل‌شده
            </div>
            <div class="home-tiles__wrapper">
                <div class="home-tiles__wrapper-tile" v-for="pageInfo in pagesInfo" :key="pageInfo.title"
                    @click="goToPage(pageInfo.url)">
                    {{ pageInfo.title }}
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.home {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &-title {
        text-align: center;
        margin: 3rem auto;
    }

    &-tiles {
        display: flex;
        flex-direction: column;

        &__title {
            padding: 2rem 0;
        }

        &__wrapper {
            display: flex;
            justify-content: space-between;
            align-items: center;

            &-tile {
                background-color: var(--color-background-lighter);
                border-radius: var(--border-radius-primary);
                min-width: 45%;
                padding: 16px;
                text-align: center;
                box-shadow: var(--box-shadow-primary);
                cursor: pointer;
            }
        }
    }
}
</style>