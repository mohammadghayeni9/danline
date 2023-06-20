<script setup>
import BaseSearch from '@/components/Base/BaseSearch.vue';
import backSVG from '@/components/svgs/back.svg'
import { toRefs } from 'vue';
import { useRouter } from 'vue-router'

const props = defineProps({
    backBtn: {
        type: Boolean,
        default: true
    },
    searchInput: {
        type: Boolean,
        default: false
    },
    image: {
        type: String,
    },
    text: {
        type: String,
    }
});

const { backBtn, searchInput, image, text } = toRefs(props);

const router = useRouter();
const goBack = () => router.back();
</script>

<template>
    <div class="header-page">
        <div class="header-page__right-icon" v-show="image || text">
            <img v-if="image" :src="image">
            <span v-if="text">{{ text }}</span>
        </div>
        <BaseSearch v-show="searchInput" class="header-page__search" />
        <backSVG v-if="backBtn" class="back-svg mr-auto" @click="goBack" />
    </div>
</template>

<style lang="scss" scoped>
.header-page {
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    z-index: 10;

    &__right-icon {
        display: flex;
        align-items: center;
        column-gap: 4px;

        img {
            max-width: 37px;
            min-width: 37px;
            max-height: 37px;
            min-height: 37px;
        }

        span {
            font-size: 0.75rem;
        }
    }
    
    .back-svg {
        cursor: pointer;
        margin-right: auto;
    }
}
</style>