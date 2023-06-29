import { defineStore } from 'pinia'
import axios from 'axios'
import { useRouter } from 'vue-router'

export const useAuthStore = defineStore({
	id: 'auth',
	state: () => ({
		data: null,
		error: null,
		router: useRouter(),
		baseURL: 'http://backend.danline.ir',
	}),

	actions: {
		async login(username, password) {
			try {
				const response = await axios.post(this.baseURL + '/accounts/login/', {
					username,
					password
				})
				this.data = response;
			} catch (error) {
				console.error(error.response);
			}
		}
	}
})
