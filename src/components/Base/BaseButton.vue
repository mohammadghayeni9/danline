<script setup>
import { toRefs } from 'vue';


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
}) 

const { backgroundColor, color, title, radius } = toRefs(props)

</script>

<template>
    <div class="base-button">
        {{ title }}
    </div>
</template>

<style lang="scss" scoped>
.base-button {
    cursor: pointer;
    background-color: v-bind(backgroundColor);
    color: v-bind(color);
    border-radius: v-bind(radius);
    padding: 0.6rem 1.5rem;
    text-align: center;
    box-shadow: var(--box-shadow-primary);
    user-select: none;
}
</style>