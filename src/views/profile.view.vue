<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import placeholderImage from "@/assets/images/placeholder.png"
import { computed, ref } from 'vue';

const username = computed(() => localStorage.getItem('username'));
const accountPanel = ref(false);
const settingPanel = ref(false);
const contactUsPanel = ref(false);

</script>

<template>
    <div class="profile">
        <Background />
        <HeaderPage />
        ‌<div class="profile__personal-info">
            <div class="profile__personal-info__image">
                <img :src="placeholderImage" alt="">
            </div>
            <div class="profile__personal-info__info">
                <div class="profile__personal-info__info-name">محمد قاینی</div>
                <div class="profile__personal-info__info-id">
                    <v-text-field v-model="username" base-color="var(--color-primary-main)"
                        color="var(--color-primary-main)" variant="underlined"></v-text-field>
                </div>
                <div class="profile__personal-info__info-bio">
                    <div class="profile__personal-info__info-bio__title">بیوگرافی</div>
                    <div class="profile__personal-info__info-bio__text">استاد هیئت علمی دانشگاه فردوسی</div>
                </div>
            </div>
        </div>
        <div class="profile__account">
            <v-expansion-panels v-model="accountPanel">
                <v-expansion-panel elevation="0">
                    <v-expansion-panel-title class="personal-info__title">حساب کاربری</v-expansion-panel-title>
                    <v-expansion-panel-text class="personal-info__text">
                        تلفن: 05133283293
                    </v-expansion-panel-text>
                    <v-expansion-panel-text class="personal-info__text">
                        سایر: معاون طرح و برنامه دانشگاه فردوسی مشهد (1392-1400)
                    </v-expansion-panel-text>
                </v-expansion-panel>
            </v-expansion-panels>
        </div>
        <div class="profile__setting">
            <v-expansion-panels v-model="settingPanel">
                <v-expansion-panel elevation="0">
                    <v-expansion-panel-title class="personal-info__title">تنظیمات نرم‌افزار</v-expansion-panel-title>
                    <v-expansion-panel-text class="personal-info__text">
                        تلفن: 05133283293
                    </v-expansion-panel-text>
                    <v-expansion-panel-text class="personal-info__text">
                        سایر: معاون طرح و برنامه دانشگاه فردوسی مشهد (1392-1400)
                    </v-expansion-panel-text>
                </v-expansion-panel>
            </v-expansion-panels>
        </div>
        <div class="profile__contact-us">
            <v-expansion-panels v-model="contactUsPanel">
                <v-expansion-panel elevation="0">
                    <v-expansion-panel-title class="personal-info__title">ارتباط با ما</v-expansion-panel-title>
                    <v-expansion-panel-text class="personal-info__text">
                        تلفن: 05133283293
                    </v-expansion-panel-text>
                    <v-expansion-panel-text class="personal-info__text">
                        سایر: معاون طرح و برنامه دانشگاه فردوسی مشهد (1392-1400)
                    </v-expansion-panel-text>
                </v-expansion-panel>
            </v-expansion-panels>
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

    &__personal-info {
        margin-top: 2rem;
        display: flex;
        justify-content: space-around;
        align-items: flex-end;

        &__image {
            border-radius: 50%;
            border: 8px solid var(--color-background-primary);
            overflow: hidden;

            img {
                max-width: 125px;
                max-height: 125px;
                min-width: 125px;
                min-height: 125px;
                object-fit: cover;
            }
        }

        &__info {

            &-name {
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
                    font-size: 0.85rem;
                }
            }
        }
    }
}
</style>