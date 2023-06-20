<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import NewsDetail from '@/components/news/NewsDetail.vue';
import Notification from '@/components/notification/Notification.vue';

</script>

<template>
    <div class="news-notifications">
        <Background />
        <HeaderPage />
        <div class="news__header">
            <div class="news__header-title">اخبار</div>
            <router-link to="news" class="news__header-link">نمایش همه</router-link>
        </div>

        <div class="news-wrapper">
            <NewsDetail />
            <NewsDetail />
            <NewsDetail />
            <NewsDetail />
        </div>

        <div class="notifications__header">
            <div class="notifications__header-title">اطلاعیه‌ها</div>
            <router-link to="notifications" class="notifications__header-link">نمایش همه</router-link>
        </div>

        <div class="notifications-wrapper">
            <Notification />
            <Notification />
            <Notification />
            <Notification />
        </div>
    </div>
</template>

<style lang="scss" scoped>
.news-notifications {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    .news {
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
            overflow-x: scroll;
            display: flex;
            column-gap: 25px;
            padding-bottom: 12px;
        }
    }

    .notifications {
        &__header {
            display: flex;
            justify-content: space-between;
            padding-top: 1.5rem;
            padding-bottom: 0.5rem;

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
            row-gap: 0.8rem;
        }
    }
}
</style>