<script setup>
import contactSVG from '@/components/svgs/contact-us.svg';
import userSVG from '@/components/svgs/user.svg';
import mainLogoSMSVG from '@/components/icons/main-logo-sm.vue';
import { useRoute } from 'vue-router'
import { useProfileStore } from "@/stores/profile.js";

const profileStore = useProfileStore();

const setActiveProfileTab = (tabName) =>
	profileStore.setActiveProfileTab(tabName);

const getActiveProfileTab = () => 
    profileStore.getActiveProfileTab();

const route = useRoute();

</script>

<template>
    <div class="menu">
        <router-link class="menu-user" to="/profile" :class="{ 'active': route.name === 'profile' }">
            <userSVG />
            <span>پروفایل</span>
        </router-link>
        <router-link to="/" class="menu-logo">
            <mainLogoSMSVG class="menu-logo-svg" />
        </router-link>
        <router-link class="menu-home" to="/profile" @click="setActiveProfileTab('contact-us')" :class="{ 'active': route.name === 'profile' && getActiveProfileTab() == 'contact-us' }">
            <contactSVG />
            <span>ارتباط با ما</span>
        </router-link>
    </div>
</template>

<style lang="scss" scoped>
.menu {
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    background-color: var(--color-background-lighter);
    height: 60px;
    width: 90%;
    max-width: var(--width-max-size);
    border-radius: var(--border-radius-primary);
    position: fixed;
    bottom: 16px;
    left: 0;
    right: 0;
    padding-top: 8px;
    margin: auto;
    z-index: 1000;
    box-shadow: var(--box-shadow-secondary);
    background-image: url(../../assets/images/main-background.png);

    &-user {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        color: var(--color-text-primary);
        font-size: 0.75rem;

        &.active {
            color: var(--color-text-secondary);
            opacity: 0.75;

            :deep(path) {
                fill: var(--color-text-secondary);
            }
        }
    }

    &-logo {
        margin-top: -1rem;
        max-width: 70px;
        max-height: 70px;
        min-width: 70px;
        min-height: 70px;
        filter: drop-shadow(var(--box-shadow-secondary));

        &-svg {
            max-width: 62px;
            max-height: 62px;
            min-width: 62px;
            min-height: 62px;
            margin-top: 0.6rem;
        }
    }

    &-home {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        color: var(--color-text-primary);
        font-size: 0.75rem;
        
        &.active {
            color: var(--color-text-secondary);
            opacity: 0.75;

            :deep(path) {
                fill: var(--color-text-secondary) !important;
            }
        }
    }
}
</style>