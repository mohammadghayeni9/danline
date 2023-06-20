<script setup>
import homeSVG from '@/components/svgs/home.svg';
import userSVG from '@/components/svgs/user.svg';
import mainLogoSMSVG from '@/components/icons/main-logo-sm.vue';

</script>

<template>
    <div class="menu">
        <router-link to="/">
            <homeSVG />
        </router-link>
        <div class="menu-logo">
            <mainLogoSMSVG class="menu-logo-svg" />
        </div>
        <router-link to="/account">
            <userSVG />
        </router-link>
    </div>
</template>

<style lang="scss" scoped>
.menu {
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    background-color: var(--color-background-light);
    height: 62px;
    width: 100%;
    border-top-right-radius: var(--border-radius-secondary);
    border-top-left-radius: var(--border-radius-secondary);
    position: fixed;
    bottom: 0;
    max-width: var(--width-max-size);
    left: 0;
    right: 0;
    padding-top: 8px;
    margin: auto;
    // column-gap: 2rem;

    &-logo {
        margin-top: -4rem;
        border-radius: 50%;
        max-width: 58px;
        max-height: 58px;
        min-width: 58px;
        min-height: 58px;
        background-color: var(--color-background-secondary);
        border: 4px solid var(--color-background-primary);

        &-svg {
            max-width: 50px;
            max-height: 50px;
            min-width: 50px;
            min-height: 50px;
            margin-top: 0.6rem;
        }
    }
}
</style>