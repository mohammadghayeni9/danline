<script setup>
import { toRefs } from 'vue';

const props = defineProps({
    image: {
        type: String
    },
    name: {
        type: String
    },
    info: {
        type: String
    },
    icon: {
        type: String
    }
});

const { image, name, university, author, icon } = toRefs(props);
</script>

<template>
    <div class="profile">
        <div class="profile__image">
            <img :src="image">
        </div>
        <div class="profile__name">{{ name }}</div>
        <div class="profile__info">
            <!-- <component :is="icon" class="icon-svg"></component> -->
            {{ info }}
        </div>
    </div>
</template>

<style lang="scss" scoped>
.profile {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    &__image {
        border-radius: 50%;
        overflow: hidden;
        border: 5px solid var(--color-background-secondary);

        img {
            min-width: 110px;
            min-height: 100px;
            max-width: 110px;
            max-height: 100px;
            object-fit: cover;
        }
    }

    &__name {
        padding: 15px 0 8px 0;
    }

    &__info {
        // .icon-svg {
        //     max-width: ;
        // }
    }
}
</style>