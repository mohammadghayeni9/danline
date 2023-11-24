<script setup>
import { toRefs, computed } from 'vue';
import { useBookStore } from '@/stores/book.js'
import { useRouter, useRoute } from 'vue-router'
import apiConstants from '@/constants/api';

const bookStore = useBookStore();
const router = useRouter()
const route = useRoute()

const props = defineProps({
    books: {
        type: Array,
        default: []
    },
    title: String
})

const bookDetailComputed = computed(
	() => bookStore.bookDetail?.data?.data?.book
);

const { books, title } = toRefs(props)

const goToBookPage = async (id) => {
    await router.push({ name: 'book', params: { id }, query: { type: 'book' } })
    await bookStore.getBookDetail(route.params.id)
    bookStore.getWriterDetail(bookDetailComputed.value?.writer)
    bookStore.getSubjectDetail(bookDetailComputed.value?.category)
}

</script>

<template>
    <div class="book-list">
        <p class="book-list_title">{{ title }}</p>
        <div class="book-list_slider">
            <div @click="goToBookPage(book.id)" v-for="book in books" class="book-list_slider_item">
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
            cursor: pointer;

            &_img {
                width: 105px;
                height: 137px;
                border-radius: 5px;
                border: 2px solid var(--color-background-yellow);
            }
        }

    }
}
</style>