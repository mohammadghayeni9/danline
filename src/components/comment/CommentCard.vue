<script setup>
import { computed, toRefs } from 'vue';
import apiConstants from '@/constants/api';
import placeholder from '@/assets/images/placeholder.png'

const props = defineProps({
    commentCardData: {
        type: Object,
        default: {}
    }
})

const { commentCardData } = toRefs(props)
const profileImageComputed = computed(() => commentCardData.value?.picture ? apiConstants.baseURL + commentCardData.value?.picture : placeholder)
</script>

<template>
    <div class="comment-card">
        <div class="comment-card__header">
            <div class="comment-card__header-info">
                <div class="comment-card__header-info__image">
                    <img :src="profileImageComputed">
                </div>
                <div class="comment-card__header-info__name">{{ commentCardData.user }}</div>
            </div>
            <div class="comment-card__header-date">۲ روز پیش</div>
        </div>
        <div class="comment-card__content">{{ commentCardData.body }}</div>
        <div class="comment-card__actions"></div>
    </div>
</template>

<style lang="scss" scoped>
.comment-card {
    display: flex;
    flex-direction: column;
    background-color: var(--color-background-primary);
    box-shadow: var(--box-shadow-primary);
    border: 1px solid var(--color-text-primary);
    border-radius: var(--border-radius-primary);
    padding: 1rem;
    row-gap: 10px;

    &__header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        &-info {
            display: flex;
            align-items: center;
            column-gap: 0.5rem;

            &__image {
                border-radius: 50%;
                border: 2px solid var(--color-primary-main);
                overflow: hidden;
                min-width: 32px;
                min-height: 32px;
                max-width: 32px;
                max-height: 32px;


                img {
                    min-width: 28px;
                    min-height: 28px;
                    max-width: 28px;
                    max-height: 28px;
                    object-fit: cover;
                }
            }

            &__name {
                font-size: 0.95rem;
            }
        }

        &-date {
            font-size: 0.7rem;
        }
    }

    &__content {
        padding: 2px;
        font-size: 0.8rem;
    }
}
</style>