<script setup>
import { reactive, ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';
import { useAuthStore } from '@/stores/auth.js';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const registerForm = reactive({
    username: '',
    password: '',
    firstName: '',
    lastName: '',
    university: '',
    college: '',
});
const loading = ref(false);

const completeProfile = () => {
    try {
        loading.value = true;
        authStore.completeProfile(registerForm).
            then(() => {
                loading.value = false;
                if (authStore.completionProfileData.status === 200) {
                    localStorage.setItem('username', username.value);
                    router.push('/');
                }
            }).catch((error) => {
                loading.value = false;
                console.log(error.response);
            })
    } catch (error) {
        console.log(error.response);
        loading.value = false;
    }
}

</script>

<template>
    <div class="register-form" @keyup.enter="completeProfile">
        <p class="text-center">اطلاعات کاربری خود را تکمیل کنید</p>
        <v-text-field v-model="registerForm.username" class="mt-4" :autofocus="true" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="نام کاربری *" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.password" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" type="password" label="کلمه عبور *" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.firstName" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="نام" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.lastName" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="نام خانوادگی" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.university" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="دانشگاه" variant="underlined"></v-text-field>
        <v-text-field v-model="registerForm.college" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="دانشکده" variant="underlined"></v-text-field>
        <BaseButton class="mt-4" title="ثبت‌ نام" backgroundColor="var(--color-background-secondary)"
            color="var(--color-text-primary)" radius="var(--border-radius-primary)" :isLoading="loading"
            @click="completeProfile" />
    </div>
</template>

<style lang="scss" scoped>.register-form {
    display: flex;
    justify-content: center;
    flex-direction: column;
    row-gap: .5rem;
    padding: 2rem .5rem;
}</style>