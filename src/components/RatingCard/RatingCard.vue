<script setup>
import { ref, toRefs } from 'vue';

const { currentRates } = toRefs(props)
const criterion = ['قدرت علمی', 'تعامل با دانشجویان', 'نمره‌دهی', 'کلاس داری مناسب', 'سختی تکالیف']
</script>

<template>
    <v-card loading text="...">
        {{
            currentRates.map((rate, indexe))
        }}
    </v-card>
</template>

<style lang="scss" scoped></style>