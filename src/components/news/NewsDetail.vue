<script setup>
import placeholder from '@/assets/images/placeholder.png'
</script>

<template>
    <router-link to="news/1" class="news-detail">
        <img class="news-detail__image" :src="placeholder" alt="">
        <div class="news-detail__title">دانشجوی دانشگاه فردوسی مشهد برگزیده سومین دوره جایزه ملی کتاب سال جوانان شد.</div>
        <div class="news-detail__date">۲ روز پیش</div>
    </router-link>
</template>

<style lang="scss" scoped>
.news-detail {
    border: 1px solid var(--color-border-primary);
    display: flex;
    flex-direction: column;
    padding: 10px;
    border-radius: var(--border-radius-secondary);
    width: 100%;
    color: var(--color-text-primary);
    min-width: 300px;

    &__image {
        display: flex;
        justify-content: center;
        margin: auto;
        object-fit: cover;
        max-width: 100%;
        min-height: 170px;
    }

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