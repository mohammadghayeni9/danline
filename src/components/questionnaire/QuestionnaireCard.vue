<script setup>
import computeRelativeDate from "@/utils/dateUtils";
import { toRefs, ref, computed } from 'vue';

const props = defineProps({
    title: {
        type: String
    },
    date: {
        type: String
    },
    isComplete: {
        type: Boolean,
        default: false
    },
    link: {
        type: String
    }
})

const { title, date, isComplete, link } = toRefs(props);

const relativeDateRef = ref(null); 
relativeDateRef.value = computeRelativeDate(date.value) || "2 روز پیش";

const linkComputed = computed(() => isComplete.value ? "" : link.value)
</script>

<template>
    <router-link :to='linkComputed' class="questionnaire-card" :class="{ completed: isComplete }">
        <div class="questionnaire-card__title">
            {{ title }} 
        </div>
        <div class="questionnaire-card__date">
            {{ date }}
        </div>
    </router-link>
</template>

<style lang="scss" scoped>
.questionnaire-card {
    color: var(--color-text-primary);
    background-color: var(--color-background-light);
    border: 2px solid transparent;
    border-radius: var(--border-radius-secondary);
    display: flex;
    flex-direction: column;
    padding: 12px 12px 8px 12px;

    &.completed {
        background-color: transparent;
        border: 2px solid var(--color-background-green);
        pointer-events: none;
    }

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
