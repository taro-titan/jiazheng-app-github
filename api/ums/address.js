import request from '@/utils/request'

export function list(pageNum) {
	return request({
		url: '/household/userAddress/addressList',
		method: 'post',
		data: {
			"pageNum": pageNum,
			"pageSize": 10
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}

export function retrieve(data) {
	return request({
		url: '/household/userAddress/retrieve',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}

export function add(data) {
	console.log("-------")
	console.log(data)
	
	var addressInfo = {
	  "address": data.detailAddress,
	  "city": data.city,
	  "cityCode": data.cityCode,
	  "district": data.area,
	  "districtCode": data.townCode,
	  "isDefault": data.defaulted,
	  "latitude": data.latitude,
	  "longitude": data.longitude,
	  "province": data.province,
	  "provinceCode": data.provinceCode,
	  "userName": data.consigneeName,
	  "userPhone":data.consigneeMobile
	}
	
	return request({
		url: '/household/userAddress/create',
		method: 'post',
		data: addressInfo,
		headers: {
			'auth': true // 需要认证
		}
	})
}

export function update(data) {
	var addressInfo = {
	  "id": data.id,
	  "address": data.detailAddress,
	  "city": data.city,
	  "cityCode": data.cityCode,
	  "district": data.area,
	  "districtCode": data.townCode,
	  "isDefault": data.defaulted,
	  "latitude": data.latitude,
	  "longitude": data.longitude,
	  "province": data.province,
	  "provinceCode": data.provinceCode,
	  "userName": data.consigneeName,
	  "userPhone":data.consigneeMobile
	}
	
	return request({
		url: '/household/userAddress/update',
		method: 'post',
		data: addressInfo,
		headers: {
			'auth': true // 需要认证
		}
	})
}

export function deleteAddress(data) {
	return request({
		url: '/household/userAddress/delete',
		method: 'post',
		data: data,
		headers: {
			'auth': true // 需要认证
		}
	})
}

export function updateAddressInfoSinger(addressInfo) {
	return request({
		url: '/household/userAddress/update',
		method: 'post',
		data: addressInfo,
		headers: {
			'auth': true // 需要认证
		}
	})
}

export function userAddressForProduct(userCityCode) {
	return request({
		url: '/household/userAddress/userAddressForProduct',
		method: 'post',
		data: {
			"userCityCode": userCityCode
		},
		headers: {
			'auth': true // 需要认证
		}
	})
}
