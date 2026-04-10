import {
	login,
	getUserInfo,
	logout
} from '@/api/user'
import {
	mobileVerificationCodeLogin,
	accountPasswordLogin,
	thirdBind,
	thirdLogin
} from '@/api/login/login.js'

const state = {
	hasLogin: false,
	nickName: "",
	"accountId": "",
	"headPortrait": "",
	"idNumber": "",
	"idType": 0,
	"isSetPassowrd": 0,
	"mobileNumber": "",
	"realName": "",
	"userType": 0,
	"authType": 0,
	"auditStatus": 0,
	"auditStatusName": ""
}

const mutations = {
	SET_HAS_LOGIN: (state, hasLogin) => {
		state.hasLogin = hasLogin
	},
	SET_accountId: (state, accountId) => {
		state.accountId = accountId
	},
	SET_nickName: (state, nickName) => {
		state.nickName = nickName
	},
	SET_headPortrait: (state, headPortrait) => {
		state.headPortrait = headPortrait
	},
	SET_userType: (state, userType) => {
		state.userType = userType
	},
	SET_authType: (state, authType) => {
		state.authType = authType
	},
	SET_auditStatus: (state, auditStatus) => {
		state.auditStatus = auditStatus
	},
	SET_auditStatusName: (state, auditStatusName) => {
		state.auditStatusName = auditStatusName
	},
	SET_isSetPassowrd: (state, isSetPassowrd) => {
		state.isSetPassowrd = isSetPassowrd
	},
	SET_mobileNumber: (state, mobileNumber) => {
		state.mobileNumber = mobileNumber
	}

}

const actions = {
	login({
		commit
	}, data) {
		console.log(data)
		const {
			mobile,
			code
		} = data
		console.log(mobile)
		console.log(code)

		return new Promise((resolve, reject) => {
			mobileVerificationCodeLogin(mobile, code).then(response => {
				console.log(response)
				if (response.code == 1) {
					const {
						data
					} = response
					const token = data
					uni.setStorageSync('token', token)
					commit('SET_HAS_LOGIN', true)
					resolve(response)
				} else {
					resolve(response)
				}

			}).catch(error => {
				reject(error)
			})
		})
	},
	passwordLogin({
		commit
	}, data) {
		console.log(data)
		const {
			mobile,
			code
		} = data
		console.log(mobile)
		console.log(code)

		return new Promise((resolve, reject) => {
			accountPasswordLogin(mobile, code).then(response => {
				console.log(response)
				if (response.code == 1) {
					const {
						data
					} = response
					const token = data
					uni.setStorageSync('token', token)
					commit('SET_HAS_LOGIN', true)
					resolve(response)
				} else {
					resolve(response)
				}
			}).catch(error => {
				console.log(error)
				reject(error)
			})
		})
	},
	bindlogin({
		commit
	}, data) {
		console.log(data)
		return new Promise((resolve, reject) => {
			thirdBind(data).then(response => {
				console.log(response)
				if (response.code == 1) {
					const {
						data
					} = response
					const token = data
					uni.setStorageSync('token', token)
					commit('SET_HAS_LOGIN', true)
					resolve(response)
				} else {
					resolve(response)
				}

			}).catch(error => {
				reject(error)
			})
		})
	},
	thirdlogin({
		commit
	}, data) {
		console.log(data)
		return new Promise((resolve, reject) => {
			thirdLogin(data).then(response => {
				console.log(response)
				if (response.code == 1) {
					if (response.code == 1) {
						if (response.data.isBind == 1) {
							const token = response.data.token
							uni.setStorageSync('token', token)
							commit('SET_HAS_LOGIN', true)
						}
					}
				} 
				resolve(response)
			}).catch(error => {
				reject(error)
			})
		})
	},
	// get user info
	getUserInfo({
		commit,
		state
	}) {
		return new Promise((resolve, reject) => {
			getUserInfo().then(response => {
				const {
					data
				} = response
				if (!data) {
					reject('Verification failed, please Login again.')
				}
				uni.setStorageSync('userInfo', data)

				commit('SET_accountId', data.accountId)
				commit('SET_nickName', data.nickName)
				commit('SET_headPortrait', data.headPortrait)
				commit('SET_userType', data.userType)
				commit('SET_authType', data.authType)
				commit('SET_auditStatus', data.auditStatus)
				commit('SET_auditStatusName', data.auditStatusName)
				commit('SET_isSetPassowrd', data.isSetPassowrd)
				commit('SET_mobileNumber', data.mobileNumber)

				resolve(data)
			}).catch(error => {
				reject(error)
			})
		})
	},
	// 同步登录信息
	tongbuLoginInfo({
		commit,
		state,
	}) {
		const token = uni.getStorageSync('token')
		if (token) {
			commit('SET_HAS_LOGIN', true)
			var data = uni.getStorageSync('userInfo')
			console.log('--tongbuLoginInfo--data--', data)
			commit('SET_accountId', data.accountId)
			commit('SET_nickName', data.nickName)
			commit('SET_headPortrait', data.headPortrait)
			commit('SET_userType', data.userType)
			commit('SET_authType', data.authType)
			commit('SET_auditStatus', data.auditStatus)
			commit('SET_auditStatusName', data.auditStatusName)
			commit('SET_isSetPassowrd', data.isSetPassowrd)
			commit('SET_mobileNumber', data.mobileNumber)
		}
	},
	// 设置审核信息
	SETAuditStatusName({
		commit
	}, auditStatus) {

		console.log('set 认证状态 data：', auditStatus)
		commit('SET_auditStatus', auditStatus)
		var data = uni.getStorageSync('userInfo')
		console.log('userInfo：', data)
		data.auditStatus = auditStatus;
		console.log('userInfo1：', data)
		uni.setStorageSync('userInfo', data)
	},
	// user logout
	logout({
		commit,
		state,
	}) {
		console.log('logout')
		uni.removeStorage({
			key: 'userInfo'
		})
		uni.removeStorage({
			key: 'token'
		})
		uni.removeStorage({
			key: 'userType'
		})
		uni.removeStorage({
			key: 'openId'
		})
		commit('SET_HAS_LOGIN', false)
		commit('SET_nickName', '')
		commit('SET_headPortrait', '')
		commit('SET_userType', 0)
		commit('SET_authType', 0)
		commit('SET_accountId', '')
		commit('SET_auditStatus', 0)
		commit('SET_isSetPassowrd', 0)
		commit('SET_mobileNumber', '')

	}
}

export default {
	namespaced: true,
	state,
	mutations,
	actions
}
