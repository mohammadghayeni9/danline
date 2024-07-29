<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import { useQuestionnaireStore } from "@/stores/questionnaire";
import { ref, computed, onMounted, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useGlobalStore } from "@/stores/global";
import apiConstants from "@/constants/api";
import { useToast } from "vue-toastification";

const questionnaireStore = useQuestionnaireStore();
const route = useRoute();
const router = useRouter();
const globalStore = useGlobalStore();
const toast = useToast();

const questionnaireDetail = computed(
	() => questionnaireStore.questionnaireDetail?.data?.data?.questionnaire
);
const questionnaireQuestions = computed(
	() => questionnaireStore.questionnaireDetail?.data?.data?.questions
);

const activeQuestionId = ref(null);
const activeQuestionNumber = ref(1);

const selectedOption = ref(null);

const prevAction = () => {
	activeQuestionNumber.value--;
	activeQuestionId.value =
		questionnaireQuestions.value?.[activeQuestionNumber.value - 1]?.id;
};

const nextAction = () => {
	activeQuestionNumber.value++;
	activeQuestionId.value =
		questionnaireQuestions.value?.[activeQuestionNumber.value - 1]?.id;
	selectedOption.value = null;
};

const finishAction = async () => {
	globalStore.visibleLoading();
	questionnaireStore.answerQuestionnaire(questionnaireDetail.value.id, user_answers.value)
	.then(() => {
		if (questionnaireStore?.questionnaireAnswer?.status == 200) {
			toast.success("پاسخ‌های شما با موفقیت ثبت شد");
			router.push("/questionnaires");
		} else {
			const errorMessage = questionnaireStore?.questionnaireAnswerError?.data?.error?.message || questionnaireStore?.questionnaireAnswerError?.data?.error?.msg;
			toast.error(errorMessage);
		}
	});
	globalStore.inVisibleLoading();
};

const activeQuestionComputed = computed(
	() =>
		questionnaireQuestions.value?.filter(
			(question) => question.id == activeQuestionId.value
		)?.[0]
);

const user_answers = ref([]);

const changeValue = () => {
	const answer = {
		question_id: activeQuestionId.value,
		option_id: selectedOption.value,
	};
	user_answers.value[activeQuestionNumber.value - 1] = answer;
};

onMounted(async () => {
	globalStore.visibleLoading();
	await questionnaireStore.getQuestionnaireDetail(route.params.id);
	activeQuestionId.value = questionnaireQuestions.value?.[0]?.id;
	globalStore.inVisibleLoading();
});
// const dialog = ref(false);
// const closeDialog = () => (dialog.value = false);
// const openDialog = () => (dialog.value = true);
</script>

<template>
	<div class="questionnaire-questions">
		<Background />
		<HeaderPage />
		<div class="questionnaire-questions__wrapper">
			<v-radio-group
				v-model="selectedOption"
				@update:modelValue="changeValue"
			>
				<template v-slot:label>
					<div>
						{{ activeQuestionNumber }}.
						{{ activeQuestionComputed?.description }}
					</div>
				</template>
				<v-radio
					v-for="option in activeQuestionComputed?.options"
					:value="option?.id"
				>
					<template v-slot:label>
						<div>
							{{ option?.option }}
						</div>
					</template>
				</v-radio>
			</v-radio-group>
		</div>
		<div class="questionnaire-questions__actions">
			<button
				class="questionnaire-questions__actions--prev"
				v-show="activeQuestionNumber != 1"
				@click="prevAction"
			>
				قبلی
			</button>
			<button
				class="questionnaire-questions__actions--next"
				v-if="activeQuestionNumber != questionnaireQuestions?.length"
				@click="nextAction"
			>
				بعدی
			</button>
			<button
				class="questionnaire-questions__actions--finish"
				v-else
				@click="finishAction"
			>
				پایان
			</button>
		</div>
	</div>
</template>

<style lang="scss">
.questionnaire-questions {
	.v-input__control {
		label {
			font-size: 1rem;
			opacity: 1;
			color: var(--color-text-primary);
			white-space: normal;
		}
	}	
}
</style>

<style lang="scss" scoped>
.questionnaire-questions {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	display: flex;
	flex-direction: column;

	&__wrapper {
		margin-top: 8.5rem;
	}

	&__actions {
		display: flex;
		position: absolute;
		bottom: 8rem;
		justify-content: space-between;
		width: 100%;

		&--prev,
		&--next,
		&--finish {
			background-color: var(--color-background-main);
			color: var(--color-text-white);
			border-radius: 10px;
			padding: 0.35rem 1.05rem;
		}

		&--finish,
		&--next {
			left: 2rem;
			margin-right: auto;
		}

		&--prev {
		}
	}
}
</style>
