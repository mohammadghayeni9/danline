<script setup>
import { toRefs } from 'vue';

const props = defineProps({
    notificationCardData: {
        type: Object,
        default: {}
    }
})

const { notificationCardData } = toRefs(props);
</script>

<template>
    <router-link :to="`notifications/${notificationCardData.id}`" class="notification">
        <div class="notification__title">{{ notificationCardData.title }}</div>
        <div class="notification__date">۲ روز پیش</div>
    </router-link>
</template>

<style lang="scss" scoped>
.notification {
    display: flex;
    flex-direction: column;
    padding: 10px;
    border-radius: var(--border-radius-secondary);
    background-color: var(--color-background-light);
    color: var(--color-text-primary);
    width: 100%;

    &__title {
        padding: 5px;
        font-size: 0.8rem;
    }

    &__date {
        display: flex;
        justify-content: end;
        font-size: 0.75rem;
    }
}
</style>