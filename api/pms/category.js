import request from '@/utils/request'

export function getCategoryList(parentId) {
	return request({
		url: '/household/productCategory/getFirstCategory',
		method: 'post',
		data: {
		}
	})
}

export function getSubCategoryList(categoryId) {
	return request({
		url: '/household/productinfo/productListByCategoryNoSecond',
		method: 'post',
		data: {
			'categoryId': categoryId,
			'isHome': 0,
			'pageNum': 0,
			'pageSize': 100,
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
