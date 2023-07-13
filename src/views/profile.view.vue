<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';
import placeholderImage from "@/assets/images/placeholder.png"
import { ref } from 'vue';

const username = ref('');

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
    </div>
</template>

<style lang="scss" scoped>
.profile {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &__personal-info {
        margin-top: 4rem;
        display: flex;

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
            margin-top: 2rem;

            &-name {

            }

            &-id {

            }

            &-bio {
                &__title {
                    font-size: 0.65rem;
                    color: var(--color-text-light);
                }
            }
        }
    }
}
</style>