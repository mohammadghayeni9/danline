<script setup>
import { ref, toRefs } from 'vue';
const props = defineProps({
    currentRates: {
        default: {
            scientificCapabilities: 2.5,
            interactionWithStudents: 2.5,
            grading: 2,
            classroomManagement: 2.5,
            difficultyOfAssignments: 2.5,
        }
    },
    comments: {
        default: 25
    }
})
const { currentRates, comments } = toRefs(props)
const isRating = ref(false)

const acceptRate = () => {
    console.log(currentRates.value);
    isRating.value = false
    // api post rate
}

// const criterion = ['قدرت علمی', 'تعامل با دانشجویان', 'نمره‌دهی', 'کلاس داری مناسب', 'سختی تکالیف']
</script>

<template>
    <div class="rating-card">
        <div :class="[isRating ? 'rating-card__is-rating' : 'rating-card__not-rating']">
            <div class="rating-card__item">
                <div class="rating-card__tate-title">قدرت علمی</div>
                <v-rating density="comfortable" :readonly="!isRating" size="small" color="var(--color-background-yellow)"
                    dir="ltr"></v-rating>
            </div>
            <div class="rating-card__item">
                <div class="rating-card__tate-title"> تعامل با دانشجویان</div>
                <v-rating density="comfortable" :readonly="!isRating" size="small" color="var(--color-background-yellow)"
                    dir="ltr"></v-rating>
            </div>
            <div class="rating-card__item">
                <div class="rating-card__tate-title">نمره‌دهی</div>
                <v-rating density="comfortable" :readonly="!isRating" size="small"
                    color="var(--color-background-yellow)" dir="ltr"></v-rating>
            </div>
            <div class="rating-card__item">
                <div class="rating-card__tate-title">کلاس داری مناسب</div>
                <v-rating density="comfortable" :readonly="!isRating" size="small"
                    color="var(--color-background-yellow)" dir="ltr"></v-rating>
            </div>
            <div class="rating-card__item">
                <div class="rating-card__tate-title">سختی تکالیف</div>
                <v-rating density="comfortable" :readonly="!isRating" size="small"
                    color="var(--color-background-yellow)" dir="ltr"></v-rating>
            </div>
            <div class="d-flex justify-center align-center pt-4 px-2" v-if="isRating">
                <div class="complete-comment-button" @click="acceptRate">
                    <img src="../../assets/icons/tik_icon__ratingCard.png" class="tik-img-black" alt="">
                </div>
            </div>
            <div class="d-flex justify-space-between align-center pt-4 px-2" v-else>
                <div class="number-comments">
                    تعداد نظرات ثبت شده: {{ comments }}
                </div>
                <div class="comment-button-dark" @click="() => { isRating = true }">
                    ثبت نظر
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.rating-card {

    &__is-rating {
        padding: 18px 14px;
        border-radius: var(--border-radius-primary);
        background-color: var(--color-text-white);
        border: 2px solid var(--color-text-primary);
        transition: all 0.4s ease;
    }

    &__not-rating {
        padding: 18px 14px;
        border-radius: var(--border-radius-primary);
        background-color: var(--color-background-lighter);
        border: 2px solid var(--color-background-lighter);
        transition: all 0.4s ease;
    }

    &__item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
    }

    &__tate-title {
        font-size: 0.85rem;
    }

    .number-comments {
        font-size: .7rem;
    }

    .comment-button-dark {
        background-color: var(--color-primary-main);
        color: var(--color-text-white);
        border-radius: 15px;
        box-shadow: var(--box-shadow-primary);
        padding: .2rem .5rem;
        font-size: .7rem;
        cursor: pointer;
    }

    .complete-comment-button {
        background-color: var(--color-background-green);
        border-radius: 15px;
        box-shadow: var(--box-shadow-primary);
        padding: .75rem 1.5rem;
        font-size: .7rem;
        cursor: pointer;
        position: relative;

        .tik-img-black {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            margin: auto;
        }
    }
}
</style>