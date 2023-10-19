<script setup>
import BookProfile from '../BookProfile.vue';
import PersonalInfo from '@/components/profile/PersonalInfo.vue';
import BookList from "@/components/book/BookList.vue";
import apiConstants from '@/constants/api';
import basketIcon from '@/assets/icons/basket-header.png'
import { useBookStore } from '@/stores/book.js'
import { computed, onMounted } from 'vue';
import { useToast } from 'vue-toastification'

const bookStore = useBookStore();
const toast = useToast();

const bookDetailComputed = computed(() => bookStore.bookDetail?.data?.data?.book)
const writerBooksComputed = computed(() => bookStore.writerDetail?.data?.data?.books)
const subjectBooksComputed = computed(() => bookStore.subjectDetail?.data?.data?.books)
const writerBooksFilteredComputed = computed(() => writerBooksComputed.value?.filter((book) => book.id != bookDetailComputed.value.id))
const subjectBooksFilteredComputed = computed(() => subjectBooksComputed.value?.filter((book) => book.id != bookDetailComputed.value.id))
const bookImageComputed = computed(() => apiConstants.baseURL + bookDetailComputed.value?.pictures[0])
const bookPriceComputed = computed(() => Number(bookDetailComputed?.value?.price)?.toLocaleString("en-US"))

const addBookToBuyBasket = () => {
    if (bookStore.basket?.length) {
        if (bookStore.basket[0].id === bookDetailComputed.value.id) {
            toast.info('محصول قبلا به سبد خرید اضافه شده‌است')
        } else {
            toast.info('در حال حاضر فقط امکان خرید یک محصول وجود دارد، لذا محصول فعلی جایگزین محصول قبلی می شود ')
        }
    } else {
        toast.success('محصول با موفقیت به سبد خرید اضافه شد')
    }
    bookStore.addBookToBasket(bookDetailComputed.value);
}

const basketTextComputed = computed(() => bookStore.basket?.[0]?.id === bookDetailComputed.value?.id ? 'اضافه‌شده به سبد خرید' : 'افزودن به سبد خرید')

onMounted(() => {
    if (localStorage.getItem('basket')) {
        bookStore.basket = JSON.parse(localStorage.getItem('basket'))
    }
})
</script>

<template>
    <div class="author-type">
        <div class="author-type_title">
            <BookProfile :image="bookImageComputed" :title="bookDetailComputed?.name"
                :author="bookDetailComputed?.writer"></BookProfile>
        </div>
        <PersonalInfo :information="bookDetailComputed" type="book" title="اطلاعات بیشتر" />
        <div class="author-type_shop">
            <div class="author-type_shop_price">
                قیمت:
                {{ bookPriceComputed }}
                ریال
            </div>
            <div class="author-type_shop_add-to-shop" @click="addBookToBuyBasket">
                <span>{{ basketTextComputed }}</span>
                <img :src="basketIcon" alt="">
            </div>
        </div>
        <BookList title="از همین نویسنده" v-if="writerBooksFilteredComputed?.length" :books="writerBooksFilteredComputed"></BookList>
        <BookList title="با همین موضوع" v-if="subjectBooksFilteredComputed?.length" :books="subjectBooksFilteredComputed"></BookList>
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
        box-shadow: var(--box-shadow-secondary);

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