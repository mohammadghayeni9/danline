<script setup>
import { ref, toRefs } from 'vue';

const props = defineProps({
    title: {
        type: String,
    },
    information: {
        type: Object
    }
})

const { title, information } = toRefs(props);

const panel = ref([]);
</script>

<template>
    <div class="personal-info">
        <v-expansion-panels
            v-model="panel"
        >
            <v-expansion-panel elevation="0">
                <v-expansion-panel-title class="personal-info__title">{{ title }}</v-expansion-panel-title>
                <v-expansion-panel-text class="personal-info__text">
                    استاد گروه مدیریت دانشکده علوم اداری و اقتصادی
                </v-expansion-panel-text>
                <v-expansion-panel-text class="personal-info__text">
                    تلفن: 05133283293
                </v-expansion-panel-text>
                <v-expansion-panel-text class="personal-info__text">
                    سایر: معاون طرح و برنامه دانشگاه فردوسی مشهد (1392-1400)
                </v-expansion-panel-text>
            </v-expansion-panel>
        </v-expansion-panels>
    </div>
</template>

<style lang="scss">
.personal-info {
    .v-expansion-panel {
        border-radius: var(--border-radius-primary);
        background-color: var(--color-background-lighter);
    }
}
</style>

<style lang="scss" scoped>
.personal-info {
    &__title {
        font-size: 1rem;
        padding: 18px 14px;
    }

    &__text {
        font-size: 0.8rem;
    }
}
</style>