import { defineStore } from 'pinia'
import axios from '../axios'

export const useTeacherStore = defineStore({
	id: 'teacher',
	state: () => ({
		searchTeachersResult: null,
		teacherDetail: null,
		teacherComments: null,
		teacherComment: null,
		evalItems: [],
		teacherEval: null,
		commentFeedback: null,
		searchInputValue: null,
		bestTeachers: null
	}),

	actions: {
		async searchTeachers(searchText) {
			try {
				const response = await axios.get(`/master/master-search-view/?search=${searchText}`)
				this.searchTeachersResult = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getTeacherDetail(pk) {
			try {
				const response = await axios.post('/master/master-detail-view/', {
					pk
				})
				this.teacherDetail = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getTeacherComments(pk) {
			try {
				const response = await axios.post('/master/show-comments/', {
					pk
				})
				this.teacherComments = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async sendComment(pk, commentText) {
			try {
				const response = await axios.post('/master/create-comments/', {
					master: Number(pk),
					body: commentText
				})
				this.teacherComment = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getEvalItems() {
			try {
				const response = await axios.post('/master/eval/list-item/')
				this.evalItems = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async evalTeacher(teacherId, scores) {
			try {
				const response = await axios.post('/master/eval/eval-master', {
					master: teacherId,
					eval: scores
				})
				this.teacherEval = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async feedbackComment(commentId, feedbackType) {
			try {
				const response = await axios.post('/master/like-dislike/', {
					comment: commentId,
					feedback: feedbackType
				})
				this.commentFeedback = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async removeFeedbackComment(commentId) {
			try {
				const response = await axios.post('/master/like-dislike/', {
					comment: commentId
				})
				this.commentFeedback = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getBestTeachers() {
			try {
				const response = await axios.post('/master/best-master-list-view/')
				this.bestTeachers = response;
			} catch (error) {
				console.log(error.response);
			}
		},
	}
})
