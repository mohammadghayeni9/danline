<script setup>
import placeholder from '@/assets/images/placeholder.png'
import { computed, toRefs, ref, onMounted } from 'vue';
import apiConstants from '@/constants/api';
import computeRelativeDate from '@/utils/dateUtils';

const props = defineProps({
    newsCardData: {
        type: Object,
        default: {}
    }
})

const { newsCardData } = toRefs(props);

const imageComputed = computed(() => (newsCardData.value?.picture ? apiConstants.baseURL + newsCardData.value.picture : placeholder))

const relativeDateRef = ref('')

onMounted(() => {
    // TODO: fix dateTime
    relativeDateRef.value = computeRelativeDate(newsCardData.value?.created || 1691384576)
})

</script>

<template>
    <router-link :to="`news/${newsCardData.id}`" class="news-detail">
        <img class="news-detail__image" :src="imageComputed">
        <div class="news-detail__title">{{ newsCardData.title }}</div>
        <div class="news-detail__date">{{ relativeDateRef }}</div>
    </router-link>
</template>

<style lang="scss" scoped>
.news-detail {
    border: 1px solid var(--color-border-primary);
    display: flex;
    flex-direction: column;
    padding: 10px;
    border-radius: var(--border-radius-secondary);
    color: var(--color-text-primary);
    min-width: 300px;

    &__image {
        border-radius: var(--border-radius-secondary);
        display: flex;
        justify-content: center;
        object-fit: cover;
        margin: auto;
        max-width: 278px;
        min-width: 278px;
        min-height: 240px;
        max-height: 240px;

    }

    &__title {
        padding: 10px 5px;
        font-size: 0.8rem;
    }

    &__date {
        display: flex;
        justify-content: end;
        font-size: 0.75rem;
    }
}
</style>