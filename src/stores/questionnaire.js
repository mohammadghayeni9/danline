import { defineStore } from 'pinia'
import axios from '../axios'

export const useQuestionnaireStore = defineStore({
	id: 'questionnaire',
	state: () => ({
        questionnaires: null,
        questionnaireDetail: null
	}),

	actions: {
		async getQuestionnaires() {
			try {
				const response = await axios.post('/questionnaire/list-questionnaire')
				this.questionnaires = response;
			} catch (error) {
				console.log(error.response);
			}
		},
        async getQuestionnaireDetail(pk) {
			try {
				const response = await axios.post('/questionnaire/detail-questionnaire-questions', {
                    pk
                })
				this.questionnaireDetail = response;
			} catch (error) {
				console.log(error.response);
			}
		},
        // async answerQuestionnaire() {
		// 	try {
		// 		await axios.post('/questionnaire/answer-to-form/', {

        //         })
		// 	} catch (error) {
		// 		console.log(error.response);
		// 	}
		// },
	}
})
