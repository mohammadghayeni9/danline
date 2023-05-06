<script setup>
import { ref } from 'vue';

const phone_number = ref(null);

</script>

<template>
    <div class="phone-number-form">
        <p>لطفا شماره تلفن همراه خود را وارد کنید:</p>
        <input type="text" placeholder="09155555555" v-model="phone_number">
        <button>ورود</button>
    </div>
</template>

<style lang="scss" scoped>
    .phone-number-form {
        display: flex;
        justify-content: center;
        flex-direction: column;
        row-gap: 2.5rem;
    }
</style>