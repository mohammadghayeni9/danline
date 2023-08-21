<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';
import { useAuthStore } from '@/stores/auth.js';
import { useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';

const authStore = useAuthStore();
const router = useRouter();
const toast = useToast();

const registerForm = reactive({
    username: '',
    password: '',
    firstName: '',
    lastName: '',
    university: null,
    faculty: null,
});
const loading = ref(false);
const universityList = computed(() => authStore.universityList?.data?.data?.universities);
const facultyList = computed(() => authStore.facultyList?.data?.data?.university?.faculty);

const completeProfile = () => {
    if (!registerForm.username) {
        toast.error("وارد کردن نام کاربری الزامی‌ست");
    } else if (!registerForm.password) {
        toast.error("وارد کردن کلمه عبور الزامی‌ست");
    } else {
        try {
        loading.value = true;
        authStore.completeProfile(registerForm).
            then(() => {
                loading.value = false;
                if (authStore.completionProfileData?.status == 200) {
                    toast.success("ثبت‌نام شما با موفقیت انجام شد\n با نام کاربری و کلمه عبور انتخابی وارد شوید")
                    localStorage.removeItem("token");
                    localStorage.setItem('username', registerForm.username);
                    router.push({
                        query: {
                            form: 'login'
                        }
                    })
                } else if (authStore.completionProfileError?.status == 400) {
                    toast.error("این نام کاربری قبلا توسط دانلاینی دیگری انتخاب شده است")
                } else {
                    toast.error('مشکلی رخ داده است لطفا دقایقی بعد مجدد تلاش کنید')
                }
            }).catch((error) => {
                loading.value = false;
            })
        } catch (error) {
            loading.value = false;
        }
    }
}

const getFacultyList = () => {
    authStore.getFacultyList(registerForm.university);
}

onMounted(() => {
    authStore.getUniversityList();
})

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
        <v-select v-model="registerForm.university" :items="universityList" item-value="id" item-title="name" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="دانشگاه" variant="underlined" dir="rtl" @update:modelValue="getFacultyList"></v-select>
        <v-select v-model="registerForm.faculty" :items="facultyList" item-value="id" item-title="name" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="دانشکده" variant="underlined" dir="rtl"></v-select>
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