<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from 'vue-toastification'

const toast = useToast();

const emits = defineEmits({
    selectSearchType: String,
})

const isBuyStrategy = ref(true);

const changeTab = (value) => {
    isBuyStrategy.value = value;
    emits('selectSearchType', value)
}

</script>

<template>
    <div class="search-tab">
        <div class="search-tab_container">
            <div class="search-tab_container_btn buy-btn" :class="{ 'active': isBuyStrategy }" @click="changeTab(true)">
                خرید کتاب
            </div>
            <div class="search-tab_container_btn sale-btn" :class="{ 'active': !isBuyStrategy }" @click="changeTab(false)">
                فروش کتاب
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.search-tab {
    &_container {
        width: 200px;
        height: 40px;
        border: 1px solid #006790;
        border-radius: 20px;
        padding: 5px 6px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        &_btn {
            border-radius: 20px;
            transition: all .4s;
            font-size: 14px;
            width: 90px;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            user-select: none;
            cursor: pointer;

            &.active {
                background: var(--color-background-yellow);
            }
        }
    }
}
</style>