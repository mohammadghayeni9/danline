<script setup>
import { toRefs, computed } from "vue";
import apiConstants from "@/constants/api";

const props = defineProps({
	categoryData: {
		type: Object,
		default: {}
	},
});

const { categoryData } = toRefs(props);
const categoryNameComputed = computed(() => categoryData.value?.name)
const categoryImageComputed = computed(() => apiConstants.baseURL + categoryData.value?.picture)
</script>

<template>
	<div class="category-card" :style="{ 'background-image': 'url(' + categoryImageComputed + ')' }">
		<span class="category-card--title">{{ categoryNameComputed }}</span>
	</div>
</template>

<style lang="scss" scoped>
.category-card {
	cursor: pointer;
	font-size: 1rem;
	text-align: center;
	padding: 20px 5px;
    border-radius: var(--border-radius-primary);
    background-color: var(--color-background-lighter);
    box-shadow: var(--box-shadow-primary);
	min-width: 120px;
	white-space: nowrap;
	background-repeat: no-repeat;
	background-size: cover;
	text-shadow: 0px 2px 6px var(--color-primary-main);
	color:  var(--color-text-primary);
	position: relative;
	overflow: hidden;

	&--title {
		position: relative;
		z-index: 10;
	}

	&::after {
		content: '';
		position: absolute;
		width: 100%;
		height: 100%;
		background-color: var(--color-background-lighter-50);
		top: 0;
		right: 0;
	}
}
</style>
