<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import mainLogoSVG from '@/components/svgs/main-logo.svg';
import BaseSearch from '@/components/Base/BaseSearch.vue';
import TeacherCard from '@/components/teacher/TeacherCard.vue';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const searchInputValue = ref(null);
const activeSearch = computed(() => searchInputValue.value);

const goToDetailPage = (url) => router.push(url)

</script>

<template>
    <div class="teacher-search">
        <Background />
        <HeaderPage />
        <div class="teacher-search__header" :class="{ 'active': activeSearch }">
            <mainLogoSVG class="teacher-search__header-logo" />
            <BaseSearch class="teacher-search__header-search" :placeholder="'نام استاد، دانشگاه ...'"
                v-model="searchInputValue" />
        </div>
        <div class="teacher-search__content" v-if="activeSearch">
            <TeacherCard @click="goToDetailPage('/teacher-evaluation')" />
            <TeacherCard @click="goToDetailPage('/teacher-evaluation')" />
            <TeacherCard @click="goToDetailPage('/teacher-evaluation')" />
            <TeacherCard @click="goToDetailPage('/teacher-evaluation')" />
            <TeacherCard @click="goToDetailPage('/teacher-evaluation')" />
        </div>
    </div>
</template>

<style lang="scss" scoped>
.teacher-search {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;
    text-align: center;

    &__header {
        margin-top: 10rem;
        transition: all 0.4s ease;

        &-logo {
            transition: all 0.2s ease;
            margin-bottom: 2rem;
            opacity: 1;
        }

        &.active {
            margin-top: -5rem;

            .teacher-search__header-logo {
                opacity: 0;
            }

            .teacher-search__header-search {
                margin-top: -4rem;
            }
        }

        &-search {
            border: 1px solid var(--color-primary-main);
            padding: 5px;
        }
    }

    &__content {
        display: flex;
        flex-direction: column;
        row-gap: 1.15rem;
        padding: 2rem 0;
    }
}
</style>