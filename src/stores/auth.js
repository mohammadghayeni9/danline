import { defineStore } from 'pinia'
import axios from 'axios'
import { useRouter } from 'vue-router'

export const useAuthStore = defineStore('auth', () => {
	const router = useRouter();
	const baseURL = 'http://backend.danline.ir';

	async function login(username, password) {
		try {
			axios.post(baseURL + '/accounts/login/', {
				username,
				password
			}).then((response) => {		
				const token = response.data.access;
				localStorage.setItem('token', token);
				router.push('/');
			}).catch((error) => {
				console.error(error.response)
			})
		} catch (error) {
			console.error(error.response);
		}
	}

	return { login }
})
