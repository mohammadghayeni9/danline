<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';

const phoneNumber = ref(null);
const verificationCode = ref(null);
const timer = ref(120);

const decreaseTimer = () => {
    if (timer.value > 0) {
        --timer.value;
    }
}

const noHaveCode = () => {
    timer.value = 120;
    console.log(verificationCode);
}

const setDecreaseTimerInterval = () => setInterval(decreaseTimer, 1000);
const clearDecreaseTimerInterval = () => clearInterval(setDecreaseTimerInterval)

onMounted(() => {
    setDecreaseTimerInterval()
});

onUnmounted(() => {
    clearDecreaseTimerInterval()
});

</script>

<template>
    <div class="verification-code-form">
        <p class="mx-auto">کد تایید ثبت نام</p>
        <v-text-field v-model="phoneNumber" class="mt-4" :autofocus="true" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="شماره تلفن" variant="underlined"></v-text-field>
        <BaseButton title="ارسال کد تایید ثبت‌ نام" backgroundColor="var(--color-background-secondary)"
            color="var(--color-text-primary)" radius="var(--border-radius-primary)" />
        <div class="problem-code">
            <p class="teme-code" v-if="timer > 0">
                زمان باقی مانده: {{ timer }}
            </p>
            <p class="no-code" v-else @click="noHaveCode">
                کد تایید را دریافت نکرده ام
            </p>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.verification-code-form {
    display: flex;
    justify-content: center;
    flex-direction: column;
    row-gap: 2rem;
    padding: 2rem .5rem;

    .problem-code {
        text-align: center;
        font-size: .6rem;
        

        .teme-code {
            margin: -.6rem 0 .6rem 0;
        }

        .no-code {
            cursor: pointer;
        }
    }
}
</style>