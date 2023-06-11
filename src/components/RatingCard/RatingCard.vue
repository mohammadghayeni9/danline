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
        <Transition>
            <div class="rating-card_is-rating" v-if="isRating">
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">قدرت علمی</div>
                    <v-rating density="comfortable" size="small" class="" v-model="currentRates.scientificCapabilities" bg-color="orange-lighten-1"
                        color="blue"></v-rating>
                </div>
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">تعامل با دانشجویان</div>
                    <v-rating density="comfortable" size="small" class="" v-model="currentRates.interactionWithStudents" bg-color="orange-lighten-1"
                        color="blue"></v-rating>
                </div>
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">نمره‌دهی</div>
                    <v-rating density="comfortable" size="small" class="" v-model="currentRates.grading" bg-color="orange-lighten-1" color="blue"></v-rating>
                </div>
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">کلاس داری مناسب</div>
                    <v-rating density="comfortable" size="small" class="" v-model="currentRates.classroomManagement" bg-color="orange-lighten-1"
                        color="blue"></v-rating>
                </div>
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">سختی تکالیف</div>
                    <v-rating density="comfortable" size="small" class="" v-model="currentRates.difficultyOfAssignments" bg-color="orange-lighten-1"
                        color="blue"></v-rating>
                </div>
                <div class="d-flex justify-center align-center pt-1 px-2">
                    <div class="complete-comment-button" @click="acceptRate">
                        <img src="../../assets/icons/tik_icon__ratingCard.png" class="tik-img-black" alt="">
                    </div>
                </div>
            </div>
        </Transition>
        <Transition>
            <div class="rating-card_not-rating" v-if="!isRating">
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">قدرت علمی</div>
                    <v-rating density="comfortable" readonly size="small" class="" v-model="currentRates.scientificCapabilities" bg-color="orange-lighten-1"
                        color="blue"></v-rating>
                </div>
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">تعامل با دانشجویان</div>
                    <v-rating density="comfortable" readonly size="small" class="" v-model="currentRates.interactionWithStudents" bg-color="orange-lighten-1"
                        color="blue"></v-rating>
                </div>
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">نمره‌دهی</div>
                    <v-rating density="comfortable" readonly size="small" class="" v-model="currentRates.grading" bg-color="orange-lighten-1"
                        color="blue"></v-rating>
                </div>
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">کلاس داری مناسب</div>
                    <v-rating density="comfortable" readonly size="small" class="" v-model="currentRates.classroomManagement" bg-color="orange-lighten-1"
                        color="blue"></v-rating>
                </div>
                <div class="d-flex pb-3">
                    <div class="rating-card_tate-title">سختی تکالیف</div>
                    <v-rating density="comfortable" readonly size="small" class="" v-model="currentRates.difficultyOfAssignments" bg-color="orange-lighten-1"
                        color="blue"></v-rating>
                </div>
                <div class="d-flex justify-space-between align-center pt-1 px-2">
                    <div class="number-comments">
                        تعداد نظرات ثبت شده: {{ comments }}
                    </div>
                    <div class="comment-button-dark" @click="() => { isRating = true }">
                        ثبت نظر
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>

<style lang="scss" scoped>
.rating-card {

    &_is-rating {
        padding: 18px 14px;
        border-radius: var(--border-radius-primary);
        background-color: white;
        border: 3px black solid;
    }

    &_not-rating {
        padding: 18px 14px;
        border-radius: var(--border-radius-primary);
        background-color: var(--color-background-lighter);
    }

    &_tate-title {
        font-size: .9rem;   
    }

    .number-comments {
        font-size: .7rem;
    }

    .comment-button-dark {
        background-color: #00203F;
        color: white;
        border-radius: 15px;
        box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
        padding: .2rem .5rem;
        font-size: .7rem;
        cursor: pointer;
    }

    .complete-comment-button {
        background-color: #00FF19;
        border-radius: 15px;
        box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
        padding: .7rem 1.5rem;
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