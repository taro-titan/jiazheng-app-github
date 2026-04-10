<template>
	<view class="container">
		<view class="content-view">
			<view class="user-section">
				<image class="bg"></image>
				<view class="user-info-box" @click="navTo('/pages/userinfo/userinfo')">
					<view class=" portrait-box">
						<image class="portrait" :src="headPortrait?headPortrait:'/static/nbHomeLogo.jpg'"
							mode="aspectFill"></image>
					</view>
					<view class="info-box">
						<text class="username">{{ nickName || '游客' }}</text>
						<!-- <view class="subTitle">
							西施到家，您家即我家，WE ARE “伐木累”！
						</view> -->
					</view>
				</view>
			</view>
			<!-- 订单 -->
			<view class="orderBgView">
				<view class="myOrderSectionBg">
					<view class="myOrderSectionTitle">
						我的订单
					</view>
					<view class="myOrderSectionRightBgView"
						@click="navTo('/pages/order/order?tabIndex=0&myOrderType=true')">
						<view class="myOrderSectionRightTitle">
							全部订单
						</view>
						<image class="myOrderSectionRightImage" src="/static/images/my/rightArrow.png"
							mode="aspectFit">
						</image>
					</view>
				</view>
				<view class="order-section">
					<view class="order-item" @click="navTo('/pages/order/order?tabIndex=1&myOrderType=true')"
						hover-class="common-hover" :hover-stay-time="50">
						<image src="/static/images/my/daijiedan.png" mode="aspectFill"></image>
						<text>待接单</text>
					</view>
					<view class="order-item" @click="navTo('/pages/order/order?tabIndex=2&myOrderType=true')"
						hover-class="common-hover" :hover-stay-time="50">
						<image src="/static/images/my/daishangmen.png" mode="aspectFill"></image>
						<text>待上门</text>
					</view>
					<view class="order-item" @click="navTo('/pages/order/order?tabIndex=3&myOrderType=true')"
						hover-class="common-hover" :hover-stay-time="50">
						<image src="/static/images/my/fuwuzhong.png" mode="aspectFill"></image>
						<text>服务中</text>
					</view>
					<view class="order-item" @click="navTo('/pages/order/order?tabIndex=7&myOrderType=true')"
						hover-class="common-hover" :hover-stay-time="50">
						<image src="/static/images/my/shouhou.png" mode="aspectFill"></image>
						<text>已完成</text>
					</view>
				</view>

			</view>
			<!-- 设置 -->
			<view class="history-section icon">
				<list-cell iconUrl="/static/images/my/dizhiguanli1.png" title="售后服务"
					@eventClick="navTo('/sfPages/sfOrder/shouHouOrderList')">
				</list-cell>
			</view>
			<!-- 技师 公司 端 认证 -->
			<view class="history-section icon" v-if="authType == 0">
				<list-cell iconUrl="/static/images/my/guanyuwomen.png" title="个人入驻"
					@eventClick="navTo('/pages/shifurenzheng/shifurenzheng')">
				</list-cell>
				<list-cell iconUrl="/static/images/my/home.png" title="商家入驻"
					@eventClick="navTo('/pages/gongsiRenZheng/gongsiRenZheng')"></list-cell>
			</view>
			<view class="history-section icon" v-if="authType == 1">
				<list-cell ref="listCell" iconUrl="/static/images/my/renzhengshifu.png" title="个人入驻"
					:subIconUrl="auditStatusImg" @eventClick="navTo('/pages/shifurenzheng/shifurenzheng')">
				</list-cell>
			</view>
			<view class="history-section icon" v-if="authType == 2">
				<list-cell ref="listCell" iconUrl="/static/images/my/renzhenggongsi.png" title="商家入驻"
					:subIconUrl="auditStatusImg" @eventClick="navTo('/pages/gongsiRenZheng/gongsiRenZheng')">
				</list-cell>
			</view> 
			<!-- 切换-->
			<view class="history-section icon" v-if="auditStatus == 2 && authType == 1">
				<list-cell iconUrl="/static/images/my/qiehuanjuese.png" title="切换为技师端" @eventClick="qiehuanShifuduan()">
				</list-cell>
			</view>

			<!-- 设置 -->
			<view class="history-section icon">
				<list-cell iconUrl="/static/images/my/dizhiguanli1.png" title="常用地址管理"
					@eventClick="navTo('/pages/address/address')">
				</list-cell>
				<!-- 	<list-cell iconUrl="/static/images/my/guanyuwomen.png" title="关于我们"
					@eventClick="navToNotHasLogin('guanYuWoMen')"></list-cell>
				<list-cell iconUrl="/static/images/my/yonghuxieyi.png" title="用户协议"
					@eventClick="navToNotHasLogin('yongHuXieYi')"></list-cell>
				<list-cell iconUrl="/static/images/my/ysxy.png" title="隐私协议" @eventClick="navToNotHasLogin('ysxy')">
				</list-cell> -->

				<list-cell iconUrl="/static/images/my/kefu.png" title="客服" tips="17600773483"
					@eventClick="kefu">
				</list-cell>

				<list-cell iconUrl="/static/images/my/setting.png" title="设置" @eventClick="navTo('/pages/set/set')">
				</list-cell>

			</view>
			<view class="list-cell log-out-btn" @click="toLogout">
				<text class="cell-tit">退出登录</text>
			</view>
		</view>
		<tabBar tabbarIndex=3></tabBar>
	</view>
</template>
<script>
	import listCell from '@/components/mix-list-cell';
	import tabBar from '../../components/tabBar.vue';

	import {
		retrieve,
		gsRetrieve,
		changingOverWorker,
		getUserInfo
	} from '@/api/user.js'

	import {
		mapMutations,
		mapGetters
	} from 'vuex';

	let startY = 0,
		moveY = 0,
		pageAtTop = true;
	export default {
		components: {
			listCell,
			tabBar
		},
		data() {
			return {
				coverTransform: 'translateY(0px)',
				coverTransition: '0s',
				moving: false,
				auditStatusImg: '/static/images/my/authing.png'
			};
		},
		onLoad() {},
		onShow() {
			if (this.hasLogin) {
				if (this.authType == 1) {
					var that = this
					retrieve().then(res => {
						console.log('查询技师认证结果', res)
						if (res.code == 1) {
							that.$store.dispatch('user/SETAuditStatusName', res.data.auditStatus);
							if (res.data.auditStatus == 1) {
								that.auditStatusImg = '/static/images/my/authing.png'
							} else if (res.data.auditStatus == 2) {
								that.auditStatusImg = '/static/images/my/authed.png'
							} else if (res.data.auditStatus == 3) {
								that.auditStatusImg = '/static/images/my/authFail.png'
							}
							this.$refs.listCell.updateAuthStatus(that.auditStatusImg);
						} else {

						}
					})
				} else {
					var that = this
					gsRetrieve().then(res => {
						console.log('查询公司认证结果', res)
						if (res.code == 1) {
							that.$store.dispatch('user/SETAuditStatusName', res.data.auditStatus);
							if (res.data.auditStatus == 1) {
								that.auditStatusImg = '/static/images/my/authing.png'
							} else if (res.data.auditStatus == 2) {
								that.auditStatusImg = '/static/images/my/authed.png'
							} else if (res.data.auditStatus == 3) {
								that.auditStatusImg = '/static/images/my/authFail.png'
							}
							this.$refs.listCell.updateAuthStatus(that.auditStatusImg);
						} else {

						}
					})
				}
			}
		},
		computed: {
			...mapGetters(['hasLogin', 'authType', 'accountId', 'nickName', 'headPortrait', 'userType', 'auditStatus',
				'auditStatusName'
			])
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
			...mapMutations(['SETAuditStatusName']),
			/**
			 * 统一跳转接口,拦截未登录路由
			 */
			navTo(url) {
				console.log('跳转路径', url);
				if (!this.hasLogin) {
					url = '/pages/login/login';
				}
				uni.navigateTo({
					url
				});
			},
			kefu(){
				uni.makePhoneCall({
					phoneNumber: '17600773483', //电话号码
					success: function(res) {
						console.log(res);
					},
					fail: function(e) {
						console.log(e);
					}
				})
			},
			navToNotHasLogin(type) {
				console.log('跳转路径', type);
				var url = ''
				if (type == 'guanYuWoMen') {
					url = '/pages/articleView/articleView?articleId=4'
				}
				if (type == 'yongHuXieYi') {
					url = '/pages/articleView/articleView?type=3'
				}
				if (type == 'ysxy') {
					url = '/pages/articleView/articleView?type=2'
				}
				uni.navigateTo({
					url
				});
			},
			qiehuanShifuduan() {
				console.log('qiehuanShifuduan');
				changingOverWorker().then(res => {
					console.log('切换技师端：', res)
					if (res.code == 1) {
						uni.setStorageSync('token', res.data)
						uni.setStorageSync('userType', 2)
						uni.reLaunch({
							url: '/pages/launchView/launchView'
						});
					} else {
						this.$api.msg('切换技师端失败！');
					}
				})
			},
			//退出登录
			toLogout() {
				if (this.hasLogin) {
					uni.showModal({
						content: '确定要退出登录吗？',
						success: (e) => {
							if (e.confirm) {
								this.$store.dispatch('user/logout')
								setTimeout(() => {
									uni.reLaunch({
										url: '/pages/launchView/launchView'
									})();
								}, 200)
							}
						}
					});
				}
			}
		}
	};
</script>
<style lang="scss">
	page {
		background: #F5F7FA;
	}

	.container {
		background-color: #F5F7FA;
		display: flex;
		flex-direction: column;
		width: 100%;
	}

	.content-view {
		margin-bottom: 65px;
	}

	.orderBgView {
		margin-top: 20rpx;

		.myOrderSectionBg {
			padding: 20px;
			display: flex;
			justify-content: space-between;
			flex-direction: row;
			background: white;
			align-items: center;

			.myOrderSectionTitle {
				font-size: 15px;
				font-weight: 600;
				color: #333333;
			}

			.myOrderSectionRightBgView {
				display: flex;
				flex-direction: row;

				.myOrderSectionRightTitle {
					font-size: 12px;
					font-weight: 400;
					color: #666666;
				}

				.myOrderSectionRightImage {
					width: 10px;
					height: 15px;
				}
			}
		}
	}

	%flex-center {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	%section {
		display: flex;
		justify-content: space-around;
		align-content: center;
		background: #fff;
		border-radius: 10upx;
	}

	.user-section {
		height: 280upx;
		padding: 100upx 30upx 0;
		position: relative;
		// background: linear-gradient(270deg, #F83351 0%, #F8335199 100%);
		background: linear-gradient(90deg, #FC5F37, #F83351);

		.bg {
			position: absolute;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			filter: blur(1px);
			opacity: 0.7;
		}
	}

	.user-info-box {
		height: 180upx;
		display: flex;
		align-items: center;
		position: relative;
		z-index: 1;

		.portrait {
			width: 130upx;
			height: 130upx;
			border: 5upx solid #fff;
			border-radius: 50%;
		}

		.username {
			font-size: $font-lg + 6upx;
			color: white;
			margin-left: 20upx;
		}

		.subTitle {
			margin-left: 9px;
			font-size: 13px;
			font-weight: 300;
		}
	}

	.tj-sction {
		@extend %section;

		.tj-item {
			@extend %flex-center;
			flex-direction: column;
			height: 140upx;
			font-size: $font-sm;
			color: #75787d;
		}

		.num {
			font-size: $font-lg;
			color: $font-color-dark;
			margin-bottom: 8upx;
		}
	}

	.order-section {
		@extend %section;
		padding: 0 38rpx 38rpx 38rpx;

		.order-item {
			@extend %flex-center;
			border-radius: 10upx;
			font-size: 12px;
			color: #333333;

			image {
				display: inline-block;
				width: 80upx;
				height: 80upx;
			}

			text {
				margin-top: 10px;
			}
		}

		.yticon {
			font-size: 48upx;
			margin-bottom: 18upx;
			color: #fa436a;
		}

		.icon-shouhoutuikuan {
			font-size: 44upx;
		}
	}

	.history-section {
		margin-top: 20upx;
		background: #fff;
		border-radius: 10upx;

		.h-list {
			white-space: nowrap;
			padding: 30upx 30upx 0;

			image {
				display: inline-block;
				width: 160upx;
				height: 160upx;
				margin-right: 20upx;
				border-radius: 10upx;
			}
		}
	}

	.list-cell {
		display: flex;
		align-items: baseline;
		padding: 20upx $page-row-spacing;
		line-height: 60upx;
		position: relative;
		background: #fff;
		justify-content: center;

		&.log-out-btn {
			margin-top: 20upx;

			.cell-tit {
				color: $base-color;
				text-align: center;
				margin-right: 0;
			}
		}

		&.cell-hover {
			background: #fafafa;
		}

		&.b-b:after {
			left: 30upx;
		}

		&.m-t {
			margin-top: 0upx;
		}

		.cell-more {
			align-self: baseline;
			font-size: $font-lg;
			color: $font-color-light;
			margin-left: 10upx;
		}

		.cell-tit {
			flex: 1;
			font-size: $font-base + 2upx;
			color: $font-color-dark;
			margin-right: 10upx;
		}

		.cell-tip {
			font-size: $font-base;
			color: $font-color-light;
		}

		switch {
			transform: translateX(16upx) scale(.84);
		}
	}
</style>