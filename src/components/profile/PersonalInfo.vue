<script setup>
import { ref, toRefs } from 'vue';

const props = defineProps({
    title: {
        type: String,
    },
    information: {
        type: Object
    },
    type: {
        type: String,
        default: 'teacher'
    }
})

const { title, information, type } = toRefs(props);

const panel = ref([]);
</script>

<template>
    <div class="personal-info">
        <v-expansion-panels v-model="panel">
            <v-expansion-panel elevation="0" v-if="type === 'teacher'">
                <v-expansion-panel-title class="expansion-panel__title">{{ title }}</v-expansion-panel-title>
                <v-expansion-panel-text class="expansion-panel__text">
                    استاد گروه {{ information.group }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text">
                    تلفن: 05133283293
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text">
                    سایر: معاون طرح و برنامه دانشگاه فردوسی مشهد (1392-1400)
                </v-expansion-panel-text>
            </v-expansion-panel>
            <v-expansion-panel elevation="0" v-if="type === 'book'">
                <v-expansion-panel-title class="expansion-panel__title">{{ title }}</v-expansion-panel-title>
                <v-expansion-panel-text class="expansion-panel__text">
                    انتشارات: {{ information.field }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text">
                    کیفیت کتاب: دسته دوم
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text">
                    سایر: {{ information.description }}
                </v-expansion-panel-text>
            </v-expansion-panel>
        </v-expansion-panels>
    </div>
</template>

<style lang="scss">
.v-expansion-panel {
    border-radius: var(--border-radius-primary);
    background-color: var(--color-background-lighter);
    text-align: start;

    .expansion-panel {
        &__title {
            font-size: 0.9rem;
            padding: 18px 14px;
        }

        &__text {
            font-size: 0.8rem;
        }
    }
}
</style>
