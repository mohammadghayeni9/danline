<script setup>
import { toRefs, computed } from 'vue';
import { useRouter } from 'vue-router';
import apiConstants from '@/constants/api';
import placeholderImage from "@/assets/images/placeholder.png"

const router = useRouter()

const props = defineProps({
    teacherCardData: {
        type: Object,
        default: {}
    }
})

const { teacherCardData } = toRefs(props)

const pictureComputed = computed(() => {
    if (teacherCardData.value?.picture) {
        return apiConstants.baseURL + teacherCardData.value?.picture
    } else {
        return placeholderImage
    }
})

const goToTeacherPage = () => {
    router.push("/teacher-evaluation/" + teacherCardData.value.id)
}
</script>

<template>
    <div class="similar-teacher-card" @click="goToTeacherPage">
        <div class="similar-teacher-card__image">
            <img :src="pictureComputed" alt="">
            <div class="similar-teacher-card__image--score">
                {{ teacherCardData.score }}
            </div>
        </div>
        <div class="similar-teacher-card__info-wrapper">
            <div class="similar-teacher-card__info-wrapper__name">{{ teacherCardData.fullname }}</div>
            <div class="similar-teacher-card__info-wrapper__university">دانشگاه {{ teacherCardData.university }}</div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.similar-teacher-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: var(--color-background-lighter);
    border-radius: var(--border-radius-primary);
    max-width: 130px;
    min-width: 130px;
    padding: 5px;
    cursor: pointer;
    box-shadow: var(--box-shadow-secondary);

    &__image {
        position: relative;
        transform: translateY(-35px);
        border-radius: 50%;
        border: 5px solid var(--color-background-secondary);
        min-width: 120px;
        min-height: 120px;
        max-width: 120px;
        max-height: 120px;

        img {
            border-radius: 50%;
            min-width: 110px;
            min-height: 110px;
            max-width: 110px;
            max-height: 110px;
            object-fit: cover;
        }

        &--score {
            position: absolute;
            bottom: -5px;
            left: -15px;
            border-radius: 50%;
            background-color: var(--color-primary-main);
            min-width: 35px;
            min-height: 35px;
            max-width: 35px;
            max-height: 35px;
            color: var(--color-background-primary);
            padding-top: 5px;
            text-align: center;
        }
    }

    &__info-wrapper {
        margin-top: -15px;
        text-align: center;
        font-size: 0.85rem;
        display: flex;
        flex-direction: column;
        gap: 5px;
    }
}
</style>