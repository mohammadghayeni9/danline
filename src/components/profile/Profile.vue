<script setup>
import { computed, toRefs } from 'vue';
import apiConstants from '@/constants/api';
import placeholderImage from "@/assets/images/placeholder.png"

const props = defineProps({
    profileData: {
        type: Object,
        default: {}
    }
});

const { profileData } = toRefs(props);

const profileImageComputed = computed(() => {
    if (profileData.value?.picture) {
        return apiConstants.baseURL + profileData.value?.picture
    } else {
        return placeholderImage
    }
})
const averageScoreComputed = computed(() => profileData.value?.score)
</script>

<template>
    <div class="profile">
        <div class="profile__image">
            <img :src="profileImageComputed">
            <div class="profile__score">
                {{ averageScoreComputed }}
            </div>
        </div>
        <div class="profile__name">{{ profileData.fullname }}</div>
        <div class="profile__info">
            دانشگاه 
            {{ profileData.university }}
        </div>
    </div>
</template>

<style lang="scss" scoped>
.profile {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    &__image {
        border-radius: 50%;
        border: 5px solid var(--color-background-secondary);
        position: relative;
        min-width: 120px;
        min-height: 120px;
        max-width: 120px;
        max-height: 120px;
        box-shadow: var(--box-shadow-secondary);

        img {
            min-width: 110px;
            min-height: 110px;
            max-width: 110px;
            max-height: 110px;
            object-fit: cover;
            object-position: center;
            border-radius: 50%;
        }
    }

    &__score {
        position: absolute;
        bottom: -8px;
        left: -8px;
        border-radius: 50%;
        background-color: var(--color-primary-main);
        min-width: 35px;
        min-height: 35px;
        max-width: 35px;
        max-height: 35px;
        color: var(--color-background-primary);
        padding-top: 5px;
        text-align: center;
        margin: auto;
    }

    &__name {
        padding: 15px 0 8px 0;
    }

    &__info {
        // .icon-svg {
        //     max-width: ;
        // }
    }
}
</style>