<script setup>
import HeaderPage from '@/components/header/HeaderPage.vue';
import Background from '@/components/background/Background.vue';

</script>

<template>
    <div class="notifications">
        <Background />
        <HeaderPage :searchInput="true" />
        <div class="notifications-title">
            صفحه اطلاعیه در دست ساخت می‌باشد
        </div>
    </div>
</template>

<style lang="scss" scoped>
.notifications {
    min-height: 100vh;
    width: 100%;
    background-color: var(--color-background-primary);
    position: relative;
    overflow-x: hidden;
    text-align: center;
    
    &-title {
        margin-top: 2rem;
    }
}
</style>