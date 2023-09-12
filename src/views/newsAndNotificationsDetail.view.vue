<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import { useNewsStore } from '@/stores/news';
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import apiConstants from '@/constants/api';
import computeRelativeDate from '@/utils/dateUtils';
import Tag from '@/components/tag/Tag.vue';
import SVGLike from '@/components/svgs/like.svg'
import SVGDislike from '@/components/svgs/dislike.svg'

const newsStore = useNewsStore();
const route = useRoute();

const newsDetailComputed = computed(() => newsStore.newsDetail?.data?.data?.notifications);
const loading = ref(false);
const relativeDateRef = ref('')

const getNewsDetail = () => {
    try {
        loading.value = true;
        newsStore.getNewsDetail(route.params.id)
            .then(() => {
                loading.value = false
                relativeDateRef.value = computeRelativeDate(newsDetailComputed.value?.date_create)
            })
            .catch(() => loading.value = false)
    } catch (error) {
        loading.value = false;
    }
}

const pictureComputed = computed(() => apiConstants.baseURL + newsDetailComputed.value?.picture)
const isLikedComputed = computed(() => newsDetailComputed.value?.feedback?.me == "L"); 
const isDislikedComputed = computed(() => newsDetailComputed.value?.feedback?.me == "D"); 

const feedbackNews = (feedbackType) => {
    if (feedbackType == 'L') {
        if (isLikedComputed.value) {
            newsStore.removeFeedbackNews(newsDetailComputed.value.id).
                then(() => getNewsDetail(route.params.id))
        } else {
            newsStore.feedbackNews(newsDetailComputed.value.id, 'L').
                then(() => getNewsDetail(route.params.id))
        }
    } else if (feedbackType == 'D') {
        if (isDislikedComputed.value) {
            newsStore.removeFeedbackNews(newsDetailComputed.value.id).
                then(() => getNewsDetail(route.params.id))
        } else {
            newsStore.feedbackNews(newsDetailComputed.value.id, 'D').
                then(() => getNewsDetail(route.params.id))
        }
    }
}

onMounted(() => {
    getNewsDetail();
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
            <div class="news-notifications-detail__content__actions">
                <span class="news-notifications-detail__content__actions__like-count">{{ newsDetailComputed?.feedback?.like }}</span>
                <SVGLike class="like-svg news-notifications-detail__content__actions__like" :class="{ 'liked': isLikedComputed }" @click="feedbackNews('L')" />
                <span class="news-notifications-detail__content__actions__dislike-count">{{ newsDetailComputed?.feedback?.dislike }}</span>
                <SVGDislike class="dislike-svg news-notifications-detail__content__actions__dislike" :class="{ 'disliked': isDislikedComputed }" @click="feedbackNews('D')" />
            </div>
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

        &__actions {
            margin-top: 12px;
            display: flex;
            justify-content: flex-end;
            align-items: center;
            gap: 10px;

            &__like-count {
                font-size: 0.8rem;
            }

            &__like {
                stroke: var(--color-background-green);
                stroke-width: 2;
                cursor: pointer;

                &.liked {
                    fill: var(--color-background-green);
                }
            }

            &__dislike-count {
                font-size: 0.8rem;
            }

            &__dislike {
                stroke: var(--color-background-red);
                stroke-width: 2;
                cursor: pointer;

                &.disliked {
                    fill: var(--color-background-red);
                }
            } 
        }
        
        &__tags-wrapper {
            margin-top: 12px;
            margin-bottom: 15px;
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