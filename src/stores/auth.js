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
		forgetPasswordData: null,
		forgetPasswordError: null,
		versionData: null,
		financialData: null,
		completionFinancialData: null,
		inviteCodeData: null,
		inviteCodeError: null,
	}),

	actions: {
		async login(username, password) {
			this.loginData = null;
			this.loginError = null;
			try {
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
			this.otpCodeData = null;
			this.otpCodeError = null;
			try {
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
			this.otpCodeData = null;
			this.otpCodeError = null;
			try {
				const response = await axios.post('/accounts/otp/', {
					receiver: this.phoneNumber,
				})
				this.otpCodeData = response;
			} catch (error) {
				this.otpCodeError = this.error.response;
			}
		},
		async createUser(otpCode) {
			this.creationUserData = null;
			this.creationUserError = null;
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
			this.completionProfileData = null;
			this.completionProfileError = null;
			try {
				const response = await axios.post('/accounts/register/', {
					username: information.username,
					password: information.password,
					first_name: information.firstName,
					last_name: information.lastName,
					reeferral_code: information.inviteCode,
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
			this.changePasswordData = null;
			this.changePasswordError = null;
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
			this.uploadProfilePictureData = null;
			this.uploadProfilePictureError = null;
			try {
				const response = await axios.post('/accounts/register/', picture, {
					headers: {
					  'Content-Type': 'multipart/form-data'
					}
				})
				this.uploadProfilePictureData = response;
			} catch (error) {
				this.uploadProfilePictureError = error.response;
			}
		},
		async editProfile(information) {
			this.completionProfileData = null;
			this.completionProfileError = null;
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
		async recoveryPassword(phoneNumber) {
			this.forgetPasswordData = null;
			this.forgetPasswordError = null;
			try {
				const response = await axios.post('/accounts/forget-password/', {
					receiver: phoneNumber
				})
				this.forgetPasswordData = response;
			} catch (error) {
				this.forgetPasswordError = error.response;
			}
		},
		async getVersion() {
			try {
				const response = await axios.get('/accounts/front-version/')
				this.versionData = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getFinancialInfo() {
			try {
				const response = await axios.get('/accounts/user-bank-info/')
				this.financialData = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async editFinancialInfo(information) {
			try {
				const response = await axios.post('/accounts/user-bank-info/', {
					card_number: information.cardNumber,
					shaba_number:information.shebaNumber
				})
				this.completionFinancialData = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async setInviteCode(inviteCode) {
			try {
				this.inviteCodeData = null;
				this.inviteCodeError = null;
				const response = await axios.post('/accounts/registration-referral-code/', {
					code: inviteCode
				})
				this.inviteCodeData = response;
			} catch (error) {
				this.inviteCodeError = error;
			}
		},
	}
})
