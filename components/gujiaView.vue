<template>
	<view v-if="show" class="mask" @click="toggleMask" @touchmove.stop.prevent="stopPrevent"
		:style="{backgroundColor: backgroundColor}">
		<view class="mask-content" @click.stop.prevent="stopPrevent" :style="[{
				height: config.height, 
				transform: transform
			}]">
			<view class="titleView" v-if="isChangePrice">
				修改估价
			</view>
			<view class="titleView" v-else>
				估价
			</view>
			<image class="fui-icon__close" src="../static/dismissBtn.png" @tap="tapDismissBtn()" mode="">
			</image>
			<view class="tipTitleView">
				已上门，评估真实价格
			</view>
			<view class="content">
				<view class="itemBgView">
					<input class="itemTitle" type="digit" @input="testMoney" v-model="money" placeholder="输入评估费用">
					<view class="itemContent">
						元
					</view>
				</view>
				<view class="itemBgView">
					<view class="itemTitle">
						上门费
					</view>
					<view class="itemContent">
						¥{{orderInfo.storePrice}}
					</view>
				</view>
				<view class="itemBgView">
					<view class="itemTitle">
						技师评估费用
					</view>
					<view class="itemContent" v-if="money">
						￥{{money}}
					</view>
				</view>
				<view class="hejibgView" v-if="money">
					<view class="hejiTitle">
						合计:
					</view>
					<view class="hejiContent">
						¥{{totalMoney}}
					</view>
				</view>
			</view>
			<view class="authstatusBgView">
				<view class="authingView">
					<text>用户确认价格后才可以开始服务；完成服务后用户将按此价格支付</text>
				</view>
			</view>
			<view class="bottomBgView">
				<view class="cancleBtn" @click="tapCancleBtn">
					取消
				</view>
				<view class="submitBtn" @click="tapSubmitBtn">
					确定价格
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		assess,
		updateAssess
	} from '@/api/oms/order.js';

	export default {
		data() {
			return {
				transform: 'translateY(60vh)',
				timer: 0,
				backgroundColor: 'rgba(0,0,0,0)',
				show: false,
				config: {},
				money: null,
				totalMoney: 0,
				orderInfo: null,
				isChangePrice: false,
			};
		},
		props: {

		},
		created() {
			console.log('组件初始化完成');

			this.contentHeight = 500
			const height = uni.upx2px(this.contentHeight) + 'px';

			this.config = {
				height: '60vh',
				transform: `translateY(${'60vh'})`,
				backgroundColor: 'rgba(0,0,0,.4)',
			}
			this.transform = this.config.transform;

		},
		methods: {
			tapSubmitBtn() {
				console.log(this.money)
				if (this.money) {
					if (this.isChangePrice) {
						uni.showLoading({

						})
						updateAssess(this.orderInfo.orderCode, this.money).then(respones => {
							uni.hideLoading()
							if (respones.code == 1) {
								this.selval()
							} else {
								uni.showToast({
									icon: 'none',
									title: respones.message
								})
							}
						})
					} else {
						uni.showLoading({

						})
						assess(this.orderInfo.orderCode, this.money).then(respones => {
							uni.hideLoading()
							if (respones.code == 1) {
								this.selval()
							} else {
								uni.showToast({
									icon: 'none',
									title: respones.message
								})
							}
						})
					}
				} else {
					uni.showToast({
						icon: 'none',
						title: '请估价'
					})
				}
			},
			tapCancleBtn() {
				console.log('点击取消')
				this.toggleMask()
			},
			testMoney(e) {
				let that = this;
				let price = e.detail.value
				if (price.indexOf(".") == 0) {
					//'首位小数点情况'
					price = price.replace(/[^$#$]/g, "0.");
					price = price.replace(/\.{2,}/g, ".");
				}
				price = price.match(/^\d*(\.?\d{0,2})/g)[0] || null;
				//重新赋值给input
				this.$nextTick(() => {
					this.money = price;
					let realVal = parseFloat(this.orderInfo.storePrice)
					this.totalMoney = parseFloat(this.money) + realVal
				});
			},
			tapDismissBtn() {
				this.toggleMask()
			},
			selval(item) {
				this.toggleMask()
				this.$emit('reloadList');
			},
			toggleMask(res, subRes) {
				//防止高频点击
				if (this.timer == 1) {
					return;
				}
				this.timer = 1;
				setTimeout(() => {
					this.timer = 0;
				}, 500)

				if (this.show) {
					this.transform = this.config.transform;
					this.backgroundColor = 'rgba(0,0,0,0)';
					setTimeout(() => {
						this.show = false;
						this.hasTabbar && uni.showTabBar();
					}, 100)
					return;
				}

				this.show = true;
				//等待mask重绘完成执行
				if (this.hasTabbar) {
					uni.hideTabBar({
						success: () => {
							setTimeout(() => {
								this.backgroundColor = this.config.backgroundColor;
								this.transform = 'translateY(0px)';
							}, 100)
						}
					});
				} else {
					setTimeout(() => {
						this.backgroundColor = this.config.backgroundColor;
						this.transform = 'translateY(0px)';
					}, 100)
				}
				console.log('估价视图 orderCode:', res)
				this.money = null
				this.orderInfo = res
				if (subRes) {
					this.isChangePrice = subRes == 'xggj'
				}
				console.log('估价视图 orderInfo:', this.orderInfo)

			},
			//防止冒泡和滚动穿透
			stopPrevent() {},
		}
	}
</script>

<style lang='scss'>
	.fui-icon__close {
		position: absolute;
		top: 20px;
		right: 40rpx;
		width: 20px;
		height: 20px;
	}

	.u-wrap {
		height: 90%;
		width: 100%;
		display: flex;
		flex-direction: column;
		position: relative;
		overflow: hidden;
	}

	.u-menu-wrap {
		flex: 1;
		display: flex;
		overflow: hidden;
		background-color: #F5F7FA;
	}

	.u-tab-view {
		width: 320rpx;
		height: 100%;
	}

	.u-tab-item {
		height: 100rpx;
		background: #f6f6f6;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		font-size: 26rpx;
		padding: 0 20rpx;
		color: #444;
		font-weight: 400;
	}

	.u-tab-item-active {
		position: relative;
		color: $base-color;
		font-size: 28rpx;
		font-weight: 600;
		background: #fff;
	}

	/* .u-tab-item-active::before {
		content: "";
		position: absolute;
		border-left: 4px solid $base-color;
		height: 32rpx;
		left: 50;
	} */

	.u-line-2 {
		margin-left: 8px;
	}

	.u-tab-view {
		height: 100%;
	}

	.right-box {
		background-color: white;
	}

	.mask {
		position: fixed;
		left: 0;
		top: 0;
		right: 0;
		bottom: 0;
		display: flex;
		justify-content: center;
		align-items: flex-end;
		z-index: 998;
		transition: .5s;

		.bottom {
			position: absolute;
			left: 0;
			bottom: 0;
			display: flex;
			flex-direction: row;
			width: 100%;
			height: 120upx;
			background: #fff;
			z-index: 9;
			justify-content: space-around;
			align-items: center;

			.lxSfBgView {
				display: flex;
				flex-direction: row;
				justify-content: center;
				width: 40%;
				height: 40px;
				background: #FFFFFF;
				color: #F83351;
				border-radius: 4px;
				border: 1rpx solid #F83351;
				align-items: center;
				line-height: 40px;
				text-align: center;
			}

			.yySfBgView {
				width: 40%;
				height: 40px;
				background: #F83351;
				border-radius: 4px;
				color: #fff;
				align-items: center;
				line-height: 40px;
				text-align: center;
			}
		}
	}

	.mask-content {
		width: 100%;
		height: 60%;
		transition: .3s;
		background: #fff;
		border-radius: 10px;

		&.has-bottom {
			padding-bottom: 90upx;
		}

		.view-content {
			height: 100%;
		}
	}

	.titleView {
		height: 60px;
		line-height: 60px;
		text-align: center;
		font-size: 15px;
		font-weight: 500;
		color: #333333;
	}

	.tipTitleView {
		font-size: 15px;
		font-weight: 400;
		color: #333333;
		line-height: 40px;
		padding: 0rpx 40rpx;
	}

	.content {
		background: #FFFFFF;
		position: relative;

		.itemBgView {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			padding: 0rpx;
			margin: 0 40rpx;
			height: 40px;
			line-height: 40px;
			align-items: center;
			border-bottom: 1rpx solid #EBEBEB;

			.itemTitle {
				height: 19px;
				font-size: 13px;
				font-weight: 400;
				color: #333333;
				line-height: 19px;
			}

			.itemContent {
				height: 19px;
				font-size: 13px;
				font-weight: 300;
				color: #333333;
				line-height: 19px;
			}
		}

		.hejibgView {
			display: flex;
			flex-direction: row;
			justify-content: flex-end;
			padding: 0rpx 40rpx;
			height: 60px;
			line-height: 60px;
			align-items: center;

			.hejiTitle {
				font-size: 13px;
				font-weight: 300;
				color: #333333;
			}

			.hejiContent {
				font-size: 16px;
				font-weight: 300;
				color: #F83351;
			}
		}
	}

	.bottomBgView {
		display: flex;
		flex-direction: row;
		position: absolute;
		left: 0;
		bottom: 0;
		width: 100%;
		line-height: 60px;
		height: 60px;
		justify-content: flex-end;
		padding: 0 20px;
		background: #FFFFFF;
		border: 1rpx solid #EBEBEB;
		align-items: center;

		.cancleBtn {
			text-align: center;
			width: 90px;
			height: 30px;
			line-height: 30px;
			color: #999999;
			border-radius: 18px;
			border: 1rpx solid #EBEBEB;
		}

		.submitBtn {
			margin-left: 20rpx;
			text-align: center;
			width: 90px;
			height: 30px;
			line-height: 30px;
			color: #FFFFFF;
			background: #F83351;
			border-radius: 18px;
		}
	}

	.authstatusBgView {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 50px;
		padding: 35rpx;

		.authingView {
			display: flex;
			flex-direction: row;
			padding: 0rpx;
			align-items: center;

			text {
				color: #999999;
				margin-left: 0rpx;
				font-size: 12px;
				font-weight: 400;
			}
		}
	}
</style>
