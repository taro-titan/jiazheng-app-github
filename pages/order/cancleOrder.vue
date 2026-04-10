<template>
	<view>
		<view class="pingjiaCodeBgView">
			<view class="codeTitleView">
				取消原因
			</view>
			<view class="yuanyinBgView">
				<view class="yuanyin" :class="{yuanyinSelected: selectIndex == index}"
					v-for="(item,index) in cancleTings" :key="index" @click="tapCancleText(item,index)">
					{{item}}
				</view>
			</view>
		</view>
		<view class="pingjiaInputBgView" v-if="selectIndex == 4">
			<u--textarea maxlength=100 v-model="beizhuContent" placeholder="填写取消原因" count></u--textarea>
		</view>
		<view class="authstatusBgView">
			<view class="authingView">
				<u-icon name="info-circle-fill" color="#FFAA00"></u-icon>
				<text>支付费用将原路退回，请注意查收！</text>
			</view>
		</view>
		<button class="add-btn" @click="tapCancleOrder()">确定取消</button>
	</view>
</template>

<script>
	import {
		orderDetail,
		cancleOrder
	} from "@/api/oms/order.js";

	export default {
		data() {
			return {
				beizhuContent: "",
				selectIndex: -1,
				orderCode: null,
				isUserType: true,
				cancleTings: ['下错订单', '价格不合适', '不需要服务了', '技师不能如约上门', '其他']
			}
		},
		onLoad(options) {
			this.orderCode = options.orderCode
			this.isUserType = options.isUserType == '1'
		},
		methods: {
			//点击取消原因
			tapCancleText(item, index) {
				this.selectIndex = index
				if (index == 4) {
					this.beizhuContent = ''
				} else {
					this.beizhuContent = item
				}
			},
			//取消订单
			tapCancleOrder() {
				if (this.beizhuContent.length > 0) {
					uni.showLoading()
					cancleOrder({
						"orderCode": this.orderCode,
						"orderReason": this.beizhuContent
					}).then(response => {
						uni.hideLoading()
						console.log('取消订单 结果：', response)
						if (response.code == 1) {
							uni.showToast({
								title: '订单取消成功'
							})
							setTimeout(() => {
								if (this.isUserType) {
									uni.reLaunch({
										url: '/pages/order/order'
									})
								} else {
									uni.reLaunch({
										url: '/sfPages/sfOrder/sfOrder'
									})
								}
							}, 1000)
						} else {
							uni.showToast({
								icon: 'none',
								title: response.message
							})
						}
					})
				} else {
					if (this.selectIndex == -1) {
						uni.showToast({
							icon: 'none',
							title: '请选择取消原因'
						})
						return
					}

					if (this.selectIndex == 4) {
						uni.showToast({
							icon: 'none',
							title: '请填写取消原因'
						})
						return
					}
				}
			}
		}
	}
</script>

<style lang="scss">
	.pingjiaCodeBgView {
		display: flex;
		flex-direction: column;
		padding: 0 20px;

		.codeTitleView {
			margin-right: 50rpx;
		}

		.yuanyinBgView {
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;

			.yuanyin {
				margin: 20rpx;
				padding: 10rpx;
				background: #F5F7FA;
				font-size: 12px;
				font-weight: 400;
				color: #333;
				text-align: center;
				align-items: center;
				border-radius: 5px;
			}

			.yuanyinSelected {
				color: #fff;
				background: #F83351;
			}
		}

	}

	.specLineView {
		height: 10px;
		background: #F5F7FA;
	}

	.pingjiaInputBgView {
		padding: 0 20px;

		.codeTitleView {
			height: 50px;
			line-height: 50px;
		}
	}

	.xueliSectionBgImageSection {
		padding: 20px 0px;
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;

		.addimage {
			margin-right: 15px;
			margin-bottom: 10px;
			width: 85px;
			height: 85px;
		}

		.xuelizhengshuClearBtn {
			position: relative;
			top: -87px;
			right: -65px;
			width: 15px;
			height: 15px;
		}

		image {
			width: 85px;
			height: 85px;
		}
	}

	.add-btn {
		position: fixed;
		left: 30upx;
		right: 30upx;
		bottom: 30upx;
		z-index: 95;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 690upx;
		height: 80upx;
		font-size: 32upx;
		color: #fff;
		background-color: $base-color;
		border-radius: 40upx;
		box-shadow: 1px 2px 5px rgba(219, 63, 96, 0.4);
	}

	.authstatusBgView {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 55px;
		padding: 30rpx;

		.authingView {
			display: flex;
			flex-direction: row;
			background: #FFF6E6;
			height: 45px;
			line-height: 45px;
			padding: 20rpx;
			text-align: center;
			align-items: center;
			border-radius: 10rpx;

			text {
				color: #333333;
				margin-left: 10rpx;
				font-size: 13px;
				font-weight: 400;
			}
		}
	}
</style>
