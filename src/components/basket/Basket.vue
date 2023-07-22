<script setup>
import closeSVG from '@/components/svgs/close.svg'
import BaseButton from '@/components/Base/BaseButton.vue'
import { useBookStore } from '@/stores/book.js'
import { computed, ref } from 'vue';

const bookStore = useBookStore();

const bookListComputed = computed(() => bookStore.basket)
// const sumPayment = computed(() => {
//     let sum = 0;
//     if (bookListComputed.value?.length) {
//         bookListComputed.value.map((book) => {
//             sum += Number(book.price);
//         })
//     }
//     return sum;
// })

const buyBook = () => {
    try {
        loading.value = true;
        bookStore.buyBook(bookStore.basket[0].id).
            then(() => {
                loading.value = false
                if (bookStore.paymentLink?.status === 200) {
                    localStorage.setItem('basket', []);
                    window.location.href = bookStore.paymentLink?.data?.data?.url;
                } 
            }).
            catch((error) => {
                loading.value = false
            })
    } catch (error) {
        loading.value = false
    }
}

const loading = ref(false);

</script>

<template>
    <div class="basket" :class="{ 'active': bookStore.basketIsVisible }">
        <closeSVG class="basket__close-svg" @click="bookStore.basketIsVisible = false" />
        <div class="basket__empty" v-if="!bookListComputed?.length">کتابی در سبد خرید موجود نیست</div>
        <div class="basket__list" v-else v-for="book in bookListComputed">
            <div class="basket__list-book">
                <span>{{ book?.name }}</span>
                <span>{{ book?.price }} ریال</span>
            </div>
        </div>
        <hr>
        <div class="basket__sum" v-if="bookListComputed?.length">
            <span>مجموع پرداختی</span>
            <span>{{ bookListComputed?.[0]?.price }} ریال</span>
        </div>
        <BaseButton v-if="bookListComputed?.length" class="basket__payment-btn" title="ادامه و پرداخت" height="40px" background-color="var(--color-background-yellow)" :isLoading="loading" @click="buyBook" />
    </div>
</template>

<style lang="scss" scoped>
.basket {
    position: absolute;
    transform: translateX(-320px);
    left: 0;
    top: 0;
    height: 100%;
    z-index: 1000;
    max-width: 320px;
    min-width: 320px;
    background-color: var(--color-background-main);
    display: flex;
    flex-direction: column;
    transition: all 0.4s ease;
    padding: 20px;
    font-size: 0.85rem;

    &.active {
        transform: translateX(0);
    }

    &__close-svg {
        max-width: 25px;
        max-height: 25px;
        cursor: pointer;

        :deep(path) {
            stroke: var(--color-text-white);
        }
    }

    &__empty {
        margin-top: 5rem;
        margin-bottom: 2rem;
        color: var(--color-text-white);
    }

    &__list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 5rem;
        margin-bottom: 1rem;

        &-book {
            display: flex;
            justify-content: space-around;
            font-size: 0.8rem;
            color: var(--color-background-green);
            border-radius: var(--border-radius-primary);
            background-color: var(--color-background-primary);
            padding: 8px;
        }
    }

    &__sum {
        margin-top: 2rem;
        display: flex;
        justify-content: space-around;
        font-size: 0.8rem;
        color: var(--color-text-white);
        border: 1px solid var(--color-text-white);
        border-radius: var(--border-radius-primary);
        padding: 8px;
    }

    &__payment-btn {
        max-width: 150px;
        min-width: 150px;
        margin-top: 1rem;
        margin-right: auto;
    }
}
</style>