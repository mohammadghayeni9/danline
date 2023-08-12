<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import { useNewsStore } from '@/stores/news';
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import apiConstants from '@/constants/api';
import computeRelativeDate from '@/utils/dateUtils';
import Tag from '@/components/tag/Tag.vue';

const newsStore = useNewsStore();
const route = useRoute();

const newsDetailComputed = computed(() => newsStore.newsDetail?.data?.data?.notifications);
const loading = ref(false);
const relativeDateRef = ref('')

const getNewsDetail = () => {
    try {
        loading.value = true;
        newsStore.getNewsDetail(route.params.id)
            .then(() => loading.value = false)
            .catch(() => loading.value = false)
    } catch (error) {
        loading.value = false;
    }
}

const pictureComputed = computed(() => apiConstants.baseURL + newsDetailComputed.value?.picture)

onMounted(async () => {
    await getNewsDetail();
    relativeDateRef.value = computeRelativeDate(newsDetailComputed.value?.date_create)
})

</script>

<template>
    <div class="news-notifications-detail">
        <Background />
        <HeaderPage />
        <div class="news-notifications-detail__content">
            <div class="news-notifications-detail__content--title">{{ newsDetailComputed?.title }}</div>
            <div class="news-notifications-detail__content--date">{{ relativeDateRef }}</div>
            <div class="news-notifications-detail__content__image-wrapper">
                <img class="news-notifications-detail__content__image-wrapper--image" :src="pictureComputed">
            </div>
            <div class="news-notifications-detail__content--description">{{ newsDetailComputed?.description }}</div>
            <div class="news-notifications-detail__content__tags-wrapper">
                <div class="news-notifications-detail__content__tags-wrapper--title">تگ‌ها</div>
                <div class="news-notifications-detail__content__tags-wrapper__tags">
                    <Tag v-for="tag in newsDetailComputed?.tag" :title="tag" class="news-notifications-detail__content__tags-wrapper__tags--tag" />
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.news-notifications-detail {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &__content {
        margin-top: 8.5rem;
        display: flex;
        flex-direction: column;
        padding: 12px;
        gap: 10px;

        &--title {
            font-size: 0.9rem;
            text-align: justify;
            color: var(--color-primary-main);
            font-weight: bold;
        }

        &--date {
            display: flex;
            justify-content: flex-end;
            font-size: 0.8rem;
        }

        &__image-wrapper {
            width: 100%;
            height: 220px;
            overflow: hidden;
            border-radius: var(--border-radius-primary);
            box-shadow: var(--box-shadow-secondary);

            &--image {
                height: 100%;
                width: 100%;
                object-fit: cover;
                object-position: center;
                border-radius: var(--border-radius-primary);
            }
        }

        &--description {
            padding-top: 10px;
            text-align: justify;
            font-size: 0.9rem;
        }

        &__tags-wrapper {
            margin-top: 15px;
            display: flex;
            flex-direction: column;

            &--title {
                font-size: 0.95rem;
                font-weight: bold;
                margin-bottom: 10px;
            }

            &__tags {
                display: flex;
                flex-wrap: wrap;
                gap: 14px;
            }
        }
    }
}
</style>