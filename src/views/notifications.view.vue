<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import Notification from '@/components/notification/Notification.vue';
import loadingDots from '@/components/loadingDots.vue';
import { useNewsStore } from '@/stores/news';
import { computed, onMounted, ref } from 'vue';

const newsStore = useNewsStore();

const loading = ref(false);
const notificationsComputed = computed(() => newsStore.news?.data?.data?.notifications.filter((notif) => notif.type === 'I'))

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
    <div class="notifications">
        <Background />
        <HeaderPage />

        <div class="notifications__header">
            <div class="notifications__header-title">اطلاعیه‌ها</div>
        </div>

        <div class="notifications-wrapper">
            <loadingDots v-if="loading" class="mx-auto" />
            <Notification v-else-if="notificationsComputed?.length" v-for="notification in notificationsComputed" :notificationCardData="notification" />
            <div class="text-center" v-else>اطلاعیه‌ای برای نمایش وجود ندارد</div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.notifications {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &__header {
        display: flex;
        justify-content: space-between;
        margin-top: 9rem;
        padding-bottom: 1rem;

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
</style>