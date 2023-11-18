<script setup>
import { ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.js';
import { computed } from 'vue';
import { useToast } from 'vue-toastification';

const router = useRouter();
const authStore = useAuthStore();
const toast = useToast()

const loginData = computed(() => authStore.loginData);
const loginError = computed(() => authStore.loginError);
const loading = ref(false);

const username = ref(null);
const password = ref(null);

const updateQueryRoute = (queryString) => {
    router.push({
        query: {
            form: queryString
        }
    })
}

function parseJwt (token) {
    var base64Url = token.split('.')[1];
    var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
}

const login = async () => {
    if (!username.value) {
        toast.error('نام کاربری نمی‌تواند خالی باشد');
    } else if (!password.value) {
        toast.error('کلمه عبور نمی‌تواند خالی باشد');
    } else {
        try {
        loading.value = true;
        authStore.login(username.value, password.value).
            then(() => {
                if (loginData.value?.status == 200) {
                    let decodedToken = parseJwt(loginData.value.data.access);
                    localStorage.setItem('token', loginData.value.data.access);
                    localStorage.setItem('group', decodedToken.group);
                    localStorage.setItem('username', username.value);
                    router.push('/');
                    toast.success('با موفقیت وارد شدید')
                } else if (loginError.value?.status == 401) {
                    toast.error('نام کاربری یا کلمه عبور اشتباه است')
                } else {
                    toast.error('مشکلی رخ داده است لطفا دقایقی بعد تلاش کنید')
                }
                loading.value = false;
            }).catch(() => {
                loading.value = false;
            })
        } catch (error) {      
            console.log(error); 
            loading.value = false;
        }
    }
}
</script>

<template>
    <div class="login-form" @keyup.enter="login">
        <v-text-field v-model="username" :autofocus="true" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="نام کاربری" variant="underlined"></v-text-field>
        <v-text-field v-model="password" base-color="var(--color-primary-main)" color="var(--color-primary-main)" label="کلمه عبور" variant="underlined" type="password"></v-text-field>
        <BaseButton title="ورود" class="mt-3" backgroundColor="var(--color-background-secondary)" color="var(--color-text-primary)" radius="var(--border-radius-primary)" :isLoading="loading" @click="login"/>
        <v-row class="text-caption pt-4" justify="center">
            <v-col class="pa-0 pointer" cols="auto" @click="updateQueryRoute('forget-password')">
                فراموشی کلمه عبور
            </v-col>
            <v-col class="pa-0 px-2" cols="auto">/</v-col>
            <v-col class="pa-0 pointer" cols="auto" @click="updateQueryRoute('phone-number')">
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