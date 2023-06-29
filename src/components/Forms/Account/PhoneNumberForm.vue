<script setup>
import { ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';

const phoneNumber = ref(null);

</script>

<template>
    <div class="phone-number-form">
        <div class="text-center">شماره تلفن خود را وارد کنید</div>
        <v-text-field v-model="phoneNumber" class="mt-4" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="شماره تلفن" variant="underlined"></v-text-field>
        <BaseButton title="ارسال کد تأیید ثبت‌ نام" backgroundColor="var(--color-background-secondary)" color="var(--color-text-primary)" radius="var(--border-radius-primary)" />
    </div>
</template>

<style lang="scss" scoped>
    .phone-number-form {
        display: flex;
        justify-content: center;
        flex-direction: column;
        row-gap: 2rem;
        padding: 2rem .5rem;
    }
</style>