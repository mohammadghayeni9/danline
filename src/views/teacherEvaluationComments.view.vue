<script setup>
import { computed, onMounted, ref } from 'vue';
import HeaderPage from '@/components/header/HeaderPage.vue';
import CommentCard from '@/components/comment/CommentCard.vue';
import Background from '@/components/background/Background.vue';
import commentIcon from '@/assets/icons/comment.png'
import loadingDots from '@/components/loadingDots.vue'
import { useTeacherStore } from '@/stores/teacher'
import { useRoute } from 'vue-router';

const teacherStore = useTeacherStore();
const route = useRoute();

const teacherCommentsComputed = computed(() => teacherStore.teacherComments?.data?.data?.comments)

const commentsLoading = ref(false)

const getTeacherComments = () => {
    try {
        commentsLoading.value = true;
        teacherStore.getTeacherComments(route.params.id).
            then(() => commentsLoading.value = false).
            catch(() => commentsLoading.value = false);
    } catch (error) {
        commentsLoading.value = false
        console.log(error.response);
    }
}

onMounted(() => {
    getTeacherComments()
})

</script>

<template>
    <div class="teacher-evaluation-comments">
        <Background />
        <HeaderPage :searchInput="false" />
        <div class="teacher-evaluation-comments__comments">
            <div class="teacher-evaluation-comments__comments-title">
                <img :src="commentIcon">
                <span>دیدگاه‌ها</span>
            </div>
            <loadingDots class="mx-auto" v-if="commentsLoading" />
            <div class="teacher-evaluation-comments__comments-comment" v-else-if="teacherCommentsComputed?.length">
                <CommentCard v-for="comment in teacherCommentsComputed" :commentCardData="comment" />
            </div>
            <div v-else class="teacher-evaluation-comments__comment-no-comment">
                در رابطه با این استاد دیدگاهی ثبت نشده‌ است
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.teacher-evaluation-comments {
    min-height: 100vh;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;

    &__comments {
        margin: 1.5rem auto;

        &-title {
            font-size: 1rem;
            margin-top: 4rem;
            margin-bottom: 0.75rem;
            display: flex;
            align-items: center;

            img {
                max-width: 44px;
                margin-right: -5px;
            }
        }

        &-comment {
            display: flex;
            flex-direction: column;
            row-gap: 1.25rem;

            &-no-comment {
                text-align: center;
                font-size: 0.8rem;
            }
        }
    }

}
</style>