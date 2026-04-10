import request from '@/utils/request'

// 订单时间
export function canAppointmentTime() {
	return request({
		url: '/household/productinfo/canAppointmentTime',
		method: 'post',
		headers: {
			'auth': true // 需要认证
		}
	})
}

// 创建订单
export function createOrder(data) {
	return request({
		url: '/household/orderInfo/createOrder',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}

// 订单列表
export function userOrderList(data) {
	return request({
		url: '/household/orderInfo/userOrderList',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 支付交易下单接口
export function mpTransactions(data) {
	return request({
		url: '/household/pay/transactions',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 订单详情接口
export function orderDetail(orderCode) {
	return request({
		url: '/household/orderInfo/orderDetail',
		method: 'post',
		data: {
			orderCode: orderCode
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}

// 技师端用户订单列表接口
export function workerOrderList(info) {
	return request({
		url: '/household/orderInfo/workerOrderList',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 技师接单接口
export function orderReceiving(orderCode) {
	return request({
		url: '/household/orderInfo/orderReceiving',
		method: 'post',
		data: {
			orderCode: orderCode
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 技师开始服务接口
export function startService(data) {
	return request({
		url: '/household/orderInfo/startService',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 技师服务完成接口
export function serviceSuccess(data) {
	return request({
		url: '/household/orderInfo/serviceSuccess',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 取消订单接口
export function cancleOrder(data) {
	return request({
		url: '/household/orderInfo/canelOrder',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 技师订单估价接口
export function assess(orderCode, servicePrice) {
	return request({
		url: '/household/orderInfo/assess',
		method: 'post',
		data: {
			"orderCode": orderCode,
			"servicePrice": servicePrice
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 技师修改预约时间接口
export function updateBookedTime(data) {
	return request({
		url: '/household/orderInfo/updateBookedTime',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 技师修改预约时间接口
export function userConfirmPrice(orderCode) {
	return request({
		url: '/household/orderInfo/confirm',
		method: 'post',
		data: {
			orderCode:orderCode
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 技师终止订单接口
export function orderTermination(orderCode) {
	return request({
		url: '/household/orderInfo/orderTermination',
		method: 'post',
		data: {
			orderCode:orderCode
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 技师修改订单估价接口
export function updateAssess(orderCode, servicePrice) {
	return request({
		url: '/household/orderInfo/updateAssess',
		method: 'post',
		data: {
			"orderCode": orderCode,
			"servicePrice": servicePrice
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 用户新增评价接口
export function createEvaluate(data) {
	return request({
		url: '/household/orderEvaluate/createEvaluate',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 删除用户评价接口
export function deleteEvaluate(data) {
	return request({
		url: '/household/orderEvaluate/deleteEvaluate',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 用户评价接口
export function queryEvaluateList(data) {
	return request({
		url: '/household/orderEvaluate/queryEvaluateList',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}
// 提交售后信息接口
export function shouhou(data) {
	return request({
		url: '/household/orderAfterSales/create',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}




