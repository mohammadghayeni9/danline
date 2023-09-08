<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import placeholderImage from "@/assets/images/placeholder.png"
import cameraImage from "@/assets/images/camera.png"
import logoutIcon from "@/assets/images/logout.png"
import BaseButton from "@/components/Base/BaseButton.vue"
import MenuCardSetting from "@/components/settingCards/MenuCardSetting.vue";
import AccountMenu from '@/components/settingCards/account/AccountMenu.vue';
import ContactusCard from '@/components/settingCards/ContactusCard.vue'

import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppSettingCard from '@/components/settingCards/AppSettingCard.vue';

import backSVG from '@/components/svgs/back.svg';


const username = ref(localStorage.getItem('username'));
const temp = ref(null)
const accountPanel = ref(false);
const passwordPanel = ref(false);
const settingPanel = ref(false);
const contactUsPanel = ref(false);

const currentPassword = ref(null);
const newPassword = ref(null);
const newPasswordRepetition = ref(null);

const router = useRouter();
const route = useRoute();

const activeComponent = computed(() => {
    switch (route.query.setting) {
        case 'menu':
            return MenuCardSetting;

        case 'account-menu':
            return AccountMenu;

        case 'account-profile':
            return RegisterForm;

        case 'account-change-password':
            return PhoneNumberForm;

        case 'app-setting':
            return AppSettingCard;

        case 'contact-us':
            return ContactusCard;

        case 'help':
            return ContactusCard;

        default:
            router.push({
                query: {
                    setting: 'menu'
                }
            });
            return MenuCardSetting;
    }
});

const imageFile = ref(null);
const profileImageComputed = computed(() => imageFile.value || placeholderImage)

const uploadImage = (e) => {
    const file = e.target?.files?.[0]; 
    if (file) {
        const fileReader = new FileReader();
        fileReader.readAsDataURL(file);
        fileReader.addEventListener("load", function () {
            imageFile.value = this.result;
        }); 
    }
}

const logout = () => {
    localStorage.clear();
    location.reload();
}

const goBack = () => router.back();
</script>

