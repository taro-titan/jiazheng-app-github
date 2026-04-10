import request from '@/utils/request'

/// 分类下商品列表
export function getProductDetail(id) {
	return request({
		url: '/household/productinfo/productInfo',
		method: 'post',
		data: {
			'id': id
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
/// 分类下商品列表
export function listByProduct(productId, pageNum, userCityCode, userLatitude, userLongitude, sort) {
	return request({
		url: '/household/workerAccount/listByProduct',
		method: 'post',
		data: {
			"pageNum": pageNum,
			"pageSize": 50,
			"sort": sort,
			"productId": productId,
			"userCityCode": userCityCode,
			"userLatitude": userLatitude,
			"userLongitude": userLongitude
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 商品详情公司列表 */
export function gsListByProduct(productId, pageNum, userCityCode, userLatitude, userLongitude, sort) {
	return request({
		url: '/household/companyAccount/listByProduct',
		method: 'post',
		data: {
			"pageNum": pageNum,
			"pageSize": 50,
			"sort": sort,
			"productId": productId,
			"userCityCode": userCityCode,
			"userLatitude": userLatitude,
			"userLongitude": userLongitude
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
/* 商品详情页技师详情 */
export function retrieveForProductById(info) {
	return request({
		url: '/household/workerAccount/retrieveForProductById',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}

/* 商品详情页公司详情 */
export function gsRetrieveForProductById(info) {
	return request({
		url: '/household/companyAccount/retrieveForProductById',
		method: 'post',
		data: info,
		headers: {
			'auth': true // 需要认证
		}
	})
}
/// 商品评价
export function productEvaluateList(parames) {
	return request({
		url: '/household/productinfo/productEvaluateList',
		method: 'post',
		data: parames,
		headers: {
			'auth': false // 需要认证
		}
	})
}
