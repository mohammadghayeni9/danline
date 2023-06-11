<script setup>
import { ref } from 'vue';

const emmits = defineEmits({
    bookSearchType: String,
})

const searchType = ref('all')

const changeTab = (value) => {
    searchType.value = value;
    emmits('bookSearchType', value)
}

</script>

<template>
    <div class="search-tab">
        <div class="search-tab_container">
            <div class="search-tab_container_btn" :class="{ 'active': searchType == 'all' }"
                @click="() => changeTab('all')">
                همه
            </div>
            <div class="search-tab_container_btn" :class="{ 'active': searchType == 'book' }"
                @click="() => changeTab('book')">
                کتاب
            </div>
            <div class="search-tab_container_btn" :class="{ 'active': searchType == 'subject' }"
                @click="() => changeTab('subject')">
                موضوع
            </div>
            <div class="search-tab_container_btn" :class="{ 'active': searchType == 'writer' }"
                @click="() => changeTab('writer')">
                نویسنده
            </div>
            <div class="search-tab_container_btn" :class="{ 'active': searchType == 'handout' }"
                @click="() => changeTab('handout')">
                جزوه
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.search-tab {
    &_container {
        width: 100%;
        height: 40px;
        // padding: 5px 6px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        &_btn {
            border-radius: 15px;
            transition: all .25s;
            font-size: 12px;
            height: 20px;
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 15px 16px;
            border: 1px solid #D9D9D9;
            box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
            color: #B6B397;

            &.active {
                background: #006790;
                color: white;
                border: 1px solid #006790;
            }
        }
    }
}
</style>