<script setup>
import { ref, reactive } from 'vue';

const registerForm = reactive({
    username: '',
    password: '',
    repeatPassword: '',
    firstName: '',
    lastName: '',
    university: '',
    college: '',

})

const log = () => {
    console.log(registerForm);
}

</script>

<template>
    <div class="register-form">
        <p>لطفا اطلاعات مورد نظر را تکمیل کنید:</p>
        <input type="text" placeholder="نام کاربری" v-model="registerForm.username">
        <input type="text" placeholder="کلمه عبور" v-model="registerForm.password">
        <input type="text" placeholder="تکرار کلمه عبور" v-model="registerForm.repeatPassword">
        <input type="text" placeholder="نام" v-model="registerForm.firstName">
        <input type="text" placeholder="نام خانوادگی" v-model="registerForm.lastName">
        <input type="text" placeholder="دانشگاه" v-model="registerForm.university">
        <input type="text" placeholder="دانشکده" v-model="registerForm.college">
        <button @click="log">ورود</button>
    </div>
</template>

<style lang="scss" scoped>
    .register-form {
        display: flex;
        justify-content: center;
        flex-direction: column;
        row-gap: 2.5rem;
    }
</style>