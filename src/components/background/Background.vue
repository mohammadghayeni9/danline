<script>
</script>

<template>
    <div class="background1"></div>
    <div class="background2"></div>
</template>

<style lang="scss" scoped>
.background1 {
    position: absolute;
    width: 100%;
    height: 220px;
    top: 0;
    left: 0;
    right: 0;
    background-color: var(--color-background-lighter);
}

.background2 {
    position: absolute;
    top: 150px;
    border-radius: 50%;
    right: 50%;
    transform: translateX(50%);
    margin: auto;
    width: 824px;
    height: 732px;
    background-color: var(--color-background-primary);
}
</style>