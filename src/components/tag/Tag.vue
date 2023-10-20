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
        color: var(--color-primary-main);
        width: fit-content;
        text-align: center;
        font-size: 0.9rem;
        font-weight: bold;
        padding: 0 4px;
        white-space: nowrap;
    }
</style>
