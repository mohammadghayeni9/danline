<script setup>
import authorIcon from '@/assets/icons/author.png';
import { toRefs } from 'vue';

const props = defineProps({
    image: {
        type: String
    },
    title: {
        type: String
    },
    author: {
        type: String
    },
});

const { image, title, author } = toRefs(props);
</script>

<template>
    <div class="book-profile">
        <div class="book-profile__image">
            <img :src="image">
        </div>
        <div class="book-profile__title">{{ title }}</div>
        <div class="book-profile__author">
            <img :src="authorIcon" >
            <span>{{ author }}</span>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.book-profile {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    &__image {
        overflow: hidden;

        img {
            min-width: 110px;
            min-height: 152px;
            max-width: 110px;
            border-radius: 5px;
            max-height: 153px;
            border: 2px solid var(--color-background-yellow);
            object-fit: cover;
        }
    }

    &__title {
        padding: 6px 0 0 0;
        font-size: .9rem;
    }

    &__author {
        display: flex;
        align-items: center;
        font-size: .8rem;

        img {
            filter: grayscale(100%);
            max-width: 40px;
            max-height: 40px;
        }
    }
}
</style>