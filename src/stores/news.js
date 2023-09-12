import { defineStore } from 'pinia'
import axios from '../axios'

export const useNewsStore = defineStore({
	id: 'news',
	state: () => ({
		news: null,
        newsDetail: null,
		newsFeedback: null
	}),

	actions: {
		async getNews() {
			try {
				const response = await axios.post('/connection/notif-view/')
				this.news = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getNewsDetail(pk) {
			try {
				const response = await axios.post('/connection/notif-detail-view/', {
                    pk
                })
				this.newsDetail = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async feedbackNews(newsId, feedbackType) {
			try {
				const response = await axios.post('/connection/like-dislike/', {
					notifications: newsId,
					feedback: feedbackType
				})
				this.newsFeedback = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async removeFeedbackNews(newsId) {
			try {
				const response = await axios.post('/connection/like-dislike/', {
					notifications: newsId
				})
				this.newsFeedback = response;
			} catch (error) {
				console.log(error.response);
			}
		},
	}
})
