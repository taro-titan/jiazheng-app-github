<!-- 普通模式演示(vue) -->
<template>
	<view class="content">
		<u-navbar title="订单" @leftClick="leftClick" :leftIcon="myOrderType?'arrow-left':''">
		</u-navbar>
		<z-paging ref="paging" v-model="dataList" empty-view-error-img="/static/nodata.png"
			empty-view-img="/static/nodata.png" @query="queryList" @emptyViewReload="emptyViewReload" height='90vh'>
			<!-- 需要固定在顶部不滚动的view放在slot="top"的view中，如果需要跟着滚动，则不要设置slot="top" -->
			<!-- 注意！此处的z-tabs为独立的组件，可替换为第三方的tabs，若需要使用z-tabs，请在插件市场搜索z-tabs并引入，否则会报插件找不到的错误 -->
			<z-tabs active-color='#F83351' slot="top" @change="tabChange" :list="tabList" :current='tabIndex'></z-tabs>
			<!-- 如果希望其他view跟着页面滚动，可以放在z-paging标签内 -->
			<!-- 订单列表 -->
			<view v-for="(order, index) in dataList" :key="index" class="order-item" @click="navToOrderDetail(order)">
				<view style="height: 20rpx;line-height: 20rpx;background: #F5F7FA;">
				</view>
				<view class="i-top">
					<text class="time">{{order.productName}}</text>
					<text class="status" :style="{'color':order.color}">{{order.orderStatus |orderStatusFilter}}</text>
				</view>
				<view class="goods-box-single">
					<image class="goods-img" :src="order.productCoverUrl" mode="aspectFill"></image>
					<view class="right">
						<text class="title clamp">{{ order.productSkuName }}</text>
						<text class="attr-box">下单时间：{{ order.createTime }}</text>
						<view class="price-box" v-if="order.type == 1">
							<text class="price">实付款：{{ order.totalPrice}}</text>
						</view>
						<view class="price-box" v-else>
							<text class="price"
								v-if="order.status == 6 || order.status == 7 || order.status == 8">实付款：{{ order.totalPrice}}</text>
							<view v-else>
								<text class="price" v-if="order.workerTermination == 1">待付款：{{order.storePrice}}</text>
								<text class="price" v-else>待付款：{{ order.servicePrice + order.storePrice}}</text>
							</view>
						</view>
					</view>
				</view>

				<view v-if="order.orderStatus == 5" class="action-box">
					<button class="action-btn recom" @tap.stop="doPay(order)">支付</button>
				</view>
				<view v-if="order.orderStatus == 4" class="action-box">
					<button class="action-btn recom" @tap.stop="doSubmite(order)">确认</button>
				</view>
			</view>
		</z-paging>

		<tabBar v-if='!myOrderType' tabbarIndex=2></tabBar>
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
	import {
		mapMutations,
		mapGetters
	} from 'vuex';
	import tabBar from '../../components/tabBar.vue';
	import submitPrice from '@/components/submitPrice.vue';
	import payTypeSelector from '@/components/payTypeSelector.vue';

	import {
		cancelOrder,
		deleteOrder,
		userOrderList,
		mpTransactions,

	} from "@/api/oms/order.js";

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
		9: '已确认'
	}
	const orderStatusColorMap = {
		0: '#999999',
		1: '#999999',
		2: '#999999',
		3: '#999999',
		4: '#F55457',
		5: '#F55457',
		6: '#999999',
		7: '#999999',
		8: '#999999',
		9: '#999999'
	}
	export default {
		data() {
			return {
				//v-model绑定的这个变量不要在分页请求结束中自己赋值！！！
				dataList: [],
				tabList: [{
						status: 0,
						name: "全部",
						loadingType: "more",
						orderList: [],
					},
					{
						status: 1,
						name: "待接单",
						loadingType: "more",
						orderList: [],
					},
					{
						status: 2,
						name: "待上门",
						loadingType: "more",
						orderList: [],
					},
					{
						status: 3,
						name: "服务中",
						loadingType: "more",
						orderList: [],
					},
					{
						status: 4,
						name: "待确认",
						loadingType: "more",
						orderList: [],
					},
					{
						status: 9,
						name: "已确认",
						loadingType: "more",
						orderList: [],
					},
					{
						status: 5,
						name: "待支付",
						loadingType: "more",
						orderList: [],
					},
					{
						status: 6,
						name: "待评价",
						loadingType: "more",
						orderList: [],
					},
					{
						status: 7,
						name: "已完成",
						loadingType: "more",
						orderList: [],
					},
					{
						status: 8,
						name: "已取消",
						loadingType: "more",
						orderList: [],
					}
				],
				tabIndex: 0,
				myOrderType: false,
				payTypePopupShow: false,
				willPayOrderCode: null,
			}
		},
		components: {
			tabBar,
			submitPrice,
			payTypeSelector
		},
		filters: {
			orderStatusFilter(status) {
				return orderStatusMap[status]
			}
		},
		computed: {
			...mapGetters(['hasLogin', 'authType', 'accountId', 'nickName', 'headPortrait', 'userType', 'auditStatus',
				'auditStatusName'
			])
		},
		onLoad(options) {
			console.log('订单列表进入数据：', options)
			if (options.tabIndex) {
				this.tabIndex = parseInt(options.tabIndex)
			}
			if (options.myOrderType) {
				this.myOrderType = options.myOrderType
			}
		},
		onShareAppMessage(res) {
			return {
				title: '西施到家',
			};
		},
		onShareTimeline(res) {
			return {
				title: '西施到家',
			};
		},
		methods: {
			emptyViewReload() {
				if (this.hasLogin) {
					this.queryList(0, 10);
				} else {
					uni.navigateTo({
						url: '/pages/login/login'
					});
				}
			},
			leftClick() {
				uni.navigateBack({

				})
			},
			tabChange(index) {
				this.tabIndex = index;
				//当切换tab或搜索时请调用组件的reload方法，请勿直接调用：queryList方法！！
				this.$refs.paging.reload();
			},
			queryList(pageNo, pageSize) {
				//组件加载时会自动触发此方法，因此默认页面加载时会自动触发，无需手动调用
				//这里的pageNo和pageSize会自动计算好，直接传给服务器即可
				//模拟请求服务器获取分页数据，请替换成自己的网络请求

				if (this.hasLogin) {
					const params = {
						pageNum: pageNo,
						pageSize: pageSize,
					}
					if (this.tabIndex != 0) {
						params.orderStatus = this.tabList[this.tabIndex].status
					}

					userOrderList(params).then((response) => {
						console.log('订单列表数据', )
						if (response.code == 1) {
							for (var i in response.data.list) {
								var item = response.data.list[i]
								item.color = orderStatusColorMap[item.orderStatus]
							}
							this.$refs.paging.complete(response.data.list);
						} else {
							this.$refs.paging.complete([]);
						}
					});
				} else {
					this.$refs.paging.complete(false);
				}
			},
			reloadData() {
				this.$refs.paging.reload();
			},
			//确认价格
			doSubmite(order) {
				this.$refs.submitPrice.toggleMask(order);
			},
			// 订单支付
			doPay(order) {
				this.payOrderWithOrderId(order.orderCode)
			},
			//订单详情
			navToOrderDetail(order) {
				uni.navigateTo({
					url: '/pages/order/orderDetail?orderInfo=' + JSON.stringify(order)
				});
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
							that.$api.msg(response.message);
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
							that.$api.msg(response.message);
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

<style lang="scss">
	.order-item {
		display: flex;
		flex-direction: column;
		background: #fff;
		margin-top: 16upx;

		.i-top {
			padding-left: 30upx;
			display: flex;
			align-items: center;
			height: 80upx;
			line-height: 80upx;
			padding-right: 30upx;
			font-size: $font-base;
			color: $font-color-dark;
			position: relative;

			.time {
				flex: 1;
			}

			.status {
				color: $base-color;
			}

			.del-btn {
				padding: 10upx 0 10upx 36upx;
				font-size: $font-lg;
				color: $font-color-light;
				position: relative;

				&:after {
					content: "";
					width: 0;
					height: 30upx;
					border-left: 1px solid $border-color-dark;
					position: absolute;
					left: 20upx;
					top: 50%;
					transform: translateY(-50%);
				}
			}
		}

		/* 单条商品 */
		.goods-box-single {

			display: flex;
			padding-left: 30upx;

			.goods-img {
				display: block;
				width: 120upx;
				height: 120upx;
			}

			.right {
				flex: 1;
				display: flex;
				flex-direction: column;
				padding: 0 30upx 0 24upx;
				overflow: hidden;

				.title {
					font-size: $font-base + 2upx;
					color: $font-color-dark;
					line-height: 1;
				}

				.attr-box {
					font-size: $font-sm + 2upx;
					color: $font-color-light;
					padding: 10upx 0upx;
				}

				.price {
					font-size: $font-base + 2upx;
					color: $font-color-dark;

					&:before {
						content: "￥";
						font-size: $font-sm;
						margin: 0 2upx 0 8upx;
					}
				}
			}
		}

		.price-box {
			display: flex;
			justify-content: flex-end;
			align-items: baseline;
			padding: 10upx 10upx;
			font-size: $font-sm + 2upx;
			color: $font-color-light;

			.num {
				margin: 0 8upx;
				color: $font-color-dark;
			}

			.price {
				font-size: $font-lg;
				color: $font-color-dark;

				&:before {
					content: "￥";
					font-size: $font-sm;
					margin: 0 2upx 0 8upx;
				}
			}
		}

		.action-box {
			display: flex;
			justify-content: flex-end;
			align-items: center;
			height: 100upx;
			position: relative;
			padding-right: 30upx;
		}

		.action-btn {
			width: 160upx;
			height: 60upx;
			margin: 0;
			margin-left: 24upx;
			padding: 0;
			text-align: center;
			line-height: 60upx;
			font-size: $font-sm + 2upx;
			color: $font-color-dark;
			background: #fff;
			border-radius: 100px;

			&:after {
				border-radius: 100px;
			}

			&.recom {
				background: #fff9f9;
				color: $base-color;

				&:after {
					border-color: #f7bcc8;
				}
			}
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

	}
</style>