<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import questionnaireImage from '@/assets/images/questionnaire.png';
import mainLogoSMSVG from '@/components/icons/main-logo-sm.vue';
import PersonalInfo from '@/components/profile/PersonalInfo.vue';
import QuestionnaireSimilarCard from '@/components/questionnaire/QuestionnaireSimilarCard.vue';

</script>

<template>
    <div class="questionnaire-detail">
        <Background />
        <HeaderPage :image="questionnaireImage" text="پرسشنامه‌یار" />
        <mainLogoSMSVG class="questionnaire-detail__logo-svg" />
        <div class="questionnaire-detail__title">
            نظرسنجی ساعات کاری کتابخانه مرکزی و شیوه امانت‌دهی کتاب‌ها
        </div>
        <PersonalInfo :information="{}" title="توضیحات" />
        <button class="questionnaire-detail__complete-btn">تکمیل پرسشنامه</button>
        <div class="questionnaire-detail__similar-title">موارد مشابه</div>
        <div class="questionnaire-detail__similar-wrapper">
            <QuestionnaireSimilarCard title=" نظرسنجی ساعات کاری کتابخانه مرکزی " link="3" />
            <QuestionnaireSimilarCard title=" نظرسنجی ساعات کاری کتابخانه مرکزی و شیوه امانت‌دهی کتاب‌ها" link="4" />
            <QuestionnaireSimilarCard title=" نظرسنجی ساعات کاری کتابخانه مرکزی و شیوه امانت‌دهی کتاب‌ها نظرسنجی ساعات کاری کتابخانه مرکزی و شیوه امانت‌دهی کتاب‌ها" link="5" />
            <QuestionnaireSimilarCard title=" نظرسنجی ساعات کاری کتابخانه مرکزی و شیوه امانت‌دهی کتاب‌ها" link="6" />
        </div>
    </div>
</template>

<style lang="scss" scoped>
.questionnaire-detail {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;

    &__logo-svg {
        display: flex;
        align-self: center;
        margin-top: 6.5rem;
        max-width: 90px;
        max-height: 90px;
    }

    &__title {
        text-align: center;
        padding: 0.5rem 2.5rem;
        margin-bottom: 12px;
    }

    &__complete-btn {
        margin: 1rem auto;
        border-radius: var(--border-radius-primary);
        background-color: var(--color-background-yellow);
        padding: 0.75rem 3rem;
    }

    &__similar-title {
        margin-top: 12px;
    }

    &__similar-wrapper {
        display: flex;
        overflow-x: scroll;
        column-gap: 12px;
        padding: 12px 0;
    }
}
</style>