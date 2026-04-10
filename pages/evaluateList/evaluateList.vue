<template>
	<view>
		<view class="userPingJiaBgView" v-for="(item,index) in evaluateList" :key="index">
			<view class="section1BgView">
				<view class="userinfoView">
					<image :src="item.headPortrait" mode="aspectFill"></image>
					<view class="username">
						{{item.nickName}}
					</view>
				</view>
				<view class="u_rate">
					<u-rate :readonly="true" v-model="item.score" active-color="#F83351" inactive-color="#b2b2b2">
					</u-rate>
				</view>
			</view>
			<view class="section2BgView">
				{{item.content}}
			</view>
			<view class="imgBgView">
				<image @click="preViewImages(item.images,inde)"  class="img" :src="ite" mode="aspectFill" v-for="(ite,inde) in item.images" :key="inde">
				</image>
			</view>

			<view class="shanchuBg">
				{{item.createTime}}
			</view>
			<view class="specLineView">
			</view>
		</view>

		<u-loadmore :status="status" />

	</view>

</template>

<script>
	import {
		queryEvaluateList
	} from "@/api/oms/order.js";
	import {
		productEvaluateList
	} from '@/api/pms/goods.js';
	
	export default {
		data() {
			return {
				evaluateList: [],
				pageNum: 1,
				status: 'loadmore', //触底加载状态
				companyId: null,
				wokerId: null,
				productId: null,
				isCompany: false,
				isProduct: false,
			}
		},
		onLoad(options) {
			console.log('评价 ', options)
			if (options.companyId) {
				this.companyId = options.companyId
				this.isCompany = true
			} 
			if (options.wokerId) {
				this.wokerId = options.wokerId
				this.isCompany = false
			}
			if (options.productId) {
				this.productId = options.productId
				this.isProduct = true
			}
			uni.startPullDownRefresh({

			})
		},
		onPullDownRefresh() {
			this.pageNum = 1
			this.loadData();
		},
		onReachBottom() {
			if(this.status == 'nomore'){
				return
			}
			this.pageNum += 1
			this.status = 'loading';
			this.loadData();
		},
		methods: {
			preViewImages(imgs, index) {
				console.log(imgs)
				console.log(index)
				uni.previewImage({
					urls: imgs,
					current: index,
				})
			},
			loadData() {
				var parames = {
					"pageNum": this.pageNum,
					"pageSize": 10,
				}
				if(this.isProduct){
					parames['productId'] = this.productId
					productEvaluateList(parames).then(respones => {
						uni.stopPullDownRefresh()
						if (respones.code == 1) {
							if (this.pageNum == 1) {
								this.evaluateList = respones.data.list
							} else {
								this.evaluateList.concat(respones.data.list)
							}
							if (respones.data.list.length < 10) {
								this.status = 'nomore'
							}else {
								this.status = 'loadmore'
							}
						} else {
							this.status = 'nomore'
							uni.showToast({
								icon: 'none',
								title: respones.message
							})
						}
					})
				}else {
					if (this.isCompany) {
						parames['companyId'] = this.companyId
					} else {
						parames['wokerId'] = this.wokerId
					}
					queryEvaluateList(parames).then(respones => {
						uni.stopPullDownRefresh()
						if (respones.code == 1) {
							if (this.pageNum == 1) {
								this.evaluateList = respones.data.list
							} else {
								this.evaluateList.concat(respones.data.list)
							}
							if (respones.data.list.length < 10) {
								this.status = 'nomore'
							}else {
								this.status = 'loadmore'
							}
						} else {
							this.status = 'nomore'
							uni.showToast({
								icon: 'none',
								title: respones.message
							})
						}
					})
				}
			},
		}
	}
</script>

<style lang='scss'>
	.userPingJiaBgView {
		padding: 20rpx 0rpx;

		.userinfoView {
			padding: 0 30rpx;
			display: flex;
			flex-direction: row;
			align-items: center;

			image {
				width: 30px;
				height: 30px;
			}

			.username {
				margin-left: 10rpx;
				height: 20px;
				font-size: 14px;
				font-weight: 400;
				color: #333333;
				line-height: 20px;
			}
		}

		.section1BgView {
			padding-right: 30rpx;
			display: flex;
			flex-direction: row;
			justify-content: space-between;

			.title {
				height: 20px;
				font-size: 14px;
				font-weight: 600;
				color: #333333;
				line-height: 20px;
			}

			.score {
				height: 20px;
				font-size: 14px;
				font-weight: 600;
				color: #333333;
				line-height: 20px;
			}
		}

		.section2BgView {
			padding: 0 30rpx;
			margin-top: 10px;
			font-size: 14px;
			font-weight: 400;
			color: #333333;
			line-height: 20px;
		}

		.imgBgView {
			padding: 0 30rpx;
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;
			/* justify-content: space-between; */

			.img {
				margin-top: 10px;
				margin-right: 10px;
				width: 70px;
				height: 70px;
			}
		}

		.shanchuBg {
			padding: 0 30rpx;
			margin-top: 10px;
			margin-bottom: 10px;
			width: 100%;
			display: flex;
			height: 17px;
			font-size: 12px;
			font-weight: 400;
			color: #999999;
			line-height: 17px;
		}
	}

	.specLineView {
		height: 10px;
		background: #F5F7FA;
	}
</style>
