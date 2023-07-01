<script setup>
import { computed, toRefs } from 'vue';
import apiConstants from '@/constants/api';

const props = defineProps({
    profileData: {
        type: Object,
        default: {}
    },
    icon: {
        type: String
    }
});

const { profileData, icon } = toRefs(props);

const profileImageComputed = computed(() => apiConstants.baseURL + profileData.value?.picture)
</script>

<template>
    <div class="profile">
        <div class="profile__image">
            <img :src="profileImageComputed">
        </div>
        <div class="profile__name">{{ profileData.fullname }}</div>
        <div class="profile__info">
            <!-- <component :is="icon" class="icon-svg"></component> -->
            {{ info }}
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
        overflow: hidden;
        border: 5px solid var(--color-background-secondary);

        img {
            min-width: 110px;
            min-height: 100px;
            max-width: 110px;
            max-height: 100px;
            object-fit: cover;
        }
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