<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import questionnaireImage from '@/assets/images/questionnaire.png';
import mainLogoSMSVG from '@/components/icons/main-logo-sm.vue';
import PersonalInfo from '@/components/profile/PersonalInfo.vue';
import QuestionnaireSimilarCard from '@/components/questionnaire/QuestionnaireSimilarCard.vue';
import { useQuestionnaireStore } from '@/stores/questionnaire';
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router'

const questionnaireStore = useQuestionnaireStore();
const route = useRoute();

const questionnaireDetail = computed(() => questionnaireStore.questionnaireDetail?.data?.data?.questionnaire);
const questionnaireQuestions = computed(() => questionnaireStore.questionnaireDetail?.data?.data?.questions);

const dialog = ref(false);
const closeDialog = () => dialog.value = false;
const openDialog = () => dialog.value = true;

onMounted(() => {
    questionnaireStore.getQuestionnaireDetail(route.params.id);
})

</script>

<template>
    <div class="questionnaire-detail">
        <Background />
        <HeaderPage :image="questionnaireImage" text="پرسشنامه‌یار" />
        <mainLogoSMSVG class="questionnaire-detail__logo-svg" />
        <div class="questionnaire-detail__title">
            {{ questionnaireDetail?.title }}
        </div>
        <PersonalInfo :information="{}" title="توضیحات" />
        <button class="questionnaire-detail__complete-btn" @click="openDialog">تکمیل پرسشنامه</button>
        <v-dialog v-model="dialog" width="auto" class="questionnaire-detail__dialog">
            <div class="questionnaire-detail__dialog-content">
                <div class="questionnaire-detail__dialog-content__start" v-if="false">
                    <mainLogoSMSVG class="questionnaire-detail__logo-svg mb-10" />
                    <div class="mt-16">تعداد سوالات:‌ ۱۶</div>
                    <button class="questionnaire-detail__complete-btn px-16 py-2" @click="openDialog">شروع</button>
                </div>
                <div class="questionnaire-detail__dialog-content__question-wrapper" dir="rtl" v-else>
                    <div class="questionnaire-detail__dialog-content__question-wrapper__title">مدل کسب درمد را توضیح دهید</div>
                    <v-radio-group class="questionnaire-detail__dialog-content__question-wrapper__items">
                        <v-radio label="خیلی خوب" value="1"></v-radio>
                        <v-radio label="خوب" value="2"></v-radio>
                        <v-radio label="متوسط" value="3"></v-radio>
                        <v-radio label="بد" value="4"></v-radio>
                        <v-radio label="خیلی بد" value="5"></v-radio>
                    </v-radio-group>
                    <div class="questionnaire-detail__dialog-content__question-wrapper__actions">
                        <button class="questionnaire-detail__complete-btn px-12 py-1" @click="openDialog">بعدی</button>
                        <button class="questionnaire-detail__complete-btn px-12 py-1" @click="openDialog">قبلی</button>
                    </div>
                </div>
            </div>
        </v-dialog>
        <div class="questionnaire-detail__similar-title">موارد مشابه</div>
        <div class="questionnaire-detail__similar-wrapper">
            <QuestionnaireSimilarCard title=" نظرسنجی ساعات کاری کتابخانه مرکزی " link="3" />
            <QuestionnaireSimilarCard title=" نظرسنجی ساعات کاری کتابخانه مرکزی و شیوه امانت‌دهی کتاب‌ها" link="4" />
            <QuestionnaireSimilarCard
                title=" نظرسنجی ساعات کاری کتابخانه مرکزی و شیوه امانت‌دهی کتاب‌ها نظرسنجی ساعات کاری کتابخانه مرکزی و شیوه امانت‌دهی کتاب‌ها"
                link="5" />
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

    &__dialog {
        &-content {
            background-color: var(--color-background-light);
            border: 2px solid var(--color-background-main);
            border-radius: var(--border-radius-secondary);
            min-height: 100%;
            min-width: 300px;
            max-width: 90vw;

            &__start {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 12px;
            }

            &__question-wrapper {
                height: 100%;
                display: flex;
                flex-direction: column;
                padding: 12px;

                &__title {
                    padding-bottom: 24px;
                }

                &__actions {
                    width: 100%;
                    display: flex;
                    justify-content: space-between;
                }
            }
        }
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