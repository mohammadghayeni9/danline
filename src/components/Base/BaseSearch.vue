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
    }
});

defineEmits(['update:modelValue']);

const { placeholder } = toRefs(props)
</script>

<template>
    <div class="base-search">
        <searchSVG class="search-svg"/>
        <input type="text" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" :placeholder="placeholder" class="base-search__input">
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

    .search-svg {
        margin-right: 5px;
    }
}
</style>