<template>
	<view class="contain">
		<view class="orderStatusView">
			<image class="orderStatusImgView" :src="orderstatusImg" mode="aspectFit"></image>
			<view class="orderStatusTtile">
				{{orderInfo.orderStatus | orderStatusFilter}}
			</view>
		</view>
		<view class="specLineView">
		</view>
		<!-- 服务服务 -->
		<view class="fuwuLeiXingSetionBgView">
			<view class="fuwuLeiXingInfoView">
				<image :src="orderInfo.productCoverUrl" mode="aspectFill"></image>
				<view class="fuwuLeiXingInfoContentView">
					<view class="fuwuLeiXingInfoTitle">
						{{orderInfo.productName}}
					</view>
					<view class="fuwuLeiXingInfoSubTitle">
						{{orderInfo.productSkuName}}
					</view>
				</view>
			</view>
			<view class="fuwuLeiXingInfoJiaGeView">
				<view class="fuwuLeiXingInfoJiaTitle">
					实付款:
				</view>
				<view class="fuwuLeiXingInfoJia">
					¥{{orderInfo.totalPrice}}
				</view>
			</view>
		</view>
		<view class="specLineView">
		</view>
		<!-- 价格 -->
		<view class="jiageSectionView">
			<view class="infoSection" v-for="(item,index) in priceInfoList" :key="index">
				<view class="infoSectionTitle">
					{{item.title}}
				</view>
				<view class="infoSectionContent">
					{{item.content}}
				</view>
			</view>
		</view>
		<view class="specLineView">
		</view>
		<!-- 订单 -->
		<view class="jiageSectionView">
			<view class="infoSection" v-for="(item,index) in orderInfoList" :key="index">
				<view class="infoSectionTitle">
					{{item.title}}
				</view>
				<view class="infoSectionContent">
					{{item.content}}
				</view>
			</view>
		</view>
		<!-- 支付信息 -->
		<view class="specLineView" v-if="orderPayInfo.length > 0">
		</view>
		<view class="jiageSectionView">
			<view class="infoSection" v-for="(item,index) in orderPayInfo" :key="index">
				<view class="infoSectionTitle">
					{{item.title}}
				</view>
				<view class="infoSectionContent">
					{{item.content}}
				</view>
			</view>
		</view>
		<!-- 退款信息 -->
		<view class="specLineView" v-if="orderPayGoBackInfo.length > 0">
		</view>
		<view class="jiageSectionView">
			<view class="infoSection" v-for="(item,index) in orderPayGoBackInfo" :key="index">
				<view class="infoSectionTitle">
					{{item.title}}
				</view>
				<view class="infoSectionContent">
					{{item.content}}
				</view>
			</view>
		</view>
		<!-- 评价信息 -->
		<view class="specLineView" v-if="orderInfo.evaluate">
		</view>
		<view class="userPingJiaBgView" v-if="orderInfo.evaluate">
			<view class="section1BgView">
				<view class="title">
					评价
				</view>
				<view class="score">
					{{orderInfo.evaluate.score}}
				</view>
			</view>
			<view class="section2BgView">
				{{orderInfo.evaluate.content}}
			</view>
			<view class="imgBgView">
				<image @click="preViewImages(orderInfo.evaluate.images,inde)" class="img" :src="ite" mode=""
					v-for="(ite,inde) in orderInfo.evaluate.images" :key="inde">
				</image>
			</view>

			<view class="shanchuBg">
				<view class="shanchuPj" @click="shanchuPj">
					删除
				</view>
			</view>
		</view>

		<view style="height: 50px;">

		</view>

		<view class="bottomBgView" v-if="orderInfo.orderStatus == 1">
			<view class="cancleOrderBtn" @click="tapCancleOrderBtn">
				取消订单
			</view>
		</view>
		<view class="bottomBgView" v-if="orderInfo.orderStatus == 2">
			<view class="mainColorBtn" @click="tapLainxishifu">
				联系客服
			</view>
		</view>
		<view class="bottomBgView" v-if="orderInfo.orderStatus == 4">
			<view class="mainColorBtn" @click="tapQuerenjiage">
				确认
			</view>
		</view>
		<view class="dzfBottomBgView" v-if="orderInfo.orderStatus == 5">
			<view class="leftBgView" v-if="orderInfo.workerTermination == 1">
				<view class="priceBgView">
					<view class="priceFh">
						￥
					</view>
					<view class="price">
						{{orderInfo.storePrice}}
					</view>
				</view>
				<view>
					仅支付上门费
				</view>
			</view>
			<view class="leftBgView" v-else>
				<view class="priceBgView">
					<view class="priceFh">
						￥
					</view>
					<view class="price">
						{{dzfFWZJ}}
					</view>
				</view>
				<view>
					支付服务总价
				</view>
			</view>
			<view class="rightView" @click="doPay">
				支付
			</view>
		</view>
		<view class="bottomBgView" v-if="orderInfo.orderStatus == 6">
			<view class="cancleOrderBtn" @click="tapShouHouOrderBtn">
				提交售后
			</view>
			<view class="boderOrderBtn" @click="tapPingJiaOrderBtn">
				评价
			</view>
		</view>
		<view class="bottomBgView" v-if="orderInfo.orderStatus == 7">
			<view class="cancleOrderBtn" @click="tapShouHouOrderBtn">
				提交售后
			</view>
			<!-- <view class="boderOrderBtn" @click="tapPingJiaOrderBtn">
				评价
			</view> -->
		</view>

		<!-- 确认价格 -->
		<submitPrice ref="submitPrice" @reloadList='reloadData'>
		</submitPrice>
		<!-- 支付宝选择 -->
		<!-- #ifdef APP -->
		<payTypeSelector :show="payTypePopupShow" @close="handleClose" @selectedPayType='selectedPayType'>
		</payTypeSelector>
		<!-- #endif -->
	</view>
