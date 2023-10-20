<script setup></script>

<template>
    <div class="navbar">
        <img src="../assets/images/md_navbar_background.svg" alt="" class="navbar_background" />
        <div class="navbar_icons">
            <div class="navbar_icons-right">
                <div class="pt-3 curser-pointer">
                    <img src="../assets/icons/home_icon__navbar.svg" alt="">
                </div>
                <div class="pt-3 curser-pointer">
                    <img src="../assets/icons/contact_icon__navbar.svg" alt="">
                </div>
            </div>
            <div class="navbar_icons-center d-flex justify-center align-center pt-2">
                <img src="../assets/icons/massage_icon__navbar.svg" alt="">
            </div>
            <div class="navbar_icons-left">
                <div class="pt-3 curser-pointer">
                    <img src="../assets/icons/news_icon__navbar.svg" alt="">
                </div>
                <div class="pt-3 curser-pointer">
                    <img src="../assets/icons/setting_icon__navbar.svg" alt="">
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.navbar {
    position: fixed;
    bottom: 0;
    left: 0;
    height: 61px;
    width: 100%;
    right: 0;

    &_background {
        position: absolute;
        display: block;
        margin: auto;
        left: 0;
        right: 0;
        width: 360px;
    }

    &_icons {
        position: relative;
        height: 100%;
        width: 360px;
        margin: auto;
        display: flex;
        justify-content: space-between;
        &-left,
        &-right {
            display: flex;
            gap: 1.8rem;
            padding: 0 1rem;
            align-items: center;
            .curser-pointer {
                cursor: pointer;
            }
        }
        &-center {
            background-color: var(--color-background-yellow);
            width: 50px;
            height: 50px;
            border-radius: 50%;
            position: absolute;
            top: -22px;
            left: 0;
            right: 0;
            margin: auto;
            box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.5);
            cursor: pointer;
        }
    }
}
</style>