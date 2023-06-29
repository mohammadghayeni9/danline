<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import SubjectType from '@/components/book/pages/SubjectType.vue';
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue';
import AuthorType from '@/components/book/pages/AuthorType.vue';
import BookType from '@/components/book/pages/BookType.vue';

const router = useRouter();
const route = useRoute();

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

</script>

<template>
    <div class="books">
        <Background />
        <HeaderPage :searchInput="true" />
        <div class="books_wrapper">
            <component :is="activePageType"></component>
        </div>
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