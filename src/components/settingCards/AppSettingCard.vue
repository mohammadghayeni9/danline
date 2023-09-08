<script setup>
import { reactive } from "vue"
const appSetting = reactive({
    notification: false,
    darkMode: false,
})
</script>

<template>
    <div class="app-setting">
        <p class="app-setting__title">
            حساب کاربری
        </p>
        <div class="app-setting__item">
            <p class="">اعلان برنامه</p>
            <v-switch class="app-setting__item__switch" s v-model="appSetting.notification" color="success"></v-switch>
        </div>
        <div class="app-setting__divider"></div>
        <div class="app-setting__item">
            <p class="">حالت شب</p>
            <v-switch class="app-setting__item__switch" s v-model="appSetting.darkMode" color="success"></v-switch>
        </div>
    </div>
</template>

<style scoped lang="scss">
.app-setting {
    &__title {
        padding-left: 10px;
        padding-right: 10px;
        padding-bottom: 1rem;
    }

    &__item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-block: -0.4rem;
        padding-inline: 10px;

        &__switch {
            max-width: fit-content;
            max-height: 56px;
        }
    }

    &__divider {
        width: 100%;
        border-top: 1px solid var(--color-border-primary);
    }
}
</style>