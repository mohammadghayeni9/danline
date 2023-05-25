<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Profile from '@/components/profile/Profile.vue';
import universitySVG from '@/components/svgs/university.svg'
</script>

<template>
    <div class="teacher-evaluation">
        <HeaderPage :searchInput="true" />
        <Profile class="teacher-evaluation__profile" image="../../public/favicon.ico" name="فریبرز رحیم‌نیا" info="دانشگاه فردوسی مشهد" :icon="universitySVG"/>
        <div>information component</div>
        <div>evaluate component</div>
        <div>comment component</div>
    </div>
</template>

<style lang="scss" scoped>
.teacher-evaluation {
    min-height: 100vh;
    background-color: var(--color-background-primary);

    &__profile {
        margin-top: 2rem;
    }
}
</style>