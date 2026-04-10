<template>
	<view>
		<!-- 基礎信息 -->
		<view class="baseInfoBgView">
			<view class="xuanzhefuwujinengBg">
				<view class="xuanzhefuwujinengsection">
					<view class="xuanzhefuwujinengTitle1">已选服务</view>
					<view class="xuanzhefuwujinengTitle3">{{createOrderInfo.fuwuInfo.specsName}}</view>
				</view>
			</view>
			<view v-if="calculatePrice">
				<view class="xuanzhefuwujinengBg">
					<view class="xuanzhefuwujinengsection">
						<view class="xuanzhefuwujinengTitle1">面积(㎡)</view>
						<!-- <nb-number-box class="step" :min="1" :max="100" :value="productNumber" :isMax="true" :isMin="true"
							:disabled="true" @eventChange="numberChange"></nb-number-box> -->
						<input class="mianjiinput" type="number"  @input="mianjiChange" v-model="square"
							placeholder="请输入面积" />
					</view>
				</view>
			</view>
			<view v-else>
				<view class="xuanzhefuwujinengBg" v-if="createOrderInfo.fuwuInfo.priceType == 1">
					<view class="xuanzhefuwujinengsection">
						<view class="xuanzhefuwujinengTitle1">数量</view>
						<nb-number-box class="step" :min="1" :max="100" :value="productNumber" :isMax="true"
							:isMin="true" :disabled="true" @eventChange="numberChange"></nb-number-box>
					</view>
				</view>
			</view>

			<view class="xuanzhefuwujinengBg" v-if="!isProduct">
				<view class="xuanzhefuwujinengsection">
					<view class="xuanzhefuwujinengTitle1">{{isCompany?'已选公司':'已选技师'}}</view>
					<view class="xuanzhefuwujinengTitle3">
						{{ isCompany?createOrderInfo.gsInfo.abbreviation:createOrderInfo.shifuInfo.realName}}
					</view>
				</view>
			</view>
			<view @click="xuanzhefuwushijian" class="xuanzhefuwujinengBg">
				<view class="xuanzhefuwujinengsection">
					<view class="xuanzhefuwujinengTitle1">上门时间</view>
					<view class="xuanzhefuwujinengTitle2">*</view>
					<view class="xuanzhefuwujinengTitle3">{{seletedShowTime || '选择时间'}}</view>
					<text class="xuanzhefuwujinengTitle4 yticon" :class="typeList['right']" style="color: #999;"></text>
				</view>
			</view>
		</view>
		<view class="specLineView">
		</view>
		<view class="baseInfoBgView">
			<view @click="xuanzhefuwudizhi" v-if="seletedAddress.address == null" class="xuanzhefuwujinengBg">
				<view class="xuanzhefuwujinengsection">
					<view class="xuanzhefuwujinengTitle1">添加服务地址</view>
					<view class="xuanzhefuwujinengTitle2">*</view>
					<view class="xuanzhefuwujinengTitle3">{{'选择地址'}}</view>
					<text class="xuanzhefuwujinengTitle4 yticon" :class="typeList['right']" style="color: #999;"></text>
				</view>
			</view>
			<view @click="xuanzhefuwudizhi" v-else class="xuanzhefuwujinengBg">
				<view class="wrapper">
					<view style="display: flex;flex-direction: row;justify-content: space-between;align-items: center;">
						<view class="u-box">
							<text class="name">{{ seletedAddress.userName }}</text>
							<text class="mobile">{{ seletedAddress.userPhone }}</text>
							<text v-if="seletedAddress.isDefault == 1" class="tag">默认</text>
						</view>
						<text class="selectedAddress yticon" :class="typeList['right']" style="color: #999;"></text>
					</view>
					<view class="address-box">
						<text class="address">{{ seletedAddress.address }}</text>
					</view>
				</view>
			</view>
			<view style="background: white;padding: 20rpx 40rpx;font-size: 13px;color: #333;">
				平台将为您提供加密服务
			</view>
		</view>
		<view class="specLineView">
		</view>
		<view class="beizhuBgView">
			<view style="height: 40px;line-height: 40px;">
				备注
			</view>
			<view style="width: 100%;">
				<u--textarea v-model="beizhuContent" placeholder="请输入内容" count maxlength=100>
				</u--textarea>
			</view>
		</view>

		<view class="authstatusBgView" v-if="createOrderInfo.fuwuInfo.priceType != 1">
			<view class="authingView">
				<u-icon name="info-circle-fill" color="#FFAA00"></u-icon>
				<text>提交订单无需付款，验收通过后再付款！</text>
			</view>
		</view>
		<view class="bottomBgView">
			<view class="price-box">
				<text class="price-tip">¥</text>
				<text v-if="calculatePrice" class="price">{{createOrderInfo.fuwuInfo.price * square}}</text>
				<text v-else class="price">{{createOrderInfo.fuwuInfo.price * productNumber}}</text>
				<!-- <text class="price-tip">起</text> -->
			</view>
			<view v-if="createOrderInfo.fuwuInfo.priceType == 1" class="submitBtn" @click="tapSubmitAndPayBtn">
				提交并支付
			</view>
			<view v-else class="submitBtn" @click="tapSubmitBtn">
				提交订单
			</view>
		</view>
		<!-- 订单时间 -->
		<orderTimeSelector ref="orderTimeSelector" @tapSelectedOrderTime='selectedOrderTime'></orderTimeSelector>
		<!-- 服务地址 -->
		<orderAddressSelector ref="orderAddressSelector" @tapSelectedOrderAddress='selectedOrderAddress'>
		</orderAddressSelector>

		<!-- 支付宝选择 -->
		<!-- #ifdef APP -->
		<payTypeSelector :show="payTypePopupShow" @close="handleClose" @selectedPayType='selectedPayType'>
		</payTypeSelector>
		<!-- #endif -->
	</view>
</template>

<script>
	import orderTimeSelector from '@/components/orderTimeSelector.vue';
	import orderAddressSelector from '@/components/orderAddressSelector.vue';
	import payTypeSelector from '@/components/payTypeSelector.vue';
	import nbNumberBox from '@/components/nbNumberBox.vue';
	import {
		mapMutations
	} from 'vuex';
	import {
		createOrder,
		mpTransactions
	} from '@/api/oms/order.js';
	export default {
		data() {
			return {
				isCompany: false,
				productNumber: 1,
				typeList: {
					left: 'icon-zuo',
					right: 'icon-you',
					up: 'icon-shang',
					down: 'icon-xia'
				},
				len: 100,
				beizhuContent: "",
				createOrderInfo: null, //服务详情穿过来的数据
				seletedTime: null, //选中的时间 
				seletedStartTime: null, //选中的开始时间 
				seletedShowTime: null, //选中的开始时间 
				seletedAddress: {
					address: null
				}, //选中的服务地址
				payTypePopupShow: false,
				willPayOrderCode: null,
				isProduct: false,
				calculatePrice: false, //单位是m2 计算总价支付
				square: null
			}
		},
		components: {
			orderTimeSelector,
			orderAddressSelector,
			payTypeSelector,
			nbNumberBox
		},
		computed: {

		},
		onLoad(optinos) {
			var createOrderInfo = JSON.parse(optinos.createOrderInfo)
			console.log('createOrderInfo:', createOrderInfo)
			if (createOrderInfo.isProduct) {
				this.isProduct = true;
			} else {
				if (createOrderInfo.shifuInfo) {
					this.isCompany = false;
				} else {
					this.isCompany = true;
				}
			}
			this.createOrderInfo = createOrderInfo;
			if (createOrderInfo.fuwuInfo.unit == "㎡") {
				this.calculatePrice = true;
			} else {
				this.calculatePrice = false;
			}
		},
		methods: {
			mianjiChange(res){
				console.log("数量：", res)
				this.square = res.detail.value
			},
			numberChange(res) {
				console.log("数量：", res, this.productNumber)
				this.productNumber = res.number
			},
			//展示时间
			xuanzhefuwushijian() {
				this.$refs.orderTimeSelector.toggleMask(this.seletedStartTime);
			},
			//选中的时间
			selectedOrderTime(item) {
				console.log(item)
				this.seletedTime = item
				this.seletedStartTime = item.startTime
				var arr = item.startTime.split(' ')
				this.seletedShowTime = arr[0] + ' ' + item.timeStr
			},
			//展示地址
			xuanzhefuwudizhi() {
				this.$refs.orderAddressSelector.toggleMask(this.seletedAddress);
			},
			//选中的地址
			selectedOrderAddress(item) {
				console.log(item)
				this.seletedAddress = item
			},
			//添加或修改成功之后回调
			refreshList(data, type) {
				console.log('添加或修改成功之后回调:', data, type)
				this.$refs.orderAddressSelector.getAllAddress(this.seletedAddress);
			},
			//创建订单
			tapSubmitBtn() {
				if (this.seletedTime == '' || this.seletedTime == null) {
					this.$api.msg(`请选择上门时间`);
					return;
				}

				if (this.seletedAddress.address == "" || this.seletedAddress.address == null) {
					this.$api.msg(`请选择服务地址`);
					return;
				}
				if(this.calculatePrice){
					if (this.square == '' || this.square == null|| this.square == 0) {
						this.$api.msg(`请输入面积`);
						return;
					}
				}
				if (this.isProduct) {
					uni.showLoading({

					})
					if(this.calculatePrice){
						this.productNumber = this.square;
					}
					var orderInfo = {
						"number": this.productNumber,
						"addressId": this.seletedAddress.id,
						"endTime": this.seletedTime.endTime,
						"productId": this.createOrderInfo.productId,
						"remarks": this.beizhuContent,
						"sku": this.createOrderInfo.fuwuInfo.sku,
						"startTime": this.seletedTime.startTime,
					}

					createOrder(orderInfo).then(response => {
						uni.hideLoading()
						console.log('createOrder:', response.code)
						if (response.code == 1) {
							console.log("------")
							uni.reLaunch({
								url: '/pages/order/order'
							})
						} else {
							this.$api.msg(response.message);
						}
					});
				} else {
					if (this.isCompany) {
						if(this.calculatePrice){
							this.productNumber = this.square;
						}
						var orderInfo = {
							"number": this.productNumber,
							"addressId": this.seletedAddress.id,
							"companyId": this.createOrderInfo.gsInfo.id,
							"endTime": this.seletedTime.endTime,
							"productId": this.createOrderInfo.productId,
							"remarks": this.beizhuContent,
							"sku": this.createOrderInfo.fuwuInfo.sku,
							"startTime": this.seletedTime.startTime
						}
						uni.showLoading({

						})
						createOrder(orderInfo).then(response => {
							uni.hideLoading()
							console.log('createOrder:', response)
							if (response.code == 1) {
								uni.reLaunch({
									url: '/pages/order/order'
								})
							} else {
								this.$api.msg(response.msg);
							}
						});
					} else {
						if(this.calculatePrice){
							this.productNumber = this.square;
						}
						var orderInfo = {
							"addressId": this.seletedAddress.id,
							"endTime": this.seletedTime.endTime,
							"productId": this.createOrderInfo.productId,
							"remarks": this.beizhuContent,
							"sku": this.createOrderInfo.fuwuInfo.sku,
							"startTime": this.seletedTime.startTime,
							"workerId": this.createOrderInfo.shifuInfo.id
						}
						uni.showLoading({

						})
						createOrder(orderInfo).then(response => {
							uni.hideLoading()
							console.log('createOrder:', response)
							if (response.code == 1) {
								uni.reLaunch({
									url: '/pages/order/order'
								})
							} else {
								this.$api.msg(response.msg);
							}
						});
					}
				}
			},
			//创建并支付订单
			tapSubmitAndPayBtn() {
				console.log("创建并支付订单", this.seletedAddress)
				if (this.seletedTime == '' || this.seletedTime == null) {
					this.$api.msg(`请选择上门时间`);
					return;
				}
				if (this.seletedAddress.address == '' || this.seletedAddress.address == null) {
					this.$api.msg(`请选择服务地址`);
					return;
				}
				if(this.calculatePrice){
					if (this.square == '' || this.square == null|| this.square == 0) {
						this.$api.msg(`请输入面积`);
						return;
					}
				}
				if (this.isProduct) {
					if(this.calculatePrice){
						this.productNumber = this.square;
					}
					var orderInfo = {
						"number": this.productNumber,
						"addressId": this.seletedAddress.id,
						"endTime": this.seletedTime.endTime,
						"productId": this.createOrderInfo.productId,
						"remarks": this.beizhuContent,
						"sku": this.createOrderInfo.fuwuInfo.sku,
						"startTime": this.seletedTime.startTime,
					}
					uni.showLoading({

					})
					createOrder(orderInfo).then(response => {
						uni.hideLoading()
						console.log('createOrder:', response)
						if (response.code == 1) {
							this.$api.msg("功能已实现,演示版暂无真实支付场景");
							this.payOrderWithOrderId(response.data)
						} else {
							this.$api.msg(response.message);
						}
					});
				} else {
					if (this.isCompany) {
						if(this.calculatePrice){
							this.productNumber = this.square;
						}
						var orderInfo = {
							"number": this.productNumber,
							"addressId": this.seletedAddress.id,
							"companyId": this.createOrderInfo.gsInfo.id,
							"endTime": this.seletedTime.endTime,
							"productId": this.createOrderInfo.productId,
							"remarks": this.beizhuContent,
							"sku": this.createOrderInfo.fuwuInfo.sku,
							"startTime": this.seletedTime.startTime
						}
						uni.showLoading({

						})
						createOrder(orderInfo).then(response => {
							uni.hideLoading()
							console.log('createOrder:', response)
							if (response.code == 1) {
								this.$api.msg("功能已实现,演示版暂无真实支付场景");
								this.payOrderWithOrderId(response.data)
							} else {
								this.$api.msg(response.msg);
							}
						});
					} else {
						var orderInfo = {
							"number": this.productNumber,
							"addressId": this.seletedAddress.id,
							"endTime": this.seletedTime.endTime,
							"productId": this.createOrderInfo.productId,
							"remarks": this.beizhuContent,
							"sku": this.createOrderInfo.fuwuInfo.sku,
							"startTime": this.seletedTime.startTime,
							"workerId": this.createOrderInfo.shifuInfo.id
						}
						uni.showLoading({

						})
						createOrder(orderInfo).then(response => {
							uni.hideLoading()
							console.log('createOrder:', response)
							if (response.code == 1) {
								this.payOrderWithOrderId(response.data)
							} else {
								this.$api.msg(response.message);
							}
						});
					}
				}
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
									uni.reLaunch({
										url: '/pages/money/paySuccess?orderCode=' + that
											.willPayOrderCode +
											"&paySuccess=true"
									})
								},
								fail: function(err) {
									console.log('fail:', err);
									that.$api.msg('支付失败！');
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
									uni.reLaunch({
										url: '/pages/money/paySuccess?orderCode=' + that
											.willPayOrderCode +
											"&paySuccess=true"
									})
								},
								fail: function(err) {
									console.log('fail:', err);
									that.$api.msg('支付失败！');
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
								uni.reLaunch({
									url: '/pages/money/paySuccess?orderCode=' + orderCode +
										"&paySuccess=true"
								})
							},
							fail: function(err) {
								console.log('fail:' + JSON.stringify(err));
								that.$api.msg('支付失败！');
							}
						});
					} else {
						this.$api.msg(response.message);
					}
				})
				// #endif
				// #ifdef APP
				this.willPayOrderCode = orderCode
				this.payTypePopupShow = true;
				// #endif
			}
		}
	}
