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
    backUrl: {
        type: String,
        default: null
    },
    rightSectionHeader: {
        default: null
    }
});

const { backBtn, searchInput, backUrl } = toRefs(props);

const router = useRouter();
const goBack = () => {
    if (backUrl.value) {
        router.push(backUrl.value)
    } else {
        router.back()
    }
}
</script>

<template>
    <div class="header-page">
        <component :is="rightSectionHeader"></component>
        <BaseSearch v-show="searchInput" class="header-page__search" />
        <backSVG v-if="backBtn" class="back-svg" :class="{ 'mr-auto': !searchInput }" @click="goBack" />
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
        position: relative;

        &--counter {
            position: absolute;
            right: -6px;
            bottom: 4px;
            color: var(--color-text-white);
            background-color: var(--color-background-red);
            display: block;
            width: 18px;
            height: 18px;
            border-radius: var(--border-radius-secondary);
        }

        img {
            max-width: 40px;
            min-width: 40px;
            max-height: 40px;
            min-height: 40px;
            margin-right: -6px;
            cursor: pointer;
        }

        span {
            font-size: 0.75rem;
        }
    }
    
    .back-svg {
        cursor: pointer;
    }
}
</style>