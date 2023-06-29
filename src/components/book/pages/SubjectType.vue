<script setup>
// import writerSVG from '@/assets/icons/writer_icon.svg';
import BookList from "@/components/book/BookList.vue";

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
</script>

<template>
    <div class="subject-type">
        <div class="subject-type_title">

            <!-- <writerSVG class="writer-svg"></writerSVG> -->
            <p>رمان فارسی</p>
        </div>
        <BookList class="pt-6" :books="_books" title="تازه ها"></BookList>
        <BookList class="pt-6" :books="_books" title="محبوب ترین ها"></BookList>
    </div>
</template>

<style lang="scss" scoped>
.subject-type {
    &_title {
        display: flex;
        justify-content: center;
        align-items: center;
        
    }

    
}
</style>