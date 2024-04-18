<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import NewsDetail from '@/components/news/NewsDetail.vue';
import loadingDots from '@/components/loadingDots.vue';
import { useNewsStore } from '@/stores/news';
import { useGlobalStore } from "@/stores/global";
import { computed, onMounted, ref } from 'vue';

const newsStore = useNewsStore();
const globalStore = useGlobalStore();

const newsComputed = computed(() => newsStore.news?.data?.data?.notifications.filter((notif) => notif.type === 'N'))

const getNewsData = async () => {
    try {
        await newsStore.getNews();
    } catch (error) {
        console.log(error)
    }
}

onMounted(async () => {
    globalStore.visibleLoading();
    await getNewsData();
    globalStore.inVisibleLoading();
})

</script>

<template>
    <div class="news-page">
        <Background />
        <HeaderPage />
        <div class="news-page__header">
            <div class="news-page__header-title">اخبار</div>
        </div>

        <div class="news-page-wrapper">
            <NewsDetail v-if="newsComputed?.length" v-for="news in newsComputed" :news-card-data="news" />
            <div class="text-center" v-else>خبری برای نمایش وجود ندارد</div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.news-page {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;

    &__header {
        display: flex;
        justify-content: space-between;
        padding-bottom: 1rem;
        margin-top: 9rem;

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