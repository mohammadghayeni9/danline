<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import QuestionnaireInfoBox from '@/components/questionnaire/QuestionnairesInfoBox.vue';
import QuestionnaireCard from '@/components/questionnaire/QuestionnaireCard.vue';
import questionnaireImage from '@/assets/images/questionnaire.png';
import Loading from '@/components/loadingDots.vue';
import { useQuestionnaireStore } from '@/stores/questionnaire';
import { onMounted, computed, ref } from 'vue';

const questionnaireStore = useQuestionnaireStore();

const questionnairesComputed = computed(() => questionnaireStore.questionnaires?.data?.data?.questionnaires);
const loading = ref(false);

onMounted(async () => {
    loading.value = true;
    await questionnaireStore.getQuestionnaires();
    loading.value = false;
})

</script>

<template>
    <div class="questionnaires">
        <Background />
        <HeaderPage :image="questionnaireImage" text="پرسشنامه‌یار" />
        <QuestionnaireInfoBox :completedQuestionnaireCount="3" :activeQuestionnaireCount="4" class="questionnaires__info-box" />
        <div class="questionnaires__title">پرسشنامه‌ها</div>
        <div class="questionnaires__wrapper">
            <Loading v-if="loading" class="questionnaires__wrapper-loading"/>
            <QuestionnaireCard v-else-if="questionnairesComputed?.length" v-for="questionnaire in questionnairesComputed" :title="questionnaire.title" date="۲ روز پیش" :link="'questionnaires/' + questionnaire.id"/>
            <div class="text-center" v-else>
                پرسشنامه‌ای برای نمایش وجود ندارد
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.questionnaires {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;
    
    &__info-box {
        margin: 2.5rem auto;
    }

    &__title {
        margin-bottom: 12px;
    }

    &__wrapper {
        display: flex;
        flex-direction: column;
        row-gap: 10px;

        &-loading {
            margin: auto;
        }
    }
}
</style>