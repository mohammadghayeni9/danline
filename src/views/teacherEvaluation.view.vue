<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import HeaderPage from '@/components/header/HeaderPage.vue';
import Profile from '@/components/profile/Profile.vue';
import universitySVG from '@/components/svgs/university.svg';
import PersonalInfo from '@/components/profile/PersonalInfo.vue';
import CommentCard from '@/components/comment/CommentCard.vue';
import Background from '@/components/background/Background.vue';
import RatingCard from '@/components/RatingCard/RatingCard.vue';
import commentIcon from '@/assets/icons/comment.png'
import loadingDots from '@/components/loadingDots.vue'
import SimilarTeacherCard from '@/components/teacher/SimilarTeacherCard.vue'
import { useTeacherStore } from '@/stores/teacher'
import { useRoute } from 'vue-router';
import { useToast } from 'vue-toastification'

const teacherStore = useTeacherStore();
const route = useRoute();
const toast = useToast();

const teacherDetailComputed = computed(() => teacherStore.teacherDetail?.data?.data?.master)
const isTeacherEvaluatedComputed = computed(() => teacherStore.teacherDetail?.data?.data?.evaluated)
const teacherCommentsComputed = computed(() => teacherStore.teacherComments?.data?.data?.comments)

const commentsLoading = ref(false)
const commentLoading = ref(false)
const newCommentText = ref('')

const getTeacherDetail = () => {
    try {
        teacherStore.getTeacherDetail(route.params.id);
    } catch (error) {
        console.log(error.response);
    }
}

const getTeacherComments = () => {
    try {
        commentsLoading.value = true
        teacherStore.getTeacherComments(route.params.id).
            then(() => commentsLoading.value = false).
            catch(() => commentsLoading.value = false)
    } catch (error) {
        commentsLoading.value = false
        console.log(error.response)
    }
}

const sendComment = () => {
    if (newCommentText.value) {
        try {
            commentLoading.value = true;
            teacherStore.sendComment(route.params.id, newCommentText.value).
                then(() => {
                    if (teacherStore.teacherComment?.status == 200) {
                        teacherStore.getTeacherComments(route.params.id)
                        commentLoading.value = false
                        newCommentText.value = ""
                        toast.success('دیدگاه شما با موفقیت ثبت شد')
                    }
                }).
                catch(() => commentLoading.value = false)
        } catch (error) {
            commentLoading.value = false
            console.log(error.response);
        }
    } else {
        toast.error('دیدگاهی وارد نشده')
    }
}

onMounted(() => {
    watch(route, () => {
        if (route.name == "teacher-evaluation") {
            getTeacherDetail()
            getTeacherComments()
        }
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        })
    }, { immediate: true })
})

</script>

<template>
    <div class="teacher-evaluation">
        <Background />
        <HeaderPage :searchInput="false" back-url="/teacher-search" />
        <Profile class="teacher-evaluation__profile" :profileData="teacherDetailComputed" :icon="universitySVG" />
        <PersonalInfo :information="teacherDetailComputed" title="اطلاعات فردی" />
        <div class="mt-4" v-if="teacherDetailComputed && teacherDetailComputed.items_eval?.length">
            <RatingCard :teacherCardData="teacherDetailComputed" :isTeacherEvaluated="isTeacherEvaluatedComputed" />
        </div>
        <div class="teacher-evaluation__comments">
            <div class="teacher-evaluation__comments-title">
                <img :src="commentIcon">
                <span>دیدگاه‌ها</span>
                <router-link class="teacher-evaluation__comments__link" :to="route.params.id + '/comments'">همه
                    دیدگاه‌ها
                </router-link>
            </div>
            <loadingDots class="mx-auto" v-if="commentsLoading" />
            <div class="teacher-evaluation__comments-comment" v-else-if="teacherCommentsComputed?.length">
                <CommentCard v-for="comment in teacherCommentsComputed" :commentCardData="comment" />
            </div>
            <div v-else class="teacher-evaluation__comments-no-comment">
                در رابطه با این استاد دیدگاهی ثبت نشده‌ است
            </div>
        </div>
        <div class="teacher-evaluation__input-wrapper">
            <textarea class="teacher-evaluation__input-wrapper__textarea" v-model="newCommentText" name="comment"
                placeholder="ارسال دیدگاه ..."></textarea>
            <button class="teacher-evaluation__input-wrapper__button" @click="sendComment">
                <loadingDots class="mx-auto" v-if="commentLoading" />
                <span v-else>ثبت دیدگاه</span>
            </button>
        </div>
        <div class="teacher-evaluation__similar-teachers" v-if="teacherDetailComputed">
            <SimilarTeacherCard v-for="teacher in teacherDetailComputed.similar_master" :teacherCardData="teacher" />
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
            display: flex;
            align-items: center;

            img {
                max-width: 44px;
                margin-right: -5px;
            }
        }

        &__link {
                color: var(--colo-text-primary);
                font-size: 0.8rem;
                display: flex;
                justify-content: flex-end;
                margin-right: auto;
                padding-left: 5px;
            }

        &-comment {
            display: flex;
            flex-direction: column;
            row-gap: 1.25rem;
        }

        &-no-comment {
            text-align: center;
            font-size: 0.8rem;
        }
    }

    &__input-wrapper {

        &__textarea {
            margin-top: 12px;
            border: 1px solid var(--color-text-primary);
            border-radius: var(--border-radius-primary);
            width: 100%;
            min-height: 120px;
            outline: none;
            padding: 12px;
            font-size: 0.9rem;
        }

        &__button {
            background-color: var(--color-primary-main);
            color: var(--color-text-white);
            border-radius: var(--border-radius-primary);
            font-size: 0.7rem;
            padding: 0.65rem 1.2rem;
            min-width: 100px;
            min-height: 45px;
            display: block;
            margin-right: auto;
            margin-top: 10px;
        }
    }

    &__similar-teachers {
        margin-top: 25px;
        padding: 30px 0;
        overflow-x: auto;
        display: flex;
        gap: 25px;
    }
}
</style>