<script setup>
import { computed, toRefs } from 'vue';
import bookIcon from '@/assets/icons/book.png';
import handoutIcon from '@/assets/icons/handout.png';
import subjectIcon from '@/assets/icons/subject.png';
import authorIcon from '@/assets/icons/author.png';

const props = defineProps({
    bookCardData: {
        type: Object,
        default: {}
    }
})

const { bookCardData } = toRefs(props)

const bookCardIconComputed = computed(() => {
    switch (bookCardData.value?.kind) {
        case 'B':
            return bookIcon;
        case 'H':
            return handoutIcon;
        case 'S':
            return subjectIcon;
        case 'A':
            return authorIcon;
        default:
            return bookIcon
    }
});


</script>

<template>
    <div class="book-card">
        <img :src="bookCardIconComputed" alt="">
        <p class="book-card_title">
            {{ bookCardData.name?.length > 48 ? bookCardData.name?.slice(0, 48) + ' ...' : bookCardData.name }}
        </p>
    </div>
</template>

<style scoped lang="scss">
.book-card {
    background-color: var(--color-background-lighter);
    border-radius: var(--border-radius-secondary);
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
    padding-left: 10px;
    cursor: pointer;
    box-shadow: var(--box-shadow-secondary);

    img {
        min-width: 45px;
        min-height: 45px;
        max-width: 45px;
        max-height: 45px;
    }

    &_title {
        font-size: 12px;
        text-align: start;
        color: black;
    }
}
</style>
