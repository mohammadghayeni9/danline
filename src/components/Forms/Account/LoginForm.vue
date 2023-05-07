<script setup>
import { ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';

const username = ref(null);
const password = ref(null);

</script>

<template>
    <div class="login-form">
        <v-text-field v-model="username" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="نام کاربری" variant="underlined"></v-text-field>
        <v-text-field v-model="password" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="کلمه عبور" variant="underlined"></v-text-field>
        <BaseButton title="ورود" backgroundColor="var(--color-background-secondary)" color="var(--color-text-primary)" radius="var(--border-radius-primary)" />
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