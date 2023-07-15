<script setup>
import closeSVG from '@/components/svgs/close.svg'
import BaseButton from '@/components/Base/BaseButton.vue'
import { useBookStore } from '@/stores/book.js'
import { computed } from 'vue';

const bookStore = useBookStore();

const bookListComputed = computed(() => JSON.parse(localStorage.getItem('basket')))
const sumPayment = computed(() => {
    let sum = 0;
    if (bookListComputed.value?.length) {
        bookListComputed.value.map((book) => {
            sum += Number(book.price);
        })
    }
    return sum;
})

</script>

<template>
    <div class="basket" :class="{ 'active': bookStore.basketIsVisible }">
        <closeSVG class="basket__close-svg" @click="bookStore.basketIsVisible = false" />
        <div class="basket__list">
            <div class="basket__list-book" v-for="(book, index) in bookListComputed">
                <span>{{ index + 1 }}</span>
                <span>{{ book.name }}</span>
                <span>{{ book.price }} تومان</span>
            </div>
        </div>
        <hr>
        <div class="basket__sum">
            <span>مجموع پرداختی</span>
            <span>{{ sumPayment }} تومان</span>
        </div>
        <BaseButton class="basket__payment-btn" title="ادامه و پرداخت" height="40px" background-color="var(--color-background-yellow)" />
    </div>
</template>

<style lang="scss" scoped>
.basket {
    position: absolute;
    left: 0;
    transform: translateX(-320px);
    top: 0;
    min-height: 200vh;
    z-index: 10000000;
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
        margin-top: 1rem;
        margin-right: auto;
    }
}
</style>