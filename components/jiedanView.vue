<template>
	<view v-if="show" class="mask" @click="toggleMask" @touchmove.stop.prevent="stopPrevent"
		:style="{backgroundColor: backgroundColor}">
		<view class="mask-content" @click.stop.prevent="stopPrevent" :style="[{
				height: config.height, 
				transform: transform
			}]">
			<view class="titleView">
				开始接单
			</view>
			<image class="fui-icon__close" src="/static/dismissBtn.png" @tap="tapDismissBtn()" mode="">
			</image>
			<view class="sectionBgView">
				<view class="sectionTitleView">
					服务地址：
				</view>
				<view class="sectionContentView">
					{{orderDetail.addressDetail}}
				</view>
			</view>
			<view class="sectionBgView">
				<view class="sectionTitleView">
					上门时间:
				</view>
				<view class="sectionContentView">
					{{orderDetail.bookedTime}}
				</view>
			</view>
		</view>
		<view class="bottomBgView">
			<view class="cancleBtn" @tap.stop='cancleFuwu()'>
				取消
			</view>
			<view class="submitBtn" @tap.stop='startFuwu()'>
				确认接单
			</view>
		</view>
	</view>
	</view>
</template>

<script>
	import {
		uploadImage
	} from '@/api/user.js'
	import {
		orderReceiving
	} from "@/api/oms/order.js";
	export default {
		data() {
			return {
				transform: 'translateY(40vh)',
				timer: 0,
				backgroundColor: 'rgba(0,0,0,0)',
				show: false,
				config: {},
				orderDetail: null,
				updateCurrentView: false,
			};
		},
		props: {

		},
		created() {
			console.log('组件初始化完成');

			this.contentHeight = 500
			const height = uni.upx2px(this.contentHeight) + 'px';

			this.config = {
				height: '40vh',
				transform: `translateY(${'40vh'})`,
				backgroundColor: 'rgba(0,0,0,.4)',
			}
			this.transform = this.config.transform;

		},
		methods: {
			selval(item) {
				this.toggleMask()
				this.$emit('reloadList');
			},
			cancleFuwu() {
				console.log('取消')
				this.selval()
			},
			startFuwu() {
				console.log('技师接单 order', this.orderDetail)
				orderReceiving(this.orderDetail.orderCode).then(respones => {
					console.log('技师接单', respones)
					if (respones.code == 1) {
						this.selval()
						if (this.updateCurrentView == false) {
							uni.navigateTo({
								url: '/sfPages/sfOrder/orderDetail?orderInfo=' + JSON.stringify(this
									.orderDetail)
							});
						}
					} else {
						uni.showModal({
							title: '温馨提示',
							content: respones.message,
							confirmColor: '#F83351',
							confirmText: '去上传',
							success: function(res) {
								if (res.confirm) {
									console.log('用户点击确定');
									uni.navigateTo({
										url: '/sfPages/hesuanInfo/hesuanInfo'
									})
								} else if (res.cancel) {
									console.log('用户点击取消');
								}
							}
						});
					}
				})
			},
			tapDismissBtn() {
				this.toggleMask()
			},
			toggleMask(res, updateCurrentView) {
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

				this.orderDetail = res
				if (updateCurrentView) {
					this.updateCurrentView = updateCurrentView
				}
				console.log(this.orderDetail)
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
		padding: 0 20px;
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
		padding: 0 20rpx;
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
			text-align: center;
			align-items: center;

			text {
				color: #999999;
				margin-left: 0rpx;
				font-size: 12px;
				font-weight: 400;
			}
		}
	}

	.tipView {
		font-size: 15px;
		font-weight: 400;
		color: #333333;
		line-height: 21px;
		padding: 20upx 40rpx;
	}

	.sectionBgView {
		padding: 20rpx;

		.sectionTitleView {
			margin-bottom: 10rpx;
		}

		.sectionContentView {
			font-size: 13px;
			font-weight: 400;
			color: #666666;
		}
	}
</style>
