<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import mainLogoSVG from '@/components/svgs/main-logo.svg';
import BaseSearch from '@/components/Base/BaseSearch.vue';
import SearchBook from '@/components/tab/SearchBook.vue';
import BaseButton from '@/components/Base/BaseButton.vue';
import SearchTypes from '@/components/tab/SearchTypes.vue';
import ResultSearchCard from '@/components/book/ResultSearchCard.vue';
import loadingDots from '@/components/loadingDots.vue';
import { computed, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useBookStore } from '@/stores/book'

const router = useRouter();
const route = useRoute();
const bookStore = useBookStore();

const searchInputValue = ref(null);
const activeSearch = ref(false);
const loading = ref(false);
const searchBooksResultComputed = computed(() => bookStore.searchBooksResult?.data)

const goToDetailPageWithIdAndType = (id, key) => {
    const type = computeBookTypeByKey(key)
    router.push({ name: 'book', params: { id }, query: { type } })
}

const searchBooks = async () => {
    try {
        loading.value = true
        activeSearch.value = true
        bookStore.searchBooks(searchInputValue.value).
            then(() => {
                loading.value = false
            }).catch(() => loading.value = false)
    } catch (error) {
        console.log(error.response);
        loading.value = false
    }
}

// const changeStatusSearch = () => {
//     if (isActiveSearch.value) {
//         activeSearch.value = true;
//     }
// }

const searchingType = ref('all')

const searchBooksResultFilteredComputed = computed(() => searchBooksResultComputed.value?.filter((book) => searchingType.value === book.kind || searchingType.value === 'all' ))

const changeSearchingType = (value) => {
    searchingType.value = value
}

const computeBookTypeByKey = (key) => {
    switch (key) {
        case 'B':
            return 'book';
        case 'H':
            return 'handout';
        case 'S':
            return 'subject';
        case 'A':
            return 'author';
        default:
            return 'notFound'
    }
}

</script>

<template>
    <div class="book-search" @keyup.enter="searchBooks">
        <Background />
        <HeaderPage />
        <div class="book-search__header" :class="{ 'active': activeSearch }">
            <mainLogoSVG class="book-search__header-logo" />
            <SearchBook class="book-search__header-tab" @select-search-type="changeStrategy" v-if="!activeSearch" />
            <BaseSearch class="book-search__header-search mt-5"
                :placeholder="isBuyStrategy ? 'عنوان کتاب، نام نویسنده...' : 'مثال: 9786006227085'"
                v-model="searchInputValue" />
            <!-- <router-link to="/what-is-shabak" class="what-is-shabak" v-if="!isBuyStrategy && !activeSearch">شابک
                چیست؟</router-link> -->
            <BaseButton color="var(--color-text-white)" background-color="var(--color-background-main)" radius="15px"
                class="book-search_btn" title="جستجو" @click="searchBooks" height="40px" v-if="!activeSearch" />
        </div>
        <div class="book-search__content" v-if="activeSearch">
            <div class="book-search__content_types">
                <SearchTypes @book-search-type="changeSearchingType" />
            </div>
            <loadingDots v-if="loading" class="book-search__content-loading" />
            <div class="book-search__content_body" v-else-if="searchBooksResultFilteredComputed?.length">
                <ResultSearchCard v-for="book in searchBooksResultFilteredComputed" :bookCardData="book" class="mb-3"
                    @click="goToDetailPageWithIdAndType(book.id, book.kind)" />
            </div>
            <div class="text-center" v-else>کتاب مورد نظر یافت نشد</div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.book-search {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;
    text-align: center;

    &__header {
        margin-top: 10rem;
        transition: all 0.4s ease;
        position: relative;

        &-logo {
            transition: all 0.2s ease;
            margin-bottom: 1rem;
            opacity: 1;
        }

        &-tab {
            display: flex;
            justify-content: center;
        }

        &.active {
            margin-top: -5rem;

            .book-search__header-logo {
                opacity: 0;
            }

            .book-search__header-search {
                margin-top: -4rem;
            }
        }

        &-search {
            border: 1px solid var(--color-primary-main);
            padding: 5px;
        }

        .what-is-shabak {
            font-size: 12px;
            cursor: pointer;
            position: absolute;
            left: 0;
            margin-top: 10px;
            color: black;
            background: transparent;
        }
    }

    &_btn {
        width: 120px;
        margin: auto;
        margin-top: 20px;
    }

    &__content {
        display: flex;
        flex-direction: column;
        row-gap: 1.15rem;
        padding: 1rem 0;

        &-loading {
            margin: auto;
        }

        &_types {
            padding-bottom: 0.75rem;
        }
    }
}
</style>