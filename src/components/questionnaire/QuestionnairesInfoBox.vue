<script setup>
import tickIcon from '@/assets/icons/tick.png';
import activeIcon from '@/assets/icons/watch.png';
import { toRefs } from 'vue'

const props = defineProps({
    completedQuestionnaireCount: {
        type: Number
    },
    activeQuestionnaireCount: {
        type: Number
    }
})

const { completedQuestionnaireCount, activeQuestionnaireCount } = toRefs(props);

</script>

<template>
    <div class="questionnaire-info-box">
        <div class="questionnaire-info-box__complete">
            <div class="questionnaire-info-box__complete-icon">
                <img :src="tickIcon" alt="">
            </div>
            <div class="questionnaire-info-box__complete-text">{{ completedQuestionnaireCount }} پرسشنامه تکمیل‌شده</div>
        </div>
        <div class="questionnaire-info-box__active">
            <div class="questionnaire-info-box__active-icon">
                <img :src="activeIcon" alt="">
            </div>
            <div class="questionnaire-info-box__active-text">{{ activeQuestionnaireCount }} پرسشنامه فعال</div>
        </div>
        <div class="questionnaire-info-box__triangle">
            <svg width="33" height="30" viewBox="0 0 33 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 0H1.581C0.66768 0 0.232344 1.12361 0.907244 1.73896L31.3262 29.4739C31.9683 30.0593 33 29.6038 33 28.735V1C33 0.447715 32.5523 0 32 0Z" fill="#006790"/>
            </svg>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.questionnaire-info-box {
    background-color: var(--color-background-main);
    border-radius: var(--border-radius-secondary);
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 300px;
    padding: 15px 0;
    position: relative;
    font-size: 0.8rem;

    &__complete {
        display: flex;
        flex-direction: column;
        align-items: center;
        row-gap: 8px;

        &-icon {
            background-color: var(--color-background-secondary);
            border-radius: 50%;
            max-width: 30px;
            min-width: 30px;
            max-height: 30px;
            min-height: 30px;
            display: flex;
            justify-content: center;
            align-items: center;
            
            img {
                max-width: 22px;
                min-width: 22px;
                max-height: 22px;
                min-height: 22px;    
            }
        }
        &-text {
            color: var(--color-text-white);
        }
    }

    &__active {
        display: flex;
        flex-direction: column;
        align-items: center;
        row-gap: 8px;

        &-icon {
            background-color: var(--color-background-secondary);
            border-radius: 50%;
            max-width: 30px;
            min-width: 30px;
            max-height: 30px;
            min-height: 30px;
            display: flex;
            justify-content: center;
            align-items: center;

            img {
                max-width: 22px;
                min-width: 22px;
                max-height: 22px;
                min-height: 22px;    
            }
        }
        &-text {
            color: var(--color-text-white);
        }
    }

    &__triangle {
        position: absolute;
        right: -0px;
        bottom: -25px;
    }
}
</style>