<template>
    <div class="profile">
        <Background />
        <HeaderPage />
        ‌<div class="profile__personal-info">
            <div class="profile__personal-info__image">
                <img :src="profileImageComputed" class="profile__personal-info__image--profile" alt="">
                <label for="upload-image" class="profile__personal-info__image--upload">
                    <img :src="cameraImage" alt="">
                </label>
                <input type="file" @change="uploadImage" hidden id="upload-image">
            </div>
            <div class="profile__personal-info__info">
                <div class="profile__personal-info__info-name">محمد قاینی</div>
                <div class="profile__personal-info__info-id">
                    <v-text-field v-model="username" base-color="var(--color-primary-main)"
                        color="var(--color-primary-main)" variant="underlined" readonly></v-text-field>
                </div>
                <div class="profile__personal-info__info-bio">
                    <div class="profile__personal-info__info-bio__title">بیوگرافی</div>
                    <div class="profile__personal-info__info-bio__text">استاد هیئت علمی دانشگاه فردوسی</div>
                </div>
            </div>
        </div>
        <div class="profile__card">
            <backSVG class="back-svg" v-if="route.query.setting !== 'menu'" @click="goBack" />
            <component :is="activeComponent" />
        </div> 
        <!-- <div class="profile__account">
            <v-expansion-panels v-model="accountPanel">
                <v-expansion-panel elevation="0">
                    <v-expansion-panel-title class="expansion-panel__title">حساب کاربری</v-expansion-panel-title>
                    <v-expansion-panel-text class="expansion-panel__text">
                        اطلاعات مربوط به حساب کاربری در اینجا قرار خواهد گرفت
                    </v-expansion-panel-text>

                    <v-expansion-panel-text class="expansion-panel__text">
                        <v-expansion-panels v-model="passwordPanel">
                            <v-expansion-panel>
                                <v-expansion-panel-title class="expansion-panel__title">تغییر کلمه عبور
                                </v-expansion-panel-title>
                                <v-expansion-panel-text class="expansion-panel__text">
                                    <v-text-field label="کلمه عبور فعلی" v-model="currentPassword"
                                        base-color="var(--color-primary-main)" color="var(--color-primary-main)"
                                        variant="underlined"></v-text-field>
                                    <v-text-field label="کلمه عبور جدید" v-model="newPassword"
                                        base-color="var(--color-primary-main)" color="var(--color-primary-main)"
                                        variant="underlined"></v-text-field>
                                    <v-text-field label="تکرار کلمه عبور" v-model="newPasswordRepetition"
                                        base-color="var(--color-primary-main)" color="var(--color-primary-main)"
                                        variant="underlined"></v-text-field>
                                    <BaseButton height="40px" background-color="var(--color-background-yellow)"
                                        title="تغییر کلمه عبور" class="mt-2"></BaseButton>
                                </v-expansion-panel-text>
                            </v-expansion-panel>
                        </v-expansion-panels>
                    </v-expansion-panel-text>
                </v-expansion-panel>
            </v-expansion-panels>
        </div>
        <div class="profile__setting">
            <v-expansion-panels v-model="settingPanel">
                <v-expansion-panel elevation="0">
                    <v-expansion-panel-title class="expansion-panel__title">تنظیمات نرم‌افزار</v-expansion-panel-title>
                    <v-expansion-panel-text class="expansion-panel__text">
                        اطلاعات مربوط به تنظیمات نرم‌افزار در اینجا قرار خواهد گرفت
                    </v-expansion-panel-text>
                </v-expansion-panel>
            </v-expansion-panels>
        </div>
        <div class="profile__contact-us">
            <v-expansion-panels v-model="contactUsPanel">
                <v-expansion-panel elevation="0">
                    <v-expansion-panel-title class="expansion-panel__title">ارتباط با ما</v-expansion-panel-title>
                    <v-expansion-panel-text class="expansion-panel__text">
                        لطفا هرگونه نظر، انتقاد و پیشنهاد خود را برای ما به آدرس ایمیل danline@gmail.com ارسال نمایید.
                    </v-expansion-panel-text>
                </v-expansion-panel>
            </v-expansion-panels>
        </div> -->
        <div class="profile__logout" @click="logout">
            <span>خروج از حساب کاربری</span>
            <img :src="logoutIcon">
        </div>
    </div>
</template>

<style lang="scss" scoped>
.profile {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;
    gap: 20px;

    &__card {
        padding: 14px;
        position: relative;
        border-radius: var(--border-radius-primary);
        background-color: var(--color-background-lighter);
        border: 2px solid var(--color-background-lighter);
        transition: all 2.4s ease;
        font-size: .9rem;
    }

    &__personal-info {
        margin-top: 2rem;
        margin-bottom: 1rem;
        display: flex;
        justify-content: space-around;
        align-items: flex-start;

        &__image {
            border-radius: 50%;
            border: 8px solid var(--color-background-primary);
            position: relative;

            &--profile {
                max-width: 125px;
                max-height: 125px;
                min-width: 125px;
                min-height: 125px;
                object-fit: cover;
                border-radius: 50%;
            }

            &--upload {
                position: absolute;
                bottom: 8px;
                right: 2px;
                transform: scale(1.25);
                cursor: pointer;
            }
        }

        &__info {

            &-name {
                margin-top: 1.5rem;
                margin-bottom: -0.25rem;
            }

            &-id {}

            &-bio {
                margin-top: -0.75rem;

                &__title {
                    font-size: 0.65rem;
                    color: var(--color-text-light);
                    margin-bottom: 0.2rem;
                }

                &__text {
                    font-size: 0.8rem;
                }
            }
        }
    }

    &__logout {
        display: flex;
        align-items: center;
        margin-right: auto;
        gap: 5px;
        margin-top: 0.5rem;
        cursor: pointer;
        max-width: fit-content;

        span {
            font-size: 0.8rem;
        }

        img {
            max-width: 30px;
        }
    }

    .back-svg {
        cursor: pointer;
        margin-right: auto;
        position: absolute;
        left: 1rem;
        top: 1rem;
        scale: .8;
        z-index: 20;
    }
}
</style>