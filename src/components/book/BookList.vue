<script setup>
import { toRefs } from 'vue';
import apiConstants from '@/constants/api';

const props = defineProps({
    books: {
        type: Array,
        default: []
    },
    title: String
})

const { books, title } = toRefs(props)

</script>

<template>
    <div class="book-list">
        <p class="book-list_title">{{ title }}</p>
        <div class="book-list_slider">
            <div v-for="book in books" class="book-list_slider_item">
                <img class="book-list_slider_item_img" :src="apiConstants.baseURL + book?.pictures[0]">
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.book-list {
    &_title {
        width: 100%;
        text-align: start;
        padding: .75rem;
    }
    &_slider {
        display: flex;
        flex-wrap: nowrap;
        overflow: auto;
        gap: 1rem;
       

        &_item {


            &_img {
                width: 105px;
                height: 137px;
                border-radius: 5px;
                border: 2px solid #FDC913;
            }
        }

    }
}
</style>