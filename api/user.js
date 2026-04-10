/**
 * 用户相关api
 */
import request from '@/utils/request'

// 小程序授权登录
// #ifdef MP
export function login(code, encryptedData, iv) {
	return request({
		url: '/youlai-auth/oauth/token',
		method: 'post',
		params: {
			code: code,
			encryptedData: encryptedData,
			iv: iv,
			grant_type: 'wechat'
		},
		headers: {
			'Authorization': 'Basic bWFsbC13ZWFwcDoxMjM0NTY=' // 客户端信息Base64加密，明文：mall-weapp:123456
		}
	})
}
// #endif

// H5/Android/IOS 手机短信验证码登录
// #ifndef MP
export function login(mobile, code) {
	return request({
		url: '/youlai-auth/oauth/token',
		method: 'post',
		params: {
			mobile: mobile,
			code: code,
			grant_type: 'sms_code'
		},
		headers: {
			'Authorization': 'Basic bWFsbC1hcHA6MTIzNDU2' // 客户端信息Base64加密，明文：mall-app:123456
		}
	})
}
// #endif



export function logout() {
	return request({
		url: '/youlai-auth/oauth/logout',
		method: 'delete',
		headers: {
			'auth': true // 需要认证，通过
		}
	})
}

export function sendSmsCode(phoneNumber) {
	return request({
		url: '/youlai-auth/sms-code',
		method: 'post',
		params: {
			phoneNumber: phoneNumber
		}
	})
}

export function uploadImage(filePath) {
	return new Promise((resolve, reject) => {
		const token = uni.getStorageSync('token')
		uni.uploadFile({
			url: 'https://codesuccess.online/household/upload/uploadImage',
			filePath: filePath,
			header: {
				'Authorization': 'Authorization' + token,
				"Content-Type": "multipart/form-data",
			},
			formData: {
				moduleName: 1 // 后端接收的其他参数
			},
			name: 'file', // 后端接收的文件名
			complete: (res) => {
				console.log('res', res.data)
				resolve(JSON.parse(res.data))
			}
		})
	});
}
/* 提交认证技师信息 */
export function renZhengShiFuDuan(info) {
	return request({
		url: '/household/workerAccount/authSave',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 修改认证技师信息 */
export function authUpdate(info) {
	return request({
		url: '/household/workerAccount/authUpdate',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
export function xiuGaiRenZhengShiFuDuanInfo(info) {
	return request({
		url: '/household/workerAccount/authUpdate',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}

/**
 * 获取用户信息
 */
export function getUserInfo() {
	return request({
		url: '/household/userAccount/getUserInfo',
		method: 'post',
		headers: {
			'auth': true
		}
	})
}

/**
 * 更新用户信息
 */
export function updateUserInfo(info) {
	return request({
		url: '/household/userAccount/updateUserInfo',
		method: 'post',
		data: info,
		headers: {
			'auth': true
		}
	})
}
/**
 * 更新技师位置
 */
export function submitPlace(info) {
	return request({
		url: '/household/workerAccount/submitPlace',
		method: 'post',
		data: info,
		headers: {
			'auth': true
		}
	})
}
/**
 * 切换为技师端
 */
export function changingOverWorker() {
	return request({
		url: '/household/userAccount/changingOverWorker',
		method: 'post',
		headers: {
			'auth': true
		}
	})
}
/**
 * 切换为用户端
 */
export function changingOverUser() {
	return request({
		url: '/household/workerAccount/changingOverUser',
		method: 'post',
		headers: {
			'auth': true
		}
	})
}
/**
 * 技师详细认证信息
 */
export function retrieve() {
	return request({
		url: '/household/workerAccount/retrieve',
		method: 'post',
		headers: {
			'auth': true
		}
	})
}
/**
 * 公司个人提交认证信息
 */
export function authCreate(info) {
	return request({
		url: '/household/companyAccount/authCreate',
		method: 'post',
		data: info,
		headers: {
			'auth': true
		}
	})
}
/* 公司个人修改认证信息 */
export function gsAuthUpdate(info) {
	return request({
		url: '/household/companyAccount/authUpdate',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 公司详细认证信息 */
export function gsRetrieve() {
	return request({
		url: '/household/companyAccount/retrieve',
		method: 'post',
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 根据登录token获取技师信息 */
export function workerInfo() {
	return request({
		url: '/household/workerAccount/workerInfo',
		method: 'post',
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 技师提交健康证明接口 */
export function saveWorkerHealth(info) {
	return request({
		url: '/household/workerHealth/save',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 技师健康证明查询接口 */
export function healthInfo(info) {
	return request({
		url: '/household/workerHealth/healthInfo',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 获取技师提现列表 */
export function withdrawalList(info) {
	return request({
		url: '/household/workerWithdrawal/withdrawalList',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 获取技师提现短信验证码 */
export function getVerificationCode(info) {
	return request({
		url: '/household/workerWithdrawal/getVerificationCode',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* /household/workerWithdrawal/withdrawal */
export function withdrawal(info) {
	return request({
		url: '/household/workerWithdrawal/withdrawal',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}

/* 用户需求提交接口 */
export function userAddTask(info) {
	return request({
		url: '/household/userDemand/create',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 获取支付宝用户id */
export function aliGetUserid(userCode) {
	return request({
		url: '/household/alipay/getUserid',
		method: 'post',
		data: {
			'userCode': userCode
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 绑定，data为要拨打的电话号码 */
export function getEncryptionPhone(bindType,objectId) {
	return request({
		url: '/household/bindModel/bind',
		method: 'post',
		data: {
			"bindType": bindType,
			"objectId": objectId
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
