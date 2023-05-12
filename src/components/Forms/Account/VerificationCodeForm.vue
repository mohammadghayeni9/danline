<script setup>
import { ref } from 'vue';
import BaseButton from '../../Base/BaseButton.vue';

const verificationCode = ref(null);
let time = "01:30"
const noHaveCode = () => {
    console.log(verificationCode);
}

</script>

<template>
    <div class="verification-code-form">
        <p class="mx-auto">کد تایید ثبت نام:</p>
        <!-- https://github.com/suweya/vue-verification-code-input -->
        <v-text-field v-model="phoneNumber" class="mt-4" :autofocus="true" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="شماره تلفن" variant="underlined"></v-text-field>
        <BaseButton title="ارسال کد تأیید ثبت‌ نام" backgroundColor="var(--color-background-secondary)"
            color="var(--color-text-primary)" radius="var(--border-radius-primary)" />
        <div class="problem-code">
            <p class="teme-code">
                زمان باقی مانده: {{ time }}
            </p>
            <p class="no-code" @click="noHaveCode">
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