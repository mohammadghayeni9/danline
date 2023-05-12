<script setup>
import BaseButton from '../../Base/BaseButton.vue';

</script>

<template>
    <div class="send-code">
        <p>کلمه عبور برای شما پیامک شد.</p>
        <BaseButton class="mt-3" title="بازیابی رمز عبور" backgroundColor="var(--color-background-secondary)" color="var(--color-text-primary)" radius="var(--border-radius-primary)" />
    </div>
</template>

<style lang="scss" scoped>
    .send-code {
        display: flex;
        justify-content: center;
        flex-direction: column;
        padding: 2rem .5rem 6rem;
        row-gap: 3rem;
    }
</style>