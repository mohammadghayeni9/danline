<script setup>
import { ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const username = ref(null);
const password = ref(null);

const updateQueryRoute = (queryString) => {
    router.push({
        query: {
            form: queryString
        }
    })
}

const login = () => {
    if (username.value == 'danline') {
        if (password.value == '123') {
            localStorage.setItem('token', 'token')
            router.push('/');
        }
    }
}

</script>

<template>
    <div class="login-form" @enter="login">
        <v-text-field v-model="username" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="نام کاربری" variant="underlined"></v-text-field>
        <v-text-field v-model="password" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="کلمه عبور" variant="underlined" type="password"></v-text-field>
        <BaseButton title="ورود" class="mt-3" backgroundColor="var(--color-background-secondary)" color="var(--color-text-primary)" radius="var(--border-radius-primary)" @click="login"/>
        <v-row class="text-caption pt-4" justify="center">
            <v-col class="pa-0 pointer" cols="auto" @click="updateQueryRoute('forget-password')">
                فراموشی کلمه عبور
            </v-col>
            <v-col class="pa-0 px-2" cols="auto">/</v-col>
            <v-col class="pa-0 pointer" cols="auto" @click="updateQueryRoute('register')">
                ثبت نام
            </v-col>
        </v-row>
    </div>
</template>

<style lang="scss" scoped>
.login-form {
    display: flex;
    justify-content: center;
    flex-direction: column;
    row-gap: 1rem;
    padding: 2rem .5rem;
    .pointer {
        cursor: pointer;
    }
}
</style>