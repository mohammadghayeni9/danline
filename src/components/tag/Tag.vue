<script setup>

const props = defineProps({
    title: {
        type: String
    }
})

</script>

<template>
    <div class="tag">
        {{ title }}
    </div>
</template>

<style scoped lang="scss">
    .tag {
        background-color: var(--color-primary-main);
        border-radius: var(--border-radius-secondary);
        box-shadow: var(--box-shadow-secondary);
        color: var(--color-text-white);
        width: fit-content;
        text-align: center;
        font-size: 0.9rem;
        padding: 5px 16px;
        white-space: nowrap;
    }
</style>
