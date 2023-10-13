<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import SubjectType from '@/components/book/pages/SubjectType.vue';
import AuthorType from '@/components/book/pages/AuthorType.vue';
import BookType from '@/components/book/pages/BookType.vue';
import basketIcon from '@/assets/icons/basket-header.png'
import { useRoute } from 'vue-router'
import { useBookStore } from '@/stores/book.js'
import { computed, onMounted } from 'vue';
import Basket from '@/components/basket/Basket.vue';

const route = useRoute();
const bookStore = useBookStore();

const activePageType = computed(() => {
    switch (route.query.type) {
        case 'subject':
            return SubjectType;
        case 'writer':
            return AuthorType;
        case 'book':
            return BookType;
        case 'handout':
            return BookType;
        default:
            return null
    }
})

const getBookDetail = async () => {
    try {
        bookStore.getBookDetail(route.params.id)
    } catch (error) {
        console.log(error.response);
    }
}

const getWriterDetail = async () => {
    try {
        bookStore.getWriterDetail(route.params.id)
    } catch (error) {
        console.log(error.response);
    }
}

const getSubjectDetail = async () => {
    try {
        bookStore.getSubjectDetail(route.params.id)
    } catch (error) {
        console.log(error.response);
    }
}

onMounted(() => {
    getBookDetail()
    getWriterDetail()
    getSubjectDetail()
})
</script>

<template>
    <div class="books">
        <Background />
        <HeaderPage :searchInput="false" back-url="/book-search" :image="basketIcon" :action="() => bookStore.basketIsVisible = true" />
        <div class="books_wrapper">
            <component :is="activePageType"></component>
        </div>
    	<Basket />
    </div>
</template>

<style lang="scss" scoped>
.books {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;
    text-align: center;

    &_wrapper {
        margin-top: 2rem;
    }
}
</style>