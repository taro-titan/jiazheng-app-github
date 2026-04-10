import request from '@/utils/request'


// 分类下商品列表
export function productListByCategory(categoryId) {
	return request({
		url: '/household/productinfo/productListByCategory',
		method: 'post',
		data: {
			'categoryId':categoryId
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}

// 分类下商品列表
export function productListByCategory(categoryId) {
	return request({
		url: '/household/productinfo/productListByCategory',
		method: 'post',
		data: {
			'categoryId':categoryId
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
