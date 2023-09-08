<script setup>
import { reactive } from "vue"
const appSetting = reactive({
    notification: false,
    darkMode: false,
})
</script>

<template>
    <div class="contant-us">
        <p class="contant-us__title">
            ارتباط با ما
        </p>
        <div class="contant-us__content">
            لطفا هر گونه نظر، انتقاد و پیشنهاد خود را برای ما به آدرس ایمیل danline@gmail.com ارسال نمایید.
        </div>
    </div>
</template>

<style scoped lang="scss">
.contant-us {
    &__title {
        padding-left: 10px;
        padding-right: 10px;
        padding-bottom: 1.5rem;
    }

    &__content {
        padding-left: 10px;
        padding-right: 10px;
        padding-bottom: 1rem;
        font-size: .8rem;
    }
}
</style>