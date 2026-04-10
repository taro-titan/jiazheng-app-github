
import request from '@/utils/request'

export function getArticleList(data) {
  return request({
    url: '/household/information/list',
    method: 'post',
    data: data
  })
}

export function getArticleDetail(data) {
  return request({
    url: '/household/information/detail',
    method: 'post',
    data: data
  })
}

export function getAdvertisement(data) {
  return request({
    url: '/household/advertisement/list',
    method: 'post',
    data: data
  })
}

export function getRecommandProductListome() {
  return request({
    url: '/household/productinfo/productList',
    method: 'post',
    data: {
		'isHome':1
	}
  })
}
export function getRecommandProductList(data) {
  return request({
    url: '/household/productinfo/productList',
    method: 'post',
    data: data
  })
}