<script setup>
import { toRefs } from 'vue';
import loadingDots from '@/components/loadingDots.vue'

const props = defineProps({
    backgroundColor: {
        default: '#FFF'
    },
    color: {
        default: '#000'
    },
    title: {
        default: 'ورود'
    },
    radius: {
        default: '10px'
    },
    isLoading: {
        default: false
    },
    height: {
        default: '45px'
    }
}) 

const { backgroundColor, color, title, radius } = toRefs(props)

</script>

<template>
    <div class="base-button">
        <loadingDots v-if="isLoading" />
        <span v-else>{{ title }}</span>
    </div>
</template>

<style lang="scss" scoped>
.base-button {
    cursor: pointer;
    background-color: v-bind(backgroundColor);
    color: v-bind(color);
    border-radius: v-bind(radius);
    padding: 0.5rem 1.5rem;
    text-align: center;
    box-shadow: var(--box-shadow-primary);
    user-select: none;
    display: flex;
    justify-content: center;
    min-height: v-bind(height);
    white-space: nowrap;
}
</style>