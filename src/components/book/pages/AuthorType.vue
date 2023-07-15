<script setup>
import AuthorIcon from '@/assets/icons/author.png';
import BookList from "@/components/book/BookList.vue";
import { useBookStore } from '@/stores/book.js'
import { computed } from 'vue';

const bookStore = useBookStore();

const subjectDetailComputed = computed(() => bookStore.subjectDetail?.data?.data?.category)


const _books = [
    {
        id: 0,
        src: "../../../assets/images/example_book.png"
    },
    {
        id: 0,
        src: "../../../assets/images/example_book.png"
    },
    {
        id: 0,
        src: "../../../assets/images/example_book.png"
    },
    {
        id: 0,
        src: "../../../assets/images/example_book.png"
    },
    {
        id: 0,
        src: "../../../assets/images/example_book.png"
    },
    {
        id: 0,
        src: "../../../assets/images/example_book.png"
    },
    {
        id: 0,
        src: "../../../assets/images/example_book.png"
    },

]
const description = "نادر ابراهیمی (۱۴ فروردین ۱۳۱۵ – ۱۶ خرداد ۱۳۸۷) داستان‌نویس معاصر ایرانی بود. او علاوه بر نوشتن رمان و داستان کوتاه، در زمینه‌های فیلم‌سازی، ترانه‌سرایی، ترجمه، و روزنامه‌نگاری نیز فعالیت کرده‌است. ابراهیمی، همراهِ بهرام بیضایی و ابراهیم گلستان، از معدود سخنوران ایرانی به‌شمار می‌رود که هم در سینما و هم در ادبیات کار کرده و شناخته شده بوده‌اند."
</script>

<template>
    <div class="author-type">
        <div class="author-type_title">
            <p>رمان فارسی</p>
        </div>
        <p class="author-type_summery">{{ description }}</p>
        <BookList class="pt-6" :books="_books" title="آثار"></BookList>
    </div>
</template>

<style lang="scss" scoped>
.author-type {
    &_title {
        display: flex;
        justify-content: center;
        align-items: center;
        
    }
    &_summery {
        padding: 2.25rem 0;
        font-size: .75rem;
        text-align: justify;
    }
    
}
</style>