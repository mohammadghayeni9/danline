import { useRouter } from 'vue-router'
import { defineStore } from 'pinia'
import axios from '../axios'

export const useAuthStore = defineStore({
	id: 'auth',
	state: () => ({
		loginData: null,
		loginError: null,
		otpCodeData: null,
		otpCodeError: null,
		creationUserData: null,
		creationUserError: null,
		completionProfileData: null,
		completionProfileError: null,
		phoneNumber: null,
		router: useRouter(),
	}),

	actions: {
		async login(username, password) {
			try {
				this.loginData = null;
				this.loginError = null;
				const response = await axios.post('/accounts/login/', {
					username,
					password
				})
				this.loginData = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getVerifyCodeWitPhonehNumber(phoneNumber) {
			try {
				this.otpCodeData = null;
				this.otpCodeError = null;
				this.phoneNumber = phoneNumber;
				const response = await axios.post('/accounts/otp/', {
					receiver: phoneNumber,
				})
				this.otpCodeData = response;
			} catch (error) {
				console.log(error.response)
			}
		},
		async getVerifyCode() {
			console.log(this.phoneNumber);
			try {
				this.otpCodeData = null;
				this.otpCodeError = null;
				const response = await axios.post('/accounts/otp/', {
					receiver: this.phoneNumber,
				})
				this.otpCodeData = response;
			} catch (error) {
				console.log(error.response)
			}
		},
		async createUser(otpCode) {
			try {
				const response = await axios.post('/accounts/otp-create/', {
					request_id: this.otpCodeData.data.data.request_id,
					password: otpCode
				})
				this.creationUserData = response;
			} catch (error) {
				console.log(error);
			}
		},
		async completeProfile(information) {
			try {
				const response = await axios.post('/accounts/register/', {
					username: information.username,
					password: information.password,
					first_name: information.firstName,
					last_name: information.lastName,
					university: information.university,
					collage: information.collage,
				})
				this.completionProfileData = response;
			} catch (error) {
				console.log(error);
			}
		}
	}
})
