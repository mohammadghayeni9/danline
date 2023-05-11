<script setup>
import { ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';

const email = ref(null);

</script>

<template>
    <div class="forget-password">
        <p>لطفا آدرس ایمیل خود را وارد نمایید:</p>
        <v-text-field v-model="email" class="mt-3" :autofocus="true" placeholder="مثال: danline@gmail.com" base-color="var(--color-primary-main)" color="var(--color-primary-main)" variant="underlined"></v-text-field>
        <BaseButton class="mt-3" title="بازیابی رمز عبور" backgroundColor="var(--color-background-secondary)" color="var(--color-text-primary)" radius="var(--border-radius-primary)" />
    </div>
</template>

<style lang="scss" scoped>
    .forget-password {
        display: flex;
        justify-content: center;
        flex-direction: column;
        padding: 2rem .5rem;
        row-gap: 1rem;
    }
</style>