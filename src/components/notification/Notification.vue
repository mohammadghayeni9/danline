<script setup>

</script>

<template>
    <router-link to="notifications/1" class="notification">
        <div class="notification__title">دانشجوی دانشگاه فردوسی مشهد برگزیده سومین دوره جایزه ملی کتاب سال جوانان شد.</div>
        <div class="notification__date">۲ روز پیش</div>
    </router-link>
</template>

<style lang="scss" scoped>
.notification {
    display: flex;
    flex-direction: column;
    padding: 10px;
    border-radius: var(--border-radius-secondary);
    background-color: var(--color-background-light);
    color: var(--color-text-primary);
    width: 100%;

    &__title {
        padding: 5px;
        font-size: 0.8rem;
    }

    &__date {
        display: flex;
        justify-content: end;
        font-size: 0.75rem;
    }
}
</style>