<script setup>
import searchSVG from '@/components/svgs/search.svg'
</script>

<template>
    <div class="base-search">
        <!-- <searchSVG class="search-svg"/>   -->
        <input type="text" placeholder="جستجو..." class="base-search__input">
    </div>
</template>

<style lang="scss" scoped>
.base-search {
    display: flex;
    background-color: var(--color-background-primary);
    border-radius: var(--border-radius-primary);
    overflow: hidden;
    box-shadow: var(--box-shadow-primary);

    &__input {
        background-color: var(--color-background-primary);
        padding: 5px 10px;
        outline: none;
    }

    .search-svg {
        margin-top: 2px;
    }
}
</style>