</script>

<style lang="scss" scoped>
	page {
		background: #F5F7FA;
	}

	.mix-list-cell {
		background: white;
		display: flex;
		align-items: center;
		padding: 20upx 40rpx;
		line-height: 60upx;
		position: relative;
		justify-content: space-around;

		.cell-tit {
			font-size: 13px;
			color: #333;
			margin-right: 10upx;
		}

		.cell-tip {
			font-size: 13px;
			color: #F55457;
		}

		.cell-input {
			margin-left: 20px;
			font-size: 15px;
			color: #999999;
		}

		.cell-more {
			align-self: center;
			font-size: 30upx;
			color: $font-color-base;
			margin-left: $uni-spacing-row-sm;
			position: absolute;
			top: 10px;
			right: 12px;
		}
	}

	.specLineView {
		height: 10px;
		background: #F5F7FA;
	}

	.baseInfoBgView {
		background: #F5F7FA;

		.xueliSectionBg {
			.xueliSectionBgImageSection {
				padding: 10upx 40rpx 30rpx 40rpx;
				display: flex;
				flex-direction: row;
				flex-wrap: wrap;
				background: white;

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

			.mix-list-cell {
				background: white;
				display: flex;
				align-items: center;
				padding: 20upx 40rpx;
				line-height: 60upx;
				position: relative;

				.cell-tit {
					font-size: 13px;
					color: #333;
					margin-right: 10upx;
				}

				.cell-tip {
					font-size: 13px;
					color: #F55457;
				}

				.cell-input {
					margin-left: 20px;
					font-size: 15px;
					color: #999999;
				}

				.cell-more {
					align-self: center;
					font-size: 30upx;
					color: $font-color-base;
					margin-left: $uni-spacing-row-sm;
					position: absolute;
					top: 10px;
					right: 12px;
				}
			}
		}
	}

	.xuanzhefuwujinengBg {

		.xuanzhefuwujinengsection {
			padding: 20upx 40rpx;
			display: flex;
			flex-direction: row;
			background: white;
			display: flex;
			align-items: center;
			line-height: 60upx;
			position: relative;

			.mianjiinput {
				font-size: 22rpx;
				text-align: right;
				flex: 1;
			}

			.xuanzhefuwujinengTitle1 {
				font-size: 13px;
				color: #333;
				margin-right: 10upx;
			}

			.xuanzhefuwujinengTitle2 {
				font-size: 12px;
				color: #F55457;
			}

			.xuanzhefuwujinengTitle3 {
				position: absolute;
				right: 30px;
				font-size: 12px;
				color: #999999;
			}

			.xuanzhefuwujinengTitle4 {
				align-self: center;
				font-size: 30upx;
				color: $font-color-base;
				margin-left: $uni-spacing-row-sm;
				position: absolute;
				top: 10px;
				right: 12px;
			}
		}

		.xuanzhefuwujinengContent {
			padding: 0upx 40rpx 30rpx 40rpx;
			background: white;
			display: flex;
			flex-direction: row;
			justify-content: space-around;
			flex-wrap: wrap;

			.fuwujineng-view {
				padding: 20rpx;
				text-align: center;
				margin-right: 8px;
				height: 30px;
				background: #F5F7FA;
				border-radius: 4px;
				font-size: 15px;
				font-weight: 400;
				color: #333333;
				line-height: 30px;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: space-around;

				.fuwujineng-title {}

				.fuwujineng-clearimg {
					width: 30rpx;
					height: 30rpx;
				}
			}
		}


		.wrapper {
			display: flex;
			flex-direction: column;
			flex: 1;
			padding: 10px 12px 5px 20px;
			background: white;
		}

		.address-box {
			margin-top: 4px;
			display: flex;
			align-items: center;

			.address {
				font-size: 25upx;
				color: $font-color-light;
			}
		}

		.u-box {
			font-size: 28upx;
			color: $font-color-dark;
			margin-top: 16upx;

			.tag {
				font-size: 20upx;
				background: $base-color;
				margin-left: 10upx;
				color: white;
				border-radius: 4px;
				padding: 4upx 10upx;
				line-height: 1;
				width: 44px;
			}

			.name {
				margin-right: 30upx;
			}

			.selectedAddress {
				align-self: center;
				font-size: 30upx;
				color: $font-color-light;
				position: absolute;
				top: 10px;
				right: 12px;
			}
		}

	}

	.beizhuBgView {
		font-size: 13px;
		color: #333;
		padding: 20upx 40rpx;
	}

	.bottomBgView {
		display: flex;
		flex-direction: row;
		position: absolute;
		left: 0;
		bottom: 0;
		width: 100%;
		line-height: 50px;
		height: 50px;
		text-align: center;
		justify-content: space-between;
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

		.submitBtn {
			text-align: center;
			width: 100px;
			height: 30px;
			line-height: 30px;
			color: #FFFFFF;
			background: #F83351;
			box-shadow: 0px -2px 5px 0px rgba(0, 0, 0, 0.06);
			border-radius: 18px;
		}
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