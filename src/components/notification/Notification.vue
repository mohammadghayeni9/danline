<script setup>
import { toRefs, ref, onMounted, computed } from "vue";
import computeRelativeDate from "@/utils/dateUtils";

const props = defineProps({
	notificationCardData: {
		type: Object,
		default: {},
	},
});

const { notificationCardData } = toRefs(props);

const relativeDateRef = ref("");

const isNew = computed(() => {
	let timeSpent =
		new Date().getTime() - notificationCardData.value?.date_create * 1000;
	if (timeSpent <= 86400000) {
		return true;
	} else {
		return false;
	}
});

onMounted(() => {
	relativeDateRef.value = computeRelativeDate(
		notificationCardData.value?.date_create
	);
});
</script>

<template>
	<router-link
		:to="`notifications/${notificationCardData.id}`"
		class="notification"
	>
		<div class="notification__title">
			{{ notificationCardData.title }}
			<span v-if="isNew" class="notification__title--alert">*</span>
		</div>
		<div class="notification__date">{{ relativeDateRef }}</div>
	</router-link>
</template>

<style lang="scss" scoped>
.notification {
	display: flex;
	flex-direction: column;
	padding: 10px;
	border-radius: var(--border-radius-secondary);
	background-color: var(--color-background-lighter);
	color: var(--color-text-primary);
	width: 100%;
	box-shadow: var(--box-shadow-secondary);

	&__title {
		padding: 5px;
		font-size: 0.8rem;

		&--alert {
			color: var(--color-background-red);
			display: inline-block;
			transform: scale(1.5);
		}
	}

	&__date {
		display: flex;
		justify-content: end;
		font-size: 0.75rem;
	}
}
</style>
