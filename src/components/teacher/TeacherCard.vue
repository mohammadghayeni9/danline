<script setup>
</script>

<template>
    <div class="teacher-card">
        <div class="teacher-card__info">
            <div class="teacher-card__info-image">
                <img src="../../../public/Mohammad.jpg" alt="">
            </div>
            <div class="teacher-card__info-wrapper">
                <div class="teacher-card__info-wrapper__name">فریبرز رحیم‌نیا</div>
                <div class="teacher-card__info-wrapper__university">دانشگاه فردوسی مشهد</div>
            </div>
        </div>
        <div class="teacher-card__counter">
            ۳
        </div>
    </div>
</template>

<style lang="scss" scoped>
.teacher-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: var(--color-background-lighter);
    border-radius: var(--border-radius-primary);
    max-height: 65px;
    min-height: 65px;
    padding: 0 6px 0 10px;
    cursor: pointer;

    &__info {
        display: flex;
        align-items: center;
        column-gap: 1rem;

        &-image {
            border-radius: 50%;
            border: 3px solid var(--color-background-secondary);
            overflow: hidden;
            min-width: 68px;
            min-height: 68px;
            max-width: 68px;
            max-height: 68px;

            img {
                min-width: 62px;
                min-height: 62px;
                max-width: 62px;
                max-height: 62px;
                object-fit: cover;
            }
        }

        &-wrapper {
            text-align: right;
            font-size: 0.9rem;
        }
    }

    &__counter {
        border-radius: 50%;
        background-color: var(--color-primary-main);
        min-width: 35px;
        min-height: 35px;
        max-width: 35px;
        max-height: 35px;
        color: var(--color-background-primary);
        padding-top: 5px;
    }
}
</style>