<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import { useNewsStore } from '@/stores/news';

const { newsDetail,  getNewsDetail } = useNewsStore();

</script>

<template>
    <div class="news-notifications-detail">
        <Background />
        <HeaderPage />
    </div>
</template>

<style lang="scss" scoped>
.news-notifications-detail {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;
}
</style>