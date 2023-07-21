<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import NewsDetail from '@/components/news/NewsDetail.vue';
import loadingDots from '@/components/loadingDots.vue';
import { useNewsStore } from '@/stores/news';
import { computed, onMounted, ref } from 'vue';

const newsStore = useNewsStore();

const loading = ref(false);
const newsComputed = computed(() => newsStore.news?.data?.data?.notifications.filter((notif) => notif.type === 'N'))

const getNewsData = () => {
    try {
        loading.value = true;
        newsStore.getNews().
            then(() => loading.value = false).
            catch(() => loading.value = false)
    } catch (error) {
        loading.value = false;
    }
}

onMounted(() => {
    getNewsData();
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
            <loadingDots v-if="loading" class="mx-auto" />
            <NewsDetail v-else-if="newsComputed?.length" v-for="news in newsComputed" :news-card-data="news" />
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
    overflow-x: hidden;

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