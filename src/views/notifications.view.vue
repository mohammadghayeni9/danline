<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import Notification from '@/components/notification/Notification.vue';

</script>

<template>
    <div class="notifications">
        <Background />
        <HeaderPage />

        <div class="notifications__header">
            <div class="notifications__header-title">اطلاعیه‌ها</div>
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
.notifications {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &__header {
        display: flex;
        justify-content: space-between;
        padding-top: 10rem;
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
</style>