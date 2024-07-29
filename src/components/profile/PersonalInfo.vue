<script setup>
import { ref, toRefs, onMounted, computed } from 'vue';
import { useBookStore } from "@/stores/book";

const bookStore = useBookStore()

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

const statusItems = computed(
	() => bookStore.statusItems?.data?.data?.quality_list
);

const qualityComputed = computed(() => statusItems.value?.filter((item) => item.id == information.value.quality)[0].name)

onMounted(() => {
    bookStore.getStatusItems();
})

const panel = ref([]);
</script>

<template>
    <div class="personal-info">
        <v-expansion-panels v-model="panel">
            <v-expansion-panel elevation="0" v-if="type === 'teacher'">
                <v-expansion-panel-title class="expansion-panel__title">{{ title }}</v-expansion-panel-title>
                <v-expansion-panel-text class="expansion-panel__text" v-if="information?.collage">
                    دانشکده: {{ information.collage }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text" v-if="information?.group">
                    گروه: {{ information.group }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text" v-if="information?.phone_number">
                    شماره دفتر: {{ information.phone_number }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text" v-if="information?.email">
                    ایمیل: {{ information.email }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text" v-if="information?.page_address">
                    آدرس صفحه شخصی: {{ information.page_address }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text"  v-if="information?.description">
                    سایر: {{ information.description }}
                </v-expansion-panel-text>
            </v-expansion-panel>
            <v-expansion-panel elevation="0" v-if="type === 'book'">
                <v-expansion-panel-title class="expansion-panel__title">{{ title }}</v-expansion-panel-title>
                <v-expansion-panel-text class="expansion-panel__text">
                    موضوع: {{ information.field }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text">
                    وضعیت: {{ qualityComputed }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text">
                    توضیحات: {{ information.description }}
                </v-expansion-panel-text>
            </v-expansion-panel>
            <v-expansion-panel elevation="0" v-if="type === 'questionnaire'">
                <v-expansion-panel-title class="expansion-panel__title">{{ title }}</v-expansion-panel-title>
                <v-expansion-panel-text class="expansion-panel__text" v-if="information?.title">
                    عنوان کامل پرسشنامه: {{ information.title }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text" v-if="information?.deadline">
                    مهلت تکمیل پرسشنامه: {{ information.deadline }}
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text" v-if="information?.required_time">
                    زمان لازم برای تکمیل پرسشنامه: {{ information.required_time }} دقیقه
                </v-expansion-panel-text>
                <v-expansion-panel-text class="expansion-panel__text"  v-if="information?.other">
                    سایر: {{ information.other }}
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
    box-shadow: var(--box-shadow-secondary);

    &-text__wrapper {
        padding-bottom: 10px;

    }
    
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