</template>

<script>
	const orderStatusMap = {
		0: '全部',
		1: '待接单',
		2: '待上门',
		3: '服务中',
		4: '待确认',
		5: '待支付',
		6: '待评价',
		7: '已完成',
		8: '已取消',
		9: '已确认',
	}
	const imgStatusMap = {
		1: '/static/daijiedan.png',
		2: '/static/daishangmen.png',
		3: '/static/fuwuzhong.png',
		4: '/static/daiqueren.png',
		5: '/static/daizhifu.png',
		6: '/static/daipingjia.png',
		7: '/static/protocolSelectedImg.png',
		8: '/static/daijiedan.png',
		9: '/static/daiqueren.png'
	}
	import {
		orderDetail,
		cancleOrder,
		mpTransactions,
		deleteEvaluate
	} from "@/api/oms/order.js";
	import submitPrice from '@/components/submitPrice.vue';
	import payTypeSelector from '@/components/payTypeSelector.vue';

	export default {
		components: {
			submitPrice,
			payTypeSelector
		},
		filters: {
			orderStatusFilter(status) {
				return orderStatusMap[status]
			},
			imgFilter(status) {
				return imgStatusMap[status]
			}
		},
		data() {
			return {
				dzfFWZJ: 0, //待支付服务总价
				orderstatusImg: null,
				paySuccess: true,
				orderCode: null,
				orderInfo: null,
				priceInfoList: [],
				orderInfoList: [],
				orderPayInfo: [],
				orderPayGoBackInfo: [],
				payTypePopupShow: false,
				willPayOrderCode: null,
			}
		},
		onLoad(options) {
			console.log("订单详情页面：", options)
			var orderInfo = JSON.parse(options.orderInfo)
			console.log("订单详情页面 orderInfo：", orderInfo)
			this.orderInfo = orderInfo
			this.loadOrderDetail(orderInfo.orderCode)
		},
		onPullDownRefresh() {
			this.loadOrderDetail(this.orderInfo.orderCode)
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
			reloadData() {
				this.loadOrderDetail(this.orderInfo.orderCode)
				setTimeout(() => {
					this.$api.prePage().reloadData();
				}, 1000)
			},
			loadOrderDetail(orderCode) {
				uni.showLoading()
				orderDetail(orderCode).then(response => {
					console.log('订单详情：', response)
					uni.hideLoading()
					uni.stopPullDownRefresh()
					if (response.code == 1) {
						var data = response.data;
						this.orderstatusImg = imgStatusMap[data.orderStatus]
						this.orderInfo = data
						if (data.orderStatus == 1) {
							this.djd(data)
						}
						if (data.orderStatus == 2) {
							this.dsm(data)
						}
						if (data.orderStatus == 3) {
							this.fwz(data)
						}
						if (data.orderStatus == 4) {
							this.dqr(data)
						}
						if (data.orderStatus == 5) {
							this.dzf(data)
						}
						if (data.orderStatus == 6) {
							this.dpj(data)
						}
						if (data.orderStatus == 7) {
							this.ywc(data)
						}
						if (data.orderStatus == 8) {
							this.yqx(data)
						}
						if (data.orderStatus == 9) {
							this.yqr(data)
						}
					} else {
						uni.showToast({
							icon: 'none',
							title: response.message
						})
					}
				})
			},
			//设置价格
			setOrderPriceInfo(data) {
				if (data.type == 1) {
					this.priceInfoList = [];
					this.priceInfoList.push({
						'title': '一口价',
						'content': '￥' + data.totalPrice
					})
				} else {
					var totalPrice = parseFloat(data.storePrice) + parseFloat(data.servicePrice)
					this.dzfFWZJ = totalPrice
					this.priceInfoList = [];
					if (data.servicePrice) {
						this.priceInfoList.push({
							'title': '服务总价',
							'content': '￥' + totalPrice
						})
						this.priceInfoList.push({
							'title': '上门费',
							'content': '￥' + data.storePrice
						})
						this.priceInfoList.push({
							'title': '评估费用',
							'content': '￥' + data.servicePrice
						})
					} else {
						this.priceInfoList.push({
							'title': '服务总价',
							'content': '--'
						})
						this.priceInfoList.push({
							'title': '上门费',
							'content': '￥' + data.storePrice
						})
						this.priceInfoList.push({
							'title': '评估费用',
							'content': '--'
						})
					}
				}
			},
			//设置订单信息
			setOrderInfo(data) {
				this.orderInfoList = [];
				this.orderInfoList.push({
					'title': '订单编号',
					'content': data.orderCode
				})
				this.orderInfoList.push({
					'title': '下单时间',
					'content': data.createTime
				})
				var companyName = data.companyName
				if (companyName == null) {
					companyName = '--'
				}
				this.orderInfoList.push({
					'title': '下单选择公司',
					'content': companyName
				})
				var orderReceivingWorkerName = data.orderReceivingWorkerName
				if (orderReceivingWorkerName == null) {
					orderReceivingWorkerName = '--'
				}
				this.orderInfoList.push({
					'title': '下单选择技师',
					'content': orderReceivingWorkerName
				})
				var workerName = data.workerName
				if (workerName == null) {
					workerName = '--'
				}
				this.orderInfoList.push({
					'title': '接单技师',
					'content': workerName
				})

				this.orderInfoList.push({
					'title': '联系人姓名',
					'content': data.serviceUserName
				})
				this.orderInfoList.push({
					'title': '服务地址',
					'content': data.addressDetail
				})
				this.orderInfoList.push({
					'title': '要求上门时间',
					'content': data.bookedTime
				})
				this.orderInfoList.push({
					'title': '备注',
					'content': data.remarks
				})
			},
			//设置 支付 和 退款信息
			setPayInfoOrReFoundInfo(data) {
				//支付信息
				if (data.pay) {
					this.orderPayInfo = [];
					this.orderPayInfo.push({
						'title': '支付渠道',
						'content': data.pay.channelName
					})
					this.orderPayInfo.push({
						'title': '交易流水号',
						'content': data.pay.channelOrderCode
					})
					this.orderPayInfo.push({
						'title': '支付时间',
						'content': data.pay.payTime
					})
				}

				//退款信息
				if (data.refund) {
					this.orderPayGoBackInfo = [];
					this.orderPayGoBackInfo.push({
						'title': '退款时间',
						'content': data.refund.refundTime
					})
					this.orderPayGoBackInfo.push({
						'title': '退款渠道',
						'content': data.refund.channelName
					})
					this.orderPayGoBackInfo.push({
						'title': '退款金额',
						'content': data.refund.refundAmount
					})
					this.orderPayGoBackInfo.push({
						'title': '退款流水号',
						'content': data.refund.refundOrderCode
					})
				}
			},
			//待接单 1
			djd(data) {
				this.setOrderPriceInfo(data)

				this.setOrderInfo(data)
			},
			//待上门 2
			dsm(data) {
				this.setOrderPriceInfo(data)
				this.setOrderInfo(data)
				this.setPayInfoOrReFoundInfo(data)
			},
			//服务中 3 
			fwz(data) {
				this.setOrderPriceInfo(data)
				this.setOrderInfo(data)
				this.setPayInfoOrReFoundInfo(data)
			},
			//待确认 4
			dqr(data) {
				this.setOrderPriceInfo(data)
				this.setOrderInfo(data)
				this.setPayInfoOrReFoundInfo(data)
			},
			//待支付 5
			dzf(data) {
				this.setOrderPriceInfo(data)
				this.setOrderInfo(data)
				this.setPayInfoOrReFoundInfo(data)
			},
			//取消订单
			tapCancleOrderBtn() {
				console.log('取消订单')
				uni.navigateTo({
					url: '/pages/order/cancleOrder?orderCode=' + this.orderInfo.orderCode + "&isUserType=1"
				})
			},
			//待评价 6
			dpj(data) {
				this.setOrderPriceInfo(data)
				this.setOrderInfo(data)
				this.setPayInfoOrReFoundInfo(data)
			},
			//已完成 7
			ywc(data) {
				this.setOrderPriceInfo(data)
				this.setOrderInfo(data)
				this.setPayInfoOrReFoundInfo(data)
			},
			//已取消 8
			yqx(data) {
				this.setOrderPriceInfo(data)
				this.setOrderInfo(data)
				this.setPayInfoOrReFoundInfo(data)
			},
			//已确认 9
			yqr(data) {
				this.setOrderPriceInfo(data)
				this.setOrderInfo(data)
				this.setPayInfoOrReFoundInfo(data)
			},
			//售后
			tapShouHouOrderBtn() {
				console.log('售后')
				uni.navigateTo({
					url: '/pages/order/shouhou?orderCode=' + this.orderInfo.orderCode + "&isUserType=1"
				})
			},
			//评价
			tapPingJiaOrderBtn() {
				console.log('评价')
				uni.navigateTo({
					url: '/pages/order/creatAppraise?orderCode=' + this.orderInfo.orderCode +
						"&isUserType=1"
				})
			},
			//删除评价
			shanchuPj() {
				var that = this
				uni.showModal({
					title: '删除评价',
					content: '确认要删除此评价吗？',
					confirmColor: '#F83351',
					confirmText: '确认',
					success: function(res) {
						if (res.confirm) {
							console.log('用户点击确定');

							uni.showLoading({

							})
							var parmes = {
								"orderCode": that.orderInfo.orderCode
							}
							deleteEvaluate(parmes).then(respones => {
								uni.hideLoading()
								if (respones.code == 1) {
									that.reloadData()
								} else {
									uni.showToast({
										icon: 'none',
										title: respones.message
									})
								}
							})

						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				});
			},
			//联系技师
			tapLainxishifu() {
				uni.makePhoneCall({
					phoneNumber: '4009090900', //电话号码
					success: function(e) {
						console.log(e);
					},
					fail: function(e) {
						console.log(e);

					}
				})
			},
			//确认价格
			tapQuerenjiage() {
				this.$refs.submitPrice.toggleMask(this.orderInfo);
			},
			// 订单支付
			doPay(order) {
				this.payOrderWithOrderId(this.orderInfo.orderCode)
			},
			//支付
			payOrderWithOrderId(orderCode) {
				// #ifdef MP
				uni.showLoading()
				var that = this
				const openId = uni.getStorageSync('openId')
				mpTransactions({
					"orderCode": orderCode,
					"payType": 2,
					'openId': openId
				}).then((response) => {
					console.log('mpTransactions:', response)
					uni.hideLoading()
					if (response.code == 1) {
						var provider = uni.getProvider({})
						console.log('provider:', provider)
						uni.requestPayment({
							provider: 'wxpay',
							timeStamp: response.data.timeStamp,
							nonceStr: response.data.nonceStr,
							package: response.data.package,
							signType: response.data.signType,
							paySign: response.data.paySign,
							success: function(res) {
								console.log('success:' + JSON.stringify(res));
								that.reloadData()
							},
							fail: function(err) {
								console.log('fail:' + JSON.stringify(err));
								that.reloadData()
							}
						});
					} else {
						that.$api.msg(response.message);
					}
				})
				// #endif
				// #ifdef APP
				this.willPayOrderCode = orderCode
				this.payTypePopupShow = true;
				// #endif
			},
			//选支付方式
			selectedPayType(item) {
				console.log('选中的支付方式：', item, this.willPayOrderCode)
				this.payTypePopupShow = false;
				if (item.id == 1) {
					uni.showLoading()
					const openId = uni.getStorageSync('openId')
					var that = this
					mpTransactions({
						"orderCode": this.willPayOrderCode,
						"payType": 1,
						'openId': openId
					}).then((response) => {
						console.log('mpTransactions:', response)
						uni.hideLoading()
						if (response.code == 1) {
							var provider = uni.getProvider({})
							console.log('provider:', provider)
							uni.requestPayment({
								"provider": "wxpay",
								"orderInfo": response.data,
								success: function(res) {
									console.log('success:' + JSON.stringify(res));
									that.reloadData()
								},
								fail: function(err) {
									console.log('fail:', err);
									that.$api.msg('支付失败！');
									that.reloadData()
								}
							})
						} else {
							this.$api.msg(response.message);
						}
					})
				} else {
					uni.showLoading()
					const openId = uni.getStorageSync('openId')
					var that = this
					mpTransactions({
						"orderCode": this.willPayOrderCode,
						"payType": 3,
						'openId': openId
					}).then((response) => {
						console.log('mpTransactions:', response)
						uni.hideLoading()
						if (response.code == 1) {
							var provider = uni.getProvider({})
							console.log('provider:', provider)
							console.log(provider)
							uni.requestPayment({
								"provider": "alipay",
								"orderInfo": response.data.aliPayOrderInfo,
								success: function(res) {
									console.log('success:' + JSON.stringify(res));
									that.reloadData()
								},
								fail: function(err) {
									console.log('fail:', err);
									that.$api.msg('支付失败！');
									that.reloadData()
								}
							})
						} else {
							this.$api.msg(response.message);
						}
					})
				}
			},
			handleClose() {
				this.payTypePopupShow = false;
			},
		}
	}
</script>

<style lang='scss'>
	.contain {
		.orderStatusView {
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			padding: 10px 0;

			.orderStatusImgView {
				width: 20px;
				height: 20px;
			}

			.orderStatusTtile {
				margin-top: 10rpx;
				margin-bottom: 10rpx;
				height: 20px;
				font-size: 14px;
				font-weight: 400;
				color: #333333;
				line-height: 20px;
			}
		}
	}

	.specLineView {
		height: 10px;
		background: #F5F7FA;
	}

	.fuwuLeiXingSetionBgView {
		padding: 20rpx 30rpx;
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;

		.fuwuLeiXingInfoView {
			display: flex;
			flex-direction: row;
			align-items: center;

			image {
				width: 50px;
				height: 50px;
			}

			.fuwuLeiXingInfoContentView {
				margin-left: 20rpx;

				.fuwuLeiXingInfoTitle {
					font-size: 12px;
					font-weight: 400;
					color: #333;
				}

				.fuwuLeiXingInfoSubTitle {
					font-size: 12px;
					font-weight: 400;
					color: #666;
				}
			}
		}

		.fuwuLeiXingInfoJiaGeView {
			display: flex;
			flex-direction: row;

			.fuwuLeiXingInfoJiaTitle {
				font-size: 12px;
				font-weight: 400;
				color: #666666;
			}

			.fuwuLeiXingInfoJia {
				font-size: 13px;
				font-weight: 400;
				color: #333333;
			}
		}
	}

	.jiageSectionView {
		padding: 20rpx 30rpx;

		.infoSection {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			line-height: 45rpx;

			.infoSectionTitle {
				width: 80px;
				font-size: 13px;
				font-weight: 400;
				color: #333333;
			}

			.infoSectionContent {
				overflow-wrap: anywhere;
				font-size: 13px;
				font-weight: 400;
				color: #999999;
			}
		}
	}

	.bottomBgView {
		display: flex;
		flex-direction: row;
		position: fixed;
		left: 0;
		bottom: 0;
		width: 100%;
		line-height: 50px;
		height: 50px;
		text-align: center;
		justify-content: flex-end;
		padding: 0 20px;
		background: #FFFFFF;
		box-shadow: 0px -2px 5px 0px rgba(0, 0, 0, 0.06);
		align-items: center;

		.price-box {
			display: flex;
			align-items: baseline;
			padding: 10upx 0;
			font-size: 26upx;
			color: $base-color;

			.price {
				font-size: $font-lg + 2upx;
			}

			.m-price {
				margin: 0 12upx;
				color: $font-color-light;
				text-decoration: line-through;
			}
		}

		.mainColorBtn {
			margin-left: 20rpx;
			text-align: center;
			height: 30px;
			line-height: 30px;
			padding: 0 10px;
			color: #fff;
			background: #F83351;
			border: 1rpx solid #F83351;
			border-radius: 18px;
		}

		.boderOrderBtn {
			margin-left: 20rpx;
			text-align: center;
			width: 60px;
			height: 30px;
			line-height: 30px;
			color: #F83351;
			border: 1rpx solid #F83351;
			border-radius: 18px;
		}

		.cancleOrderBtn {
			margin-left: 20rpx;
			text-align: center;
			width: 90px;
			height: 30px;
			line-height: 30px;
			color: #999;
			/* background: #F83351; */
			/* box-shadow: 0px -2px 5px 0px rgba(0, 0, 0, 0.06); */
			border: 1rpx solid #F5F7FA;
			border-radius: 18px;
		}
	}

	.dzfBottomBgView {
		display: flex;
		flex-direction: row;
		position: absolute;
		left: 0;
		bottom: 0;
		width: 100%;
		height: 70px;
		justify-content: space-between;
		padding: 0 30rpx;
		background: #FFFFFF;
		box-shadow: 0px -2px 5px 0px rgba(0, 0, 0, 0.06);
		align-items: center;

		.leftBgView {
			display: flex;
			flex-direction: column;
			font-size: 11px;
			font-weight: 400;
			color: #999999;

			.priceBgView {
				display: flex;
				flex-direction: row;
				align-items: baseline;

				.priceFh {
					font-size: 12px;
					font-weight: 600;
					color: #F83351;
				}

				.price {
					font-size: 18px;
					font-weight: 600;
					color: #F83351;
				}
			}
		}

		.rightView {
			margin-left: 20rpx;
			text-align: center;
			height: 35px;
			line-height: 35px;
			padding: 0 15px;
			color: #FFFFFF;
			background: #F83351;
			border-radius: 18px;
		}
	}

	.userPingJiaBgView {
		padding: 20rpx 30rpx;

		.section1BgView {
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
			margin: 10px 0px;
			font-size: 14px;
			font-weight: 400;
			color: #333333;
			line-height: 20px;
		}

		.imgBgView {
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;
			/* justify-content: space-between; */

			.img {
				margin-top: 10px;
				width: 80px;
				height: 80px;
				margin-right: 10px;
			}
		}

		.shanchuBg {
			width: 100%;
			display: flex;
			justify-content: flex-end;
			margin: 10px 0;

			.shanchuPj {
				/* position: absolute; */
				right: 10px;
				text-align: center;
				width: 60px;
				height: 30px;
				line-height: 30px;
				color: #999;
				border: 1rpx solid #F5F7FA;
				border-radius: 18px;
			}
		}
	}
</style>
