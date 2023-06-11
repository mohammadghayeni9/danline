<script setup>
import { ref, toRefs } from 'vue';

const props = defineProps({
    searchType: {
        default: "book",
        type: String
    },
    title: String
})

const {searchType, title} = toRefs(props)

const srcIcon = ref('../../assets/icons/bookType_search.svg')

switch (searchType.value) {
    case 'book':
        srcIcon.value = '../../../src/assets/icons/bookType_search.svg'
        break;
    case 'handout':
        srcIcon.value = '../../../src/assets/icons/handoutType_search.svg'
        break;
    case 'subject':
        srcIcon.value = '../../../src/assets/icons/subjectType_search.svg'
        break;
    case 'writer':
        srcIcon.value = '../../../src/assets/icons/writerType_search.svg'
        break;
    default:
        srcIcon.value = '../../../src/assets/icons/bookType_search.svg'
}

</script>

<template>
    <div class="book-card">
        <img :src="srcIcon" alt="" class="book-card_icon">
        <p class="book-card_title">
            {{ title.length > 48 ? title.slice(0, 48) + ' ...' : title }}
        </p>
    </div>
</template>

<style scoped lang="scss">
.book-card {
    background-color: #EDEDED;
    border-radius: 8px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
    padding-left: 10px;

    &_icon {

    }

    &_title {
        font-size: 12px;
        text-align: start;
    }
}
</style>
