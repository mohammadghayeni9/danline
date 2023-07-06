<script setup>
import BookProfile from '../BookProfile.vue';
import PersonalInfo from '@/components/profile/PersonalInfo.vue';
import BookList from "@/components/book/BookList.vue";
import apiConstants from '@/constants/api';
import basketIcon from '@/assets/icons/basket-header.png'
import { useBookStore } from '@/stores/book.js'
import { computed } from 'vue';

const bookStore = useBookStore();

const bookDetailComputed = computed(() => bookStore.bookDetail?.data?.data?.book)
const bookImageComputed = computed(() => apiConstants.baseURL + bookDetailComputed.value?.pictures[0])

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

const bookInfo = {
    title: "مردی در تبعید ابدی",
    image: "data:image/jpeg;base64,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",
    author: "نادر ابراهیمی",
    moreInfo: {
        publishers: "روزبهان",
        bookQuality: "دسته دوم - درحد نو",
        other: "در بعضی صفحات رد مداد وجود دارد"
    },
    price: 120,
}
</script>

<template>
    <div class="author-type">
        <div class="author-type_title">
            <BookProfile :image="bookImageComputed" :title="bookDetailComputed?.name"
                :author="bookDetailComputed?.collector"></BookProfile>
        </div>
        <PersonalInfo :information="bookDetailComputed" type="book" title="اطلاعات بیشتر" />
        <div class="author-type_shop">
            <div class="author-type_shop_price">
                قیمت:
                {{ bookDetailComputed?.price }}
                تومان
            </div>
            <div class="author-type_shop_add-to-shop">
                افزودن به سبد خرید
                <img :src="basketIcon" alt="">
            </div>
        </div>
        <BookList title="از همین نویسنده" :books="_books"></BookList>
        <BookList title="با همین موضوع" :books="_books"></BookList>
    </div>
</template>

<style lang="scss" scoped>
.author-type {
    &_title {
        display: flex;
        justify-content: center;
        align-items: center;
        margin: 0 0 18px 0;
    }

    &_summery {
        padding: 2.25rem 0;
        font-size: .75rem;
        text-align: justify;
    }

    &_shop {
        width: 100%;
        margin: 18px 0;
        padding: 6px 14px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-radius: var(--border-radius-primary);
        background-color: var(--color-background-lighter);
        font-size: 0.9rem;

        &_price {}

        &_add-to-shop {
            display: flex;
            align-items: center;
            font-size: .65rem;

            img {
                max-width: 38px;
                min-width: 38px;
                max-height: 38px;
                min-height: 38px;
                cursor: pointer;
            }
        }
    }

}
</style>