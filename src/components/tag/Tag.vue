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
        background-color: var(--color-background-lighter);
        border-radius: var(--border-radius-secondary);
        box-shadow: var(--box-shadow-primary);
        color: var(--color-text-primary);
        width: fit-content;
        text-align: center;
        font-size: 0.9rem;
        padding: 5px 16px;
        white-space: nowrap;
    }
</style>
