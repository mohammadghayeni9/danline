<script setup>
import { toRefs, onMounted, ref } from "vue";
import computeRelativeDate from "@/utils/dateUtils";

const props = defineProps({
	oredrCardData: {
		type: Object,
		default: {},
	},
});

const { oredrCardData } = toRefs(props);

const relativeDateRef = ref("");

onMounted(() => {
	relativeDateRef.value = computeRelativeDate(
		oredrCardData.value?.date_time
	);
});
</script>

<template>
	<div class="order-card">
		<div class="order-card__header">
			<div class="order-card__header--title">{{ oredrCardData?.name }}</div>
			<div class="order-card__header--date">{{ relativeDateRef }}</div>
		</div>
		<div class="order-card__actions">
			<div class="order-card__actions--status">
				{{ oredrCardData?.status }}
			</div>
			<router-link
				:to="`/order-detail/${oredrCardData?.id}`"
				class="order-card__actions--detail-link"
				>جزئیات</router-link
			>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.order-card {
	padding: 12px;
	border-radius: var(--border-radius-primary);
	box-shadow: var(--box-shadow-secondary);
	display: flex;
	flex-direction: column;
	gap: 12px;
	font-weight: 500;
	background-color: var(--color-background-lighter);

	&__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
		&--title {
			font-size: 0.9rem;
            font-weight: 500;
		}
		&--date {
			font-size: 0.8rem;
            font-weight: 300;
		}
	}

	&__actions {
		display: flex;
		align-items: center;
		justify-content: space-between;

		&--status {
			font-size: 0.8rem;
			padding: 4px 8px;
			border: 1px solid var(--color-background-yellow);
			border-radius: var(--border-radius-secondary);
			color: var(--color-primary-main);
		}

		&--detail-link {
			font-size: 0.9rem;
			padding: 4px 12px;
			background-color: var(--color-background-yellow);
			border-radius: var(--border-radius-secondary);
			color: var(--color-primary-main);
		}
	}
}
</style>
