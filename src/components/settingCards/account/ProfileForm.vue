<script setup>
import BaseButton from '@/components/Base/BaseButton.vue'
import { useAuthStore } from '@/stores/auth.js';
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';

const authStore = useAuthStore();
const router = useRouter();
const toast = useToast();

const information = reactive({
    firstName: '',
    lastName: '',
    university: null,
    faculty: null,
});

const loading = ref(false);
const universityList = computed(() => authStore.universityList?.data?.data?.universities);
const facultyList = computed(() => authStore.facultyList?.data?.data?.university?.faculty);


const getFacultyList = () => {
    information.faculty = null;
    authStore.getFacultyList(information.university);
}

onMounted(() => {
    authStore.getUniversityList();
})

</script>

<template>
    <div class="profile-form">
        <p class="profile-form__title">
            تکمیل پروفایل
        </p>
        <div class="profile-form__form">
            <v-text-field v-model="information.firstName" class="mt-4" base-color="var(--color-primary-main)"
                color="var(--color-primary-main)" label="نام" variant="underlined"></v-text-field>
            <v-text-field v-model="information.lastName" base-color="var(--color-primary-main)"
                color="var(--color-primary-main)" label="نام خانوادگی" variant="underlined"></v-text-field>
            <v-select v-model="information.university" :items="universityList" item-value="id" item-title="name" base-color="var(--color-primary-main)"
                color="var(--color-primary-main)" label="دانشگاه" variant="underlined" dir="rtl" @update:modelValue="getFacultyList"></v-select>
            <v-select v-model="information.faculty" :items="facultyList" item-value="id" item-title="name" base-color="var(--color-primary-main)"
                color="var(--color-primary-main)" label="دانشکده" variant="underlined" dir="rtl"></v-select>
            <BaseButton class="profile-form__form--btn" height="40px" background-color="var(--color-background-main)" color="var(--color-text-white)"
                title="تکمیل پروفایل" :isLoading="loading" @click="completeProfile"></BaseButton>
        </div>
    </div>
</template>

<style scoped lang="scss">
.profile-form {
    &__title {
        padding-left: 10px;
        padding-right: 10px;
        padding-bottom: 1rem;
    }

    &__form {
        padding: 0 45px;
        max-width: 320px;
        margin: -20px auto 0 auto;
        
        &--btn {
            margin: 16px auto 10px auto;
            max-width: 150px;
        }
    }
}
</style>