<script setup>
import { computed, onMounted } from 'vue';
import HeaderPage from '@/components/header/HeaderPage.vue';
import Profile from '@/components/profile/Profile.vue';
import universitySVG from '@/components/svgs/university.svg';
import PersonalInfo from '@/components/profile/PersonalInfo.vue';
import CommentCard from '@/components/comment/CommentCard.vue';
import Background from '@/components/background/Background.vue';
import RatingCard from '@/components/RatingCard/RatingCard.vue';
import { useTeacherStore } from '@/stores/teacher'
import { useRoute } from 'vue-router';

const teacherStore = useTeacherStore();
const route = useRoute();

const teacherDetailComputed = computed(() => teacherStore.teacherDetail?.data?.data?.master)
const teacherCommentsComputed = computed(() => teacherStore.teacherComments?.data?.data?.comments)

const getTeacherDetail = () => {
    try {
        teacherStore.getTeacherDetail(route.params.id);
    } catch (error) {
        console.log(error.response);
    }
}

const getTeacherComments = () => {
    try {
        teacherStore.getTeacherComments(route.params.id);
    } catch (error) {
        console.log(error.response);
    }
}

onMounted(() => {
    getTeacherDetail()
    getTeacherComments()
})

</script>

<template>
    <div class="teacher-evaluation">
        <Background />
        <HeaderPage :searchInput="true" />
        <Profile class="teacher-evaluation__profile" :profileData="teacherDetailComputed" :icon="universitySVG" />
        <PersonalInfo :information="teacherDetailComputed" title="اطلاعات فردی" />
        <div class="mt-3">
            <RatingCard />
        </div>
        <div class="teacher-evaluation__comments">
            <div class="teacher-evaluation__comments-title">دیدگاه‌ها</div>
            <div class="teacher-evaluation__comments-comment">
                <CommentCard v-for="comment in teacherCommentsComputed" :commentCardData="comment" />
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.teacher-evaluation {
    min-height: 100vh;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &__profile {
        margin: 3rem auto 1.5rem auto;
    }

    &__comments {
        margin: 1.5rem auto;

        &-title {
            font-size: 1rem;
            margin-bottom: 0.75rem;
        }

        &-comment {
            display: flex;
            flex-direction: column;
            row-gap: 1.25rem;
        }
    }

}
</style>