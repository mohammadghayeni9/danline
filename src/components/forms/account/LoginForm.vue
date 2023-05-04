<script setup>
import { ref } from 'vue';

const username = ref(null);
const password = ref(null);

</script>

<template>
    <div class="login-form">
        <input type="text" placeholder="نام کاربری" v-model="username">
        <input type="password" placeholder="کلمه عبور" v-model="password">
        <button>ورود</button>
    </div>
</template>

<style lang="scss" scoped>
    .login-form {
        display: flex;
        justify-content: center;
        flex-direction: column;
        row-gap: 2.5rem;
    }
</style>