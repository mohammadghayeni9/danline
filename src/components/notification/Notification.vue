<script setup>
import { toRefs, ref, onMounted } from 'vue';
import computeRelativeDate from '@/utils/dateUtils';

const props = defineProps({
    notificationCardData: {
        type: Object,
        default: {}
    }
})

const { notificationCardData } = toRefs(props);

const relativeDateRef = ref('')

onMounted(() => {
    // TODO: fix dateTime
    relativeDateRef.value = computeRelativeDate(notificationCardData.value?.created || 1691384576)
})
</script>

<template>
    <router-link :to="`notifications/${notificationCardData.id}`" class="notification">
        <div class="notification__title">{{ notificationCardData.title }}</div>
        <div class="notification__date">{{ relativeDateRef }}</div>
    </router-link>
</template>

<style lang="scss" scoped>
.notification {
    display: flex;
    flex-direction: column;
    padding: 10px;
    border-radius: var(--border-radius-secondary);
    background-color: var(--color-background-lighter);
    color: var(--color-text-primary);
    width: 100%;
    box-shadow: var(--box-shadow-secondary);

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