<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import QuestionnaireInfoBox from '@/components/questionnaire/QuestionnairesInfoBox.vue';
import QuestionnaireCard from '@/components/questionnaire/QuestionnaireCard.vue';
import questionnaireImage from '@/assets/images/questionnaire.png';

</script>

<template>
    <div class="questionnaires">
        <Background />
        <HeaderPage :image="questionnaireImage" text="پرسشنامه‌یار" />
        <QuestionnaireInfoBox class="questionnaires__info-box" />
        <div class="questionnaires__title">پرسشنامه‌ها</div>
        <div class="questionnaires__wrapper">
            <QuestionnaireCard title="اثر انعطاف‌پذیری راهبردی بر پایداری شرکت با نقش میانجی نوآوری مدل کسب و کار و پایداری محیطی" date="۲ روز پیش" link="2"/>
            <QuestionnaireCard title="اثر انعطاف‌پذیری راهبردی بر پایداری شرکت با نقش میانجی نوآوری مدل کسب و کار و پایداری محیطی" date="۲ روز پیش" link="3"/>
            <QuestionnaireCard title="اثر انعطاف‌پذیری راهبردی بر پایداری شرکت با نقش میانجی نوآوری مدل کسب و کار و پایداری محیطی" date="۲ روز پیش" link="4"/>
            <QuestionnaireCard title="اثر انعطاف‌پذیری راهبردی بر پایداری شرکت با نقش میانجی نوآوری مدل کسب و کار و پایداری محیطی" date="۲ روز پیش" link="5" :isComplete="true" />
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
    }
}
</style>