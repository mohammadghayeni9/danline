<script setup>
import searchSVG from '@/components/svgs/search.svg'
import { toRefs } from 'vue';

const props = defineProps({
    placeholder: {
        type: String,
        default: 'جستجو...'
    },
    modelValue: {
        type: String
    },
    buttonSearchIsVisible: {
        default: false
    },
    searchHandler: {
        type: Function
    },
});

defineEmits(['update:modelValue']);

const { placeholder, buttonSearchIsVisible, searchHandler } = toRefs(props)
</script>

<template>
    <div class="base-search">
        <searchSVG class="search-svg"/>
        <input type="text" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" :placeholder="placeholder" class="base-search__input">
        <button v-if="buttonSearchIsVisible" class="base-search__handler" @click="searchHandler">جستجو</button>
    </div>
</template>

<style lang="scss" scoped>
.base-search {
    display: flex;
    background-color: var(--color-background-primary);
    border-radius: var(--border-radius-primary);
    overflow: hidden;
    box-shadow: var(--box-shadow-primary);
    align-items: center;

    &__input {
        background-color: var(--color-background-primary);
        padding: 5px 10px;
        outline: none;
        flex: 1;
    }

    &__handler {
        color: var(--color-text-white);
        border-radius: var(--border-radius-secondary);
        background-color: var(--color-background-main);
        font-size: 0.8rem;
        padding: 5px 10px;
    }

    .search-svg {
        margin-right: 5px;
    }
}
</style>