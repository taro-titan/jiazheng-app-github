import request from '@/utils/request'
/**
 * 发送手机短信验证码
 */
export function getVerificationCode(data) {
	return request({
		url: '/household/userAccount/getVerificationCode',
		method: 'post',
		data: data
	})
}
/**
 * 手机验证码登录
 */
export function mobileVerificationCodeLogin(mobile, code) {
	return request({
		url: '/household/userAccount/mobileVerificationCodeLogin',
		method: 'post',
		data: {
			"mobileNumber": mobile,
			"verificationCode": code,
		}
	})
}
/**
 * 密码登录
 */
export function accountPasswordLogin(mobileNumber, password) {
	return request({
		url: '/household/userAccount/passwordLogin',
		method: 'post',
		data: {
			"mobileNumber": mobileNumber,
			"password": password,
		}
	})
}
/**
 * 设置密码
 */
export function setPassword(confirmPassword, password) {
	return request({
		url: '/household/userAccount/setPassword',
		method: 'post',
		data: {
			"confirmPassword": confirmPassword,
			"password": password
		},
		headers: {
			'auth': true
		}
	})
}
/**
 * 验证手机验证码是否可用
 */
export function validateMobileVerificationCode(mobileNumber,verificationCode) {
	return request({
		url: '/household/userAccount/validateMobileVerificationCode',
		method: 'post',
		data: {
			"mobileNumber": mobileNumber,
			"verificationCode": verificationCode,
			"verificationCodeType": 2
		},
		headers: {
			'auth': true
		}
	})
}
/**
 * 设置密码
 */
export function forgetPassword(confirmPassword, password) {
	return request({
		url: '/household/userAccount/forgetPassword',
		method: 'post',
		data: {
			"confirmPassword": confirmPassword,
			"password": password
		},
		headers: {
			'auth': true
		}
	})
}
/**
 * 获取用户协议接口
 */
export function userAgreement() {
	return request({
		url: '/household/information/userAgreement',
		method: 'post',
		data: {}
	})
}
/**
 * 第三方登录接口
 */
export function thirdLogin(info) {
	return request({
		url: '/household/userAccount/thirdLogin',
		method: 'post',
		data: info
	})
}
/**
 * 第三方登录绑定接口
 */
export function thirdBind(info) {
	return request({
		url: '/household/userAccount/thirdBind',
		method: 'post',
		data: info
	})
}
/**
 * 获取openid
 */
export function getOpenid(jsCode) {
	return request({
		url: '/household/wechat/getOpenid',
		method: 'post',
		data: {
			'jsCode':jsCode
		}
	})
}
/* 注销账户 */
export function cancellation() {
	return request({
		url: '/household/userAccount/cancellation',
		method: 'post',
		headers: {
			'auth': true // 需要认证
		}
	})
}

