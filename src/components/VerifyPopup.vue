<script setup>
import BaseButton from "@/components/Base/BaseButton.vue";
import { ref, toRefs } from "vue";

const props = defineProps({
	popupText: {
		type: String,
	},
});

const emits = defineEmits({
	cancelAction: String,
	verifyAction: String,
});

const loading = ref(false);

const cancelAction = () => {
	emits("cancelAction", "cancel");
};

const verifyAction = () => {
	loading.value = true;
	emits("verifyAction", "verify");
};

const { popupText } = toRefs(props);
</script>

<template>
	<div class="verify-popup">
		<div class="verify-popup--text">
			{{ popupText }}
		</div>
		<div class="verify-popup__actions">
			<div class="verify-popup__actions--cancel" @click="cancelAction">
				لغو
			</div>
			<BaseButton
				class="verify-popup__actions--verify"
				title="تایید"
				height="29px"
				background-color="var(--color-background-yellow)"
				:isLoading="loading"
				@click="verifyAction"
			/>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.verify-popup {
	position: fixed;
	left: 0;
	right: 0;
	top: 16rem;
	margin: auto;
	background-color: var(--color-background-primary);
	border-radius: var(--border-radius-primary);
	padding: 24px 12px;
	box-shadow: var(--box-shadow-primary);
	display: flex;
	flex-direction: column;
	justify-content: center;
	gap: 36px;
	z-index: 100;
	max-width: 340px;

	&--text {
		text-align: center;
		font-size: 0.9rem;
		font-weight: 600;
	}

	&__actions {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 24px;

		&--cancel {
			font-size: 0.9rem;
			padding: 3px 16px;
			background-color: var(--color-background-red);
			border-radius: var(--border-radius-secondary);
			color: var(--color-text-white);
			width: fit-content;
			text-align: center;
			cursor: pointer;
		}

		&--verify {
			font-size: 0.9rem;
			padding: 2px 16px;
			max-height: 29px;
			min-width: 60px;
			max-width: 60px;
			background-color: var(--color-background-green);
			border-radius: var(--border-radius-secondary);
			color: var(--color-text-white);
			width: fit-content;
			text-align: center;
			cursor: pointer;
		}
	}
}
</style>
