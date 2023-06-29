<script setup>
import { ref, toRefs } from 'vue';
import bookSVG from '@/components/svgs/book.svg';
import handoutSVG from '@/components/svgs/handout.svg';
import subjectSVG from '@/components/svgs/subject.svg';
import authorSVG from '@/components/svgs/author.svg';

const props = defineProps({
    searchType: {
        type: String,
        default: "book"
    },
    title: String
})

const { searchType, title } = toRefs(props)

let icon = bookSVG;

switch (searchType.value) {
    case 'book':
        icon = bookSVG;
        break;
    case 'handout':
        icon = handoutSVG;
        break;
    case 'subject':
        icon = subjectSVG;
        break;
    case 'writer':
        icon = authorSVG;
        break;
    default:
        icon = bookSVG
}

</script>

<template>
    <div class="book-card">
        <component :is='icon'></component>
        <p class="book-card_title">
            {{ title.length > 48 ? title.slice(0, 48) + ' ...' : title }}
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

    &_title {
        font-size: 12px;
        text-align: start;
        color: black;
    }
}
</style>
