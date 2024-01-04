<script setup>
import { toRefs } from "vue";
const props = defineProps({
	title: {
		type: String,
	},
});

const { title } = toRefs(props);
</script>

<template>
	<div class="category-card">
		{{ title }}
	</div>
</template>

<style lang="scss" scoped>
.category-card {
	font-size: 1rem;
	text-align: center;
	padding: 20px 5px;
    border-radius: var(--border-radius-primary);
    background-color: var(--color-background-lighter);
    box-shadow: var(--box-shadow-primary);
	min-width: 120px;
	white-space: nowrap;
}
</style>
