<script setup>
import tickSVG from '@/components/svgs/tick.svg';
import activeSVG from '@/components/svgs/active.svg';

</script>

<template>
    <div class="questionnaire-info-box">
        <div class="questionnaire-info-box__complete">
            <div class="questionnaire-info-box__complete-icon">
                <tickSVG />
            </div>
            <div class="questionnaire-info-box__complete-text">۲ پرسشنامه تکمیل‌شده</div>
        </div>
        <div class="questionnaire-info-box__active">
            <div class="questionnaire-info-box__active-icon">
                <activeSVG />
            </div>
            <div class="questionnaire-info-box__active-text">۳ پرسشنامه فعال</div>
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

    &__complete {
        display: flex;
        flex-direction: column;
        align-items: center;
        row-gap: 8px;

        &-icon {
            background-color: var(--color-background-yellow);
            border-radius: 50%;
            max-width: 30px;
            min-width: 30px;
            max-height: 30px;
            min-height: 30px;
        }
        &-text {
            font-size: 0.9rem;
            color: var(--color-text-white);
        }
    }

    &__active {
        display: flex;
        flex-direction: column;
        align-items: center;
        row-gap: 8px;

        &-icon {
            background-color: var(--color-background-yellow);
            border-radius: 50%;
            max-width: 30px;
            min-width: 30px;
            max-height: 30px;
            min-height: 30px;
        }
        &-text {
            font-size: 0.9rem;
            color: var(--color-text-white);
        }
    }
}
</style>
