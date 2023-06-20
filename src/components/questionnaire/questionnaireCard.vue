<script setup>
import { toRefs } from 'vue';

const props = defineProps({
    title: {
        type: String
    },
    date: {
        type: String
    }
})

const { title, date } = toRefs(props)
</script>

<template>
    <div class="questionnaire-card">
        <div class="questionnaire-card__title">
            {{ title }}
        </div>
        <div class="questionnaire-card__date">
            {{ date }}
        </div>
    </div>
</template>

<style lang="scss" scoped>
.questionnaire-card {
    background-color: var(--color-background-light);
    border-radius: var(--border-radius-secondary);
    display: flex;
    flex-direction: column;
    padding: 12px 12px 8px 12px;

    &__title {
        font-size: 0.8rem;
    }

    &__date {
        font-size: 0.65rem;
        display: flex;
        justify-content: end;
    }
}
</style>
