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
		universityList: null,
		facultyList: null,
		phoneNumber: null,
		changePasswordData: null,
		changePasswordError: null,
		uploadProfilePictureData: null,
		uploadProfilePictureError: null,
		userProfileData: null,
		userProfileError: null,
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
				this.loginError = error.response;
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
				this.otpCodeError = error.response;
			}
		},
		async getVerifyCode() {
			try {
				this.otpCodeData = null;
				this.otpCodeError = null;
				const response = await axios.post('/accounts/otp/', {
					receiver: this.phoneNumber,
				})
				this.otpCodeData = response;
			} catch (error) {
				this.otpCodeError = this.error.response;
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
				this.creationUserError = error.response;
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
					collage: information.faculty,
				})
				this.completionProfileData = response;
			} catch (error) {
				this.completionProfileError = error.response;
			}
		},
		async getUniversityList() {
			try {
				const response = await axios.post('/accounts/universities-list/')
				this.universityList = response;
			} catch (error) {
				console.log(error?.response);
			}
		},
		async getFacultyList(pk) {
			try {
				const response = await axios.post('/accounts/detail-universities/', {
					pk
				})
				this.facultyList = response;
			} catch (error) {
				console.log(error?.response);
			}
		},
		async changePassword(password) {
			try {
				const response = await axios.post('/accounts/register/', {
					password,
				})
				this.changePasswordData = response;
			} catch (error) {
				this.changePasswordError = error.response;
			}
		},
		async uploadProfilePicture(picture) {
			try {
				const response = await axios.post('/accounts/register/', {
					picture
				}) 
				this.uploadProfilePictureData = response;
			} catch (error) {
				this.uploadProfilePictureError = error.response;
			}
		},
		async editProfile(information) {
			try {
				const response = await axios.post('/accounts/register/', {
					first_name: information.firstName,
					last_name: information.lastName,
					gender: information.gender,
					birthday: information.birthdate,
					university: information.university,
					collage: information.faculty,
				})
				this.completionProfileData = response;
			} catch (error) {
				this.completionProfileError = error.response;
			}
		},
		async getUserProfile() {
			try {
				const response = await axios.post('/accounts/user-profile/')
				this.userProfileData = response;
			} catch (error) {
				this.userProfileError = error.response;
			}
		},
	}
})
