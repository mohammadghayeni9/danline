<script setup>
import { useRouter } from 'vue-router'
import logoHome from '@/assets/images/logo-home.png'

const router = useRouter();
</script>

<template>
    <div class="home">
        <div class="home-header">
            <div class="home-header__username">نام کاربری</div>
            <div class="home-header__icon">
                <img :src="logoHome">
            </div>
        </div>
        <div class="home-tiles">
            <div class="home-tiles__wrapper">
                <router-link to="/teacher-search" class="home-tiles__wrapper__tile item1">
                    ارزشیابی اساتید
                </router-link>
                <router-link to="/questionnaires" class="home-tiles__wrapper__tile item2">
                    پرسشنامه
                </router-link>
                <router-link to="/news-notifications" class="home-tiles__wrapper__tile item3">
                    اخبار و اطلاعیه
                </router-link>
                <router-link to="/book-search" class="home-tiles__wrapper__tile item4">
                    کتاب و جزوه
                </router-link>
                <router-link to="/" class="home-tiles__wrapper__tile item5">
                    پرسش و پاسخ
                </router-link>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.home {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: -18px;
        margin-bottom: 24px;

        &__username {
            font-weight: bold;
        }

        &__icon {
            img {
                width: 130px;
                max-width: 50vw;
            }
        }
    }

    &-tiles {
        display: flex;
        flex-direction: column;

        &__title {
            padding: 2rem 0;
        }

        &__wrapper {
            display: grid;
            grid-template-areas:
                'teacher teacher teacher teacher teacher questionnaire questionnaire'
                'answer answer news news news questionnaire questionnaire'
                'answer answer book book book book book';
            gap: 12px;


            &__tile {
                background-color: var(--color-background-lighter);
                border-radius: var(--border-radius-secondary);
                color: var(--color-text-primary);
                padding: 12px;
                text-align: center;
                box-shadow: var(--box-shadow-primary);
                cursor: pointer;

                &.item1 {
                    grid-area: teacher;
                    height: 85px;
                    background-color: var(--color-background-main);
                    color: var(--color-text-white);
                }

                &.item2 {
                    grid-area: questionnaire;
                    background-color: var(--color-background-yellow);
                }

                &.item3 {
                    grid-area: news;
                    height: 85px;
                    background-color: var(--color-background-secondary);
                }

                &.item4 {
                    grid-area: book;
                    height: 85px;
                    background-color: var(--color-background-green);
                    color: var(--color-text-white);
                }

                &.item5 {
                    grid-area: answer;
                    background-color: var(--color-background-light);
                    opacity: 0.5;
                }
            }
        }
    }
}
</style>