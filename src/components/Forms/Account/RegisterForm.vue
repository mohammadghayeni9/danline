<script setup>
import { ref, reactive } from 'vue';
import BaseButton from '../../Base/BaseButton.vue';

const registerForm = reactive({
    username: '',
    password: '',
    repeatPassword: '',
    firstName: '',
    lastName: '',
    university: '',
    college: '',

})

</script>

<template>
    <div class="register-form">
        <p>لطفا اطلاعات مورد نظر را تکمیل کنید:</p>
        <v-text-field v-model="registerForm.username" class="mt-4" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="نام کاربری" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.password" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="کلمه عبور" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.repeatPassword" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="تکرار کلمه عبور" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.firstName" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="نام" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.lastName" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="نام خانوادگی" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.university" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="دانشگاه" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.college" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="دانشکده" variant="underlined"></v-text-field>
        <BaseButton class="mt-4" title="ثبت‌ نام" backgroundColor="var(--color-background-secondary)" color="var(--color-text-primary)" radius="var(--border-radius-primary)" />
    </div>
</template>

<style lang="scss" scoped>
    .register-form {
        display: flex;
        justify-content: center;
        flex-direction: column;
        row-gap: .5rem;
        padding: 2rem .5rem;
    }
</style>