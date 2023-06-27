<script setup>
import { computed, toRefs } from 'vue';

const props = defineProps({
    title: {
        type: String
    },
    link: {
        type: String,
        default: 'questionnaires/1'
    }
})

const { title, link } = toRefs(props)

const titleSliced = computed(() => {
    if (title.value.length > 72) {
        return title.value.slice(0, 72) + '...'
    } else {
        return title.value
    }
})
</script>

<template>
    <router-link :to="link" class="questionnaire-similar-card">
        <div class="questionnaire-similar-card__title">
            {{ titleSliced }}
        </div>
    </router-link>
</template>

<style lang="scss" scoped>
.questionnaire-similar-card {
    color: var(--color-text-primary);
    background-color: transparent;
    border: 2px solid var(--color-text-secondary);
    border-radius: var(--border-radius-secondary);
    display: flex;
    align-items: center;
    padding: 12px;
    max-width: 150px;
    max-height: 100px;
    min-width: 150px;
    min-height: 100px;
    overflow: hidden;

    &__title {
        font-size: 0.8rem;
    }
}
</style>
