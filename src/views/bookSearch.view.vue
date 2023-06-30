<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import mainLogoSVG from '@/components/svgs/main-logo.svg';
import BaseSearch from '@/components/Base/BaseSearch.vue';
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import SearchBook from '@/components/tab/SearchBook.vue';
import BaseButton from '@/components/Base/BaseButton.vue';
import SearchTypes from '@/components/tab/SearchTypes.vue';
import ResultSearchCard from '@/components/book/ResultSearchCard.vue';

const router = useRouter();

// searching

const searchInputValue = ref(null);
const isActiveSearch = computed(() => searchInputValue.value);
const activeSearch = ref(false)
const isBuyStrategy = ref(true)

const changeStatusSearch = () => {
    if (isActiveSearch.value) {
        activeSearch.value = true;
    }
}

const changeStrategy = (value) => {
    isBuyStrategy.value = value;
}

watch(() => isActiveSearch.value, () => {
    if (!isActiveSearch.value) {
        activeSearch.value = false
    }
})

// end searching

// choose book ...

const __mock_bookSearch = [
    {
        title: "مردی در تبعید ابدی",
        type: "book",
    },
    {
        title: "مردی پیل افکن",
        type: "handout",
    },
    {
        title: "مردی در تبعید ابدی (انتشارات روزبهان)",
        type: "book",
    },
    {
        title: "نادر ابراهیمی",
        type: "writer",
    },
    {
        title: "رمان فارسی",
        type: "subject",
    },
]

// searchBookTabs => changeType // 
const searchingType = ref('all')

const changeSearchingType = (value) => {
    searchingType.value = value
}
// end //



// end choose book

const goToDetailPage = (type, url) => {
    router.push({path: url, query: {type: type}})
}



</script>

<template>
    <div class="book-search">
        <Background />
        <HeaderPage />
        <div class="book-search__header" :class="{ 'active': activeSearch }">
            <mainLogoSVG class="book-search__header-logo" />
            <SearchBook class="book-search__header-tab" @select-search-type="changeStrategy" v-if="!activeSearch" />
            <BaseSearch class="book-search__header-search mt-5"
                :placeholder="isBuyStrategy ? 'عنوان کتاب، نام نویسنده...' : 'مثال: 9786006227085'"
                v-model="searchInputValue" />
            <router-link to="/what-is-shabak" class="what-is-shabak" v-if="!isBuyStrategy && !activeSearch">شابک
                چیست؟</router-link>
            <BaseButton color="var(--color-text-white)" background-color="var(--color-background-main)" radius="15px" class="book-search_btn" title="جستجو"
                @click="changeStatusSearch" height="40px" v-if="!activeSearch" />
        </div>
        <div class="book-search__content" v-if="activeSearch">
            <div class="book-search__content_types">
                <SearchTypes @book-search-type="changeSearchingType" />
            </div>
            <div class="book-search__content_body">
                <div v-for="(result, index) in __mock_bookSearch" :key="index">
                    <div @click="goToDetailPage(result.type, '/books')">
                        <ResultSearchCard :search-type="result.type" :title="result.title"
                            v-if="searchingType == 'all' || searchingType == result.type" class="mb-3" />
                    </div>
                </div>
            </div>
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

        &_types {
            padding-bottom: 1rem;
        }
    }
}
</style>