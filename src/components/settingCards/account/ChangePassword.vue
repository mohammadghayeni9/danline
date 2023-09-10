<script setup>
import BaseButton from '@/components/Base/BaseButton.vue'

import { reactive, ref } from "vue"

const appSetting = reactive({
    notification: false,
    darkMode: false,
})

const currentPassword = ref(null)
const newPassword = ref(null)
const newPasswordRepetition = ref(null)

</script>

<template>
    <div class="change-password">
        <p class="change-password__title">
            تغییر کلمه عبور
        </p>
        <div class="change-password__form">
            <v-text-field label="کلمه عبور فعلی *" v-model="currentPassword"
                base-color="var(--color-primary-main)" color="var(--color-primary-main)"
                variant="underlined" type="password"></v-text-field>
            <v-text-field label="کلمه عبور جدید *" v-model="newPassword"
                base-color="var(--color-primary-main)" color="var(--color-primary-main)"
                variant="underlined" type="password"></v-text-field>
            <v-text-field label="تکرار کلمه عبور جدید *" v-model="newPasswordRepetition"
                base-color="var(--color-primary-main)" color="var(--color-primary-main)"
                variant="underlined" type="password"></v-text-field>
            <BaseButton class="change-password__form--btn" height="40px" background-color="var(--color-background-main)" color="var(--color-text-white)"
                title="تغییر کلمه عبور"></BaseButton>
        </div>
    </div>
</template>

<style scoped lang="scss">
.change-password {
    &__title {
        padding-left: 10px;
        padding-right: 10px;
        padding-bottom: 1rem;
    }

    &__form {
        padding: 0 45px;
        max-width: 320px;
        margin: -5px auto 0 auto;
        
        &--btn {
            margin: 16px auto 10px auto;
            max-width: 150px;
        }
    }
}
</style>