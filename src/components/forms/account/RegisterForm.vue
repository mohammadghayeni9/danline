<script setup>
import { ref, reactive } from 'vue';

const register_form = reactive({
    username: '',
    password: '',
    f_name: '',
    l_name: '',
    uni: '',
    college: '',

})
const again_password = ref('')
const log = () => {
    console.log(register_form);
}

</script>

<template>
    <div class="register-form">
        <p>لطفا اطلاعات مورد نظر را تکمیل کنید:</p>
        <input type="text" placeholder="نام کاربری" v-model="register_form.username">
        <input type="text" placeholder="کلمه عبور" v-model="register_form.password">
        <input type="text" placeholder="تکرار کلمه عبور" v-model="again_password">
        <input type="text" placeholder="نام" v-model="register_form.f_name">
        <input type="text" placeholder="نام خانوادگی" v-model="register_form.l_name">
        <input type="text" placeholder="دانشگاه" v-model="register_form.uni">
        <input type="text" placeholder="دانشکده" v-model="register_form.college">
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