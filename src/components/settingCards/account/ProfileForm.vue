<script setup>
import BaseButton from '@/components/Base/BaseButton.vue'
import { useAuthStore } from '@/stores/auth.js';
import { computed, onMounted, ref, watch } from 'vue';
import { useToast } from 'vue-toastification';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const toast = useToast();
const router = useRouter();

const loading = ref(false);
const universityList = computed(() => authStore.universityList?.data?.data?.universities);
const facultyList = computed(() => authStore.facultyList?.data?.data?.university?.faculty);
const userProfile = computed(() => authStore.userProfileData?.data?.data?.information_of_user);
const genderItems = [{ title: 'مرد', value: 'M' }, { title: 'زن', value: 'F' }];
const yearItems = [];
const monthItems = [];
const dayItems = [];

const firstName = ref(null)
const lastName = ref(null)
const birthdate = ref(null)
const gender = ref(null)
const university = ref(null)
const faculty = ref(null)
const year = ref(null)
const month = ref(null)
const day = ref(null)
const isBirthdateValid = ref(true)

const getFacultyList = () => {
    faculty.value = null;
    authStore.getFacultyList(university.value);
}

const editProfile = () => {
    prepareBirthdate()
    if (isBirthdateValid.value) {
        loading.value = true
        authStore.editProfile({ firstName: firstName.value, lastName: lastName.value, birthdate: birthdate.value, gender: gender.value, university: university.value, faculty: faculty.value })
            .then(() => {
                if (authStore.completionProfileData?.status == 200) {
                    authStore.getUserProfile()
                    toast.success("پروفایل با موفقیت ویرایش شد")
                    router.push({
                        query: {
                            setting: 'account-menu'
                        }
                    });
                } else {
                    toast.error("مشکلی رخ داده است لطفا دقایقی بعد تلاش کنید")
                }
                loading.value = false
            })
            .catch(() => {
                loading.value = false
            })
    }
}

const fillItems = () => {
    for (let index = 1350; index <= 1400; index++) {
        yearItems.push(index);
    }
    for (let index = 1; index <= 12; index++) {
        monthItems.push(index);
    }
    for (let index = 1; index <= 31; index++) {
        dayItems.push(index);
    }
}

const prepareBirthdate = () => {
    if (year.value || month.value || day.value) {
        if (year.value && month.value && day.value) {
            birthdate.value = year.value + "-" + month.value + "-" + day.value
            isBirthdateValid.value = true
        } else {
            toast.error("تاریخ تولد را به صورت کامل وارد نمایید")
            isBirthdateValid.value = false
        }
    }
}

const splitBirthdate = (date) => {
    birthdate.value = date.split("-")
    year.value = birthdate.value[0]
    month.value = birthdate.value[1]
    day.value = birthdate.value[2]
    console.log(year.value, month.value, day.value)
}

onMounted(() => {
    authStore.getUserProfile();
    authStore.getUniversityList();
    watch(userProfile, () => {
        authStore.getFacultyList(userProfile.value?.university);
        firstName.value = userProfile.value?.first_name
        lastName.value = userProfile.value?.last_name
        gender.value = userProfile.value?.gender
        university.value = userProfile.value?.university
        faculty.value = userProfile.value?.collage
        splitBirthdate(userProfile.value?.birthday)
    })
    fillItems()
})

</script>

<template>
    <div class="profile-form">
        <p class="profile-form__title">
            تکمیل پروفایل
        </p>
        <div class="profile-form__form">
            <v-text-field v-model="firstName"  class="mt-4" base-color="var(--color-primary-main)"
                color="var(--color-primary-main)" label="نام" variant="underlined"></v-text-field>
            <v-text-field v-model="lastName" base-color="var(--color-primary-main)"
                color="var(--color-primary-main)" label="نام خانوادگی" variant="underlined"></v-text-field>
            <div class="profile-form__form__birth-date">
                <v-select v-model="day" :items="dayItems" base-color="var(--color-primary-main)"
                    color="var(--color-primary-main)" label="روز" variant="underlined" dir="rtl"></v-select>
                <v-select v-model="month" :items="monthItems" base-color="var(--color-primary-main)"
                    color="var(--color-primary-main)" label="ماه" variant="underlined" dir="rtl" @update:modelValue="getFacultyList"></v-select>
                <v-select v-model="year" :items="yearItems" base-color="var(--color-primary-main)"
                    color="var(--color-primary-main)" label="سال" variant="underlined" dir="rtl"></v-select>    
            </div>
            <v-select v-model="gender" :items="genderItems" item-value="value" item-title="title" base-color="var(--color-primary-main)"
                color="var(--color-primary-main)" label="جنسیت" variant="underlined" dir="rtl"></v-select>
            <v-select v-model="university" :items="universityList" item-value="id" item-title="name" base-color="var(--color-primary-main)"
                color="var(--color-primary-main)" label="دانشگاه" variant="underlined" dir="rtl" @update:modelValue="getFacultyList"></v-select>
            <v-select v-model="faculty" :items="facultyList" item-value="id" item-title="name" base-color="var(--color-primary-main)"
                color="var(--color-primary-main)" label="دانشکده" variant="underlined" dir="rtl"></v-select>
            <BaseButton class="profile-form__form--btn" height="40px" background-color="var(--color-background-secondary)" color="var(--color-text-primary)"
                title="تکمیل پروفایل" :isLoading="loading" @click="editProfile"></BaseButton>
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

        &__birth-date {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        &--btn {
            margin: 16px auto 10px auto;
            max-width: 150px;
        }
    }
}
</style>