<script setup>
import loadingDots from '@/components/loadingDots.vue'
import { useTeacherStore } from '@/stores/teacher'
import { ref, toRefs, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router'
import { useToast } from 'vue-toastification'

const teacherStore = useTeacherStore();
const route = useRoute();
const toast = useToast();

const props = defineProps({
    teacherCardData: {
        type: Object,
        default: {}
    },
    isTeacherEvaluated: {
        type: Boolean
    }
})
const { teacherCardData, isTeacherEvaluated } = toRefs(props)

const isRating = ref(false)

const evalTeacher = () => {
    try {
        loading.value = true;
        teacherStore.evalTeacher(route.params.id, scoresComputed.value).
            then(() => {
                if (teacherStore.teacherEval?.status == 200) {
                    loading.value = false
                    isRating.value = false
                    teacherStore.getTeacherDetail(route.params.id)
                    if (isTeacherEvaluated.value) {
                        toast.success('ارزیابی شما با موفقیت ویرایش شد')
                    } else {
                        toast.success('ارزیابی شما با موفقیت ثبت شد')
                    }
                }
            }).
            catch(() => loading.value = false)
    } catch (error) {
        loading.value = false;
    }
}

const loading = ref(false);
const evalItemsComputed = computed(() => teacherStore.evalItems?.data?.data?.items);
const scores = ref([]);

const scoresComputed = computed(() =>
    scores.value.map((score, index) => [index, score]).
    filter((score) => score != null)
)

const getEvalItems = () => {
    try {
        loading.value = true;
        teacherStore.getEvalItems().
            then(() => {
                loading.value = false;
                for (const item of evalItemsComputed.value) {
                    scores.value[item.id] = 0;
                }
            }).
            catch(() => loading.value = false)
    } catch (error) {
        loading.value = false;
    }
}

onMounted(() => {
    getEvalItems();
})

</script>

<template>
    <div class="rating-card">
        <div :class="[isRating ? 'rating-card__is-rating' : 'rating-card__not-rating']">
            <div class="rating-card__item" v-if="isRating" v-for="item in evalItemsComputed">
                <div class="rating-card__tate-title">{{ item.name }}</div>
                <v-rating half-increments density="comfortable" value="3" v-model="scores[item.id]" :readonly="!isRating" size="small" color="var(--color-background-yellow)" dir="ltr" />
            </div>
            <div class="rating-card__item" v-else v-for="item in teacherCardData.items_eval">
                <div class="rating-card__tate-title">{{ item.name }}</div>
                <v-rating half-increments density="comfortable" v-model="item.score" :readonly="!isRating" size="small" color="var(--color-background-yellow)" dir="ltr" />
            </div>
            <div class="d-flex justify-end align-center pt-4 px-1" v-if="isRating">
                <div class="cancel-comment-button" @click="() => { isRating = false }">
                    <span>لغو</span>
                </div>
                <div class="complete-comment-button" @click="evalTeacher">
                    <loadingDots v-if="loading" />
                    <span v-else>تایید</span>
                </div>
            </div>
            <div class="d-flex justify-space-between align-center pt-4 px-2" v-else>
                <div class="number-comments">
                    تعداد نظرات ثبت شده: {{ teacherCardData.num_eval }}
                </div>
                <div class="comment-button-dark" @click="() => { isRating = true }">
                    <span v-if="isTeacherEvaluated">ویرایش</span>
                    <span v-else>ثبت</span>
                    نظر
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
.v-rating__wrapper {
    transform: scale(1.35);
}
</style>

<style lang="scss" scoped>
.rating-card {
    box-shadow: var(--box-shadow-secondary);
    border-radius: var(--border-radius-primary);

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
        padding: 0.6rem 1.25rem;
        font-size: .7rem;
        cursor: pointer;
    }

    .complete-comment-button {
        background-color: var(--color-background-green);
        color: var(--color-text-white);
        border-radius: 15px;
        box-shadow: var(--box-shadow-primary);
        font-size: .75rem;
        cursor: pointer;
        min-width: 70px;
        max-width: 70px;
        min-height: 36px;
        max-height: 36px;
        text-align: center;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .cancel-comment-button {
        background-color: var(--color-background-primary);
        color: var(--color-background-red);
        border: 1px solid var(--color-background-red);
        border-radius: 15px;
        box-shadow: var(--box-shadow-primary);
        font-size: .75rem;
        cursor: pointer;
        min-width: 70px;
        max-width: 70px;
        min-height: 36px;
        max-height: 36px;
        text-align: center;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-left: 12px;
    }
}
</style>