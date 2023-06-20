<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import NewsDetail from '@/components/news/NewsDetail.vue';

</script>

<template>
    <div class="news-page">
        <Background />
        <HeaderPage />
        <div class="news-page__header">
            <div class="news-page__header-title">اخبار</div>
        </div>

        <div class="news-page-wrapper">
            <NewsDetail />
            <NewsDetail />
            <NewsDetail />
            <NewsDetail />
        </div>
    </div>
</template>

<style lang="scss" scoped>
.news-page {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &__header {
        display: flex;
        justify-content: space-between;
        padding-bottom: 0.5rem;
        padding-top: 10rem;

        &-title {
            font-size: 1.1rem;
        }

        &-link {
            color: var(--color-text-secondary);
            font-size: 0.75rem;
        }
    }

    &-wrapper {
        display: flex;
        flex-direction: column;
        row-gap: 1rem;
        padding-bottom: 12px;
    }
}
</style>