<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import QuestionnaireInfoBox from "@/components/questionnaire/QuestionnairesInfoBox.vue";
import QuestionnaireCard from "@/components/questionnaire/QuestionnaireCard.vue";
import questionnaireImage from "@/assets/images/questionnaire.png";
import { useQuestionnaireStore } from "@/stores/questionnaire";
import { onMounted, computed, ref } from "vue";
import { useGlobalStore } from "@/stores/global";

const globalStore = useGlobalStore();
const questionnaireStore = useQuestionnaireStore();

const questionnairesComputed = computed(
	() => questionnaireStore.questionnaires?.data?.data?.questionnaires
);
const activeQuestionnairesComputed = computed(
	() => questionnaireStore.questionnaires?.data?.data?.number_of_active
);
const answeredQuestionnairesComputed = computed(
	() => questionnaireStore.questionnaires?.data?.data?.number_of_answered
);
const loading = ref(false);

onMounted(async () => {
	globalStore.visibleLoading();
	await questionnaireStore.getQuestionnaires();
	globalStore.inVisibleLoading();
});
</script>

<template>
	<div class="questionnaires">
		<Background />
		<!-- :image="questionnaireImage" text="پرسشنامه‌یار" -->
		<HeaderPage />
		<QuestionnaireInfoBox
			:completedQuestionnaireCount="answeredQuestionnairesComputed"
			:activeQuestionnaireCount="activeQuestionnairesComputed"
			class="questionnaires__info-box"
		/>
		<div class="questionnaires__title">پرسشنامه‌ها</div>
		<div class="questionnaires__wrapper">
			<QuestionnaireCard
				v-if="questionnairesComputed?.length"
				v-for="questionnaire in questionnairesComputed"
				:title="questionnaire.title"
				date="۲ روز پیش"
				:link="'questionnaires/' + questionnaire.id"
				:is-complete="questionnaire.answered"
			/>
			<div class="text-center" v-else>
				پرسشنامه‌ای برای نمایش وجود ندارد
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.questionnaires {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;

	&__info-box {
		margin: 2.5rem auto;
	}

	&__title {
		margin-bottom: 12px;
	}

	&__wrapper {
		display: flex;
		flex-direction: column;
		row-gap: 10px;

		&-loading {
			margin: auto;
		}
	}
}
</style>
