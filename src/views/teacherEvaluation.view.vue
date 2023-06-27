<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Profile from '@/components/profile/Profile.vue';
import universitySVG from '@/components/svgs/university.svg';
import PersonalInfo from '@/components/profile/PersonalInfo.vue';
import CommentCard from '@/components/comment/CommentCard.vue';
import Background from '@/components/background/Background.vue';
import RatingCard from '@/components/RatingCard/RatingCard.vue';

</script>

<template>
    <div class="teacher-evaluation">
        <Background />
        <HeaderPage :searchInput="true" />
        <Profile class="teacher-evaluation__profile" image="../../public/Mohammad.jpg" name="فریبرز رحیم‌نیا"
            info="دانشگاه فردوسی مشهد" :icon="universitySVG" />
        <PersonalInfo :information="{}" title="اطلاعات فردی" />
        <div class="mt-8">
            <RatingCard />
        </div>
        <div class="teacher-evaluation__comments">
            <div class="teacher-evaluation__comments-title">دیدگاه‌ها</div>
            <div class="teacher-evaluation__comments-comment">
                <CommentCard />
                <CommentCard />
                <CommentCard />
                <CommentCard />
                <CommentCard />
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