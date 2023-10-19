<script setup>

const props = defineProps({
    title: {
        type: String
    }
})

</script>

<template>
    <div class="tag">
        #{{ title }}
    </div>
</template>

<style scoped lang="scss">
    .tag {
        background-color: var(--color-background-light);
        border-radius: var(--border-radius-secondary);
        color: var(--color-primary-main);
        width: fit-content;
        text-align: center;
        font-size: 0.9rem;
        font-weight: bold;
        padding: 5px 16px;
        white-space: nowrap;
    }
</style>
