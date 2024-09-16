<script setup>
import tickImage from '@/assets/images/tick-image.png'
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth.js';
import { useProfileStore } from "@/stores/profile.js"; 

const authStore = useAuthStore();
const profileStore = useProfileStore();

const setActiveProfileTab = (tabName) =>
	profileStore.setActiveProfileTab(tabName);

const userProfile = computed(() => authStore.userProfileData?.data?.data?.information_of_user);
const isProfileComplete = computed(()=> {
    if (userProfile.value) {
        if (userProfile.value?.birthday && userProfile.value?.collage && userProfile.value?.first_name
            && userProfile.value?.last_name && userProfile.value?.gender && userProfile.value?.university
        ) {
            return true;
        } else {
            return false;
        }
    }
    return false;
})

const financialData = computed(() => authStore.financialData?.data?.data);
const isFinancialInfoComplete = computed(()=> {
    if (financialData.value) {
        if (financialData.value?.card_number && financialData.value?.shaba_number) {
            return true;
        } else {
            return false;
        }
    }
    return false;
})
</script>

<template>
    <div class="account-menu">
        <p class="account-menu__title">
            حساب کاربری
        </p>

        <div class="account-menu__links">
            <button class="account-menu__links__link" :class="{ 'completed': isProfileComplete }" @click="setActiveProfileTab('account-profile')">
                <span>تکمیل پروفایل</span>
                <img class="account-menu__links__link--image" v-if="isProfileComplete" :src="tickImage">
            </button>
            <div class="account-menu__links__line"></div>
            <button class="account-menu__links__link" :class="{ 'completed': isFinancialInfoComplete }" @click="setActiveProfileTab('account-financial')">
                <span>اطلاعات مالی</span>
                <img class="account-menu__links__link--image" v-if="isFinancialInfoComplete" :src="tickImage">
            </button>
            <div class="account-menu__links__line"></div>
            <button class="account-menu__links__link" @click="setActiveProfileTab('account-change-password')">
                تغییر کلمه عبور
            </button>
            <div class="account-menu__links__line"></div>
            <button class="account-menu__links__link">
                <span class="account-menu__links__link--key">کد معرف</span>
                <span class="account-menu__links__link--value">{{ userProfile?.referral_code }}</span>
            </button>
            <div class="account-menu__links__line"></div>
            <button class="account-menu__links__link">
                <span class="account-menu__links__link--key">امتیاز</span>
                <span class="account-menu__links__link--value">{{ userProfile?.score }}</span>
            </button>
        </div>
    </div>
</template>

<style scoped lang="scss">
.account-menu {
    position: relative;
    width: 100%;

    &__title {
        padding-left: 10px;
        padding-right: 10px;
    }

    &__links {
        margin-top: 1.5rem;

        &__link {
            width: 100%;
            text-align: start;
            padding-left: 10px;
            padding-right: 10px;
            font-size: .75rem;
            padding-top: 6px;
            padding-bottom: 6px;
            display: flex;
            align-items: center;
            justify-content: space-between;

            &--image {
                width: 26px;
            }

            &--value {
                font-size: 0.95rem;
                background-color: var(--color-background-green);
                color: var(--color-text-white);
                padding: 1px 8px;
                border-radius: 6px;
            }
        }

        .completed {
            color: var(--color-background-green);
            font-weight: bold;
        }

        &__line {
            width: 100%;
            border-top: 1px solid var(--color-border-primary);
            margin: 5px auto;
        }
    }
}
</style>