<script setup>
import { computed, toRefs, ref, onMounted } from 'vue';
import apiConstants from '@/constants/api';
import placeholder from '@/assets/images/placeholder.png'
import computeRelativeDate from '@/utils/dateUtils';
import SVGLike from '@/components/svgs/like.svg'
import SVGDislike from '@/components/svgs/dislike.svg'
import { useTeacherStore } from '@/stores/teacher'
import { useRoute } from 'vue-router';

const teacherStore = useTeacherStore();
const route = useRoute();

const props = defineProps({
    commentCardData: {
        type: Object,
        default: {}
    }
})

const { commentCardData } = toRefs(props)
const profileImageComputed = computed(() => commentCardData.value?.user_picture ? apiConstants.baseURL + commentCardData.value?.user_picture : placeholder)
const relativeDateRef = ref('')

const isLikedComputed = computed(() => commentCardData.value?.feedback?.me == "L"); 
const isDislikedComputed = computed(() => commentCardData.value?.feedback?.me == "D"); 

const feedbackComment = (feedbackType) => {
    if (feedbackType == 'L') {
        if (isLikedComputed.value) {
            teacherStore.removeFeedbackComment(commentCardData.value.id).
                then(() => teacherStore.getTeacherComments(route.params.id))
        } else {
            teacherStore.feedbackComment(commentCardData.value.id, 'L').
                then(() => teacherStore.getTeacherComments(route.params.id))
        }
    } else if (feedbackType == 'D') {
        if (isDislikedComputed.value) {
            teacherStore.removeFeedbackComment(commentCardData.value.id).
                then(() => teacherStore.getTeacherComments(route.params.id))
        } else {
            teacherStore.feedbackComment(commentCardData.value.id, 'D').
                then(() => teacherStore.getTeacherComments(route.params.id))
        }
    }
}

onMounted(() => {
    relativeDateRef.value = computeRelativeDate(commentCardData.value.created)
})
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
            <div class="comment-card__header-date">{{ relativeDateRef }}</div>
        </div>
        <div class="comment-card__content">{{ commentCardData.body }}</div>
        <div class="comment-card__actions">
            <span class="comment-card__actions__like-count">{{ commentCardData?.feedback?.like }}</span>
            <SVGLike class="like-svg comment-card__actions__like" :class="{ 'liked': isLikedComputed }" @click="feedbackComment('L')" />
            <span class="comment-card__actions__dislike-count">{{ commentCardData?.feedback?.dislike }}</span>
            <SVGDislike class="dislike-svg comment-card__actions__dislike" :class="{ 'disliked': isDislikedComputed }" @click="feedbackComment('D')" />
        </div>
    </div>
</template>

<style lang="scss" scoped>
.comment-card {
    display: flex;
    flex-direction: column;
    background-color: var(--color-background-lighter);
    box-shadow: var(--box-shadow-secondary);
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

    &__actions {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 10px;

        &__like-count {
            font-size: 0.8rem;
        }

        &__like {
            stroke: var(--color-background-green);
            stroke-width: 2;
            cursor: pointer;

            &.liked {
                fill: var(--color-background-green);
            }
        }

        &__dislike-count {
            font-size: 0.8rem;
        }

        &__dislike {
            stroke: var(--color-background-red);
            stroke-width: 2;
            cursor: pointer;

            &.disliked {
                fill: var(--color-background-red);
            }
        }  
    }
}
</style>