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
});

const { backBtn, searchInput } = toRefs(props);

const router = useRouter();
const goBack = () => router.back();
</script>

<template>
    <div class="header-page">
        <BaseSearch v-if="searchInput" class="header-page__search" />
        <backSVG v-if="backBtn" class="back-svg" @click="goBack" />
    </div>
</template>

<style lang="scss" scoped>
.header-page {
    display: flex;
    justify-content: space-between;
    align-items: center;
    
}
</style>