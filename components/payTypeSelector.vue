<template>
	<view @touchmove.stop.prevent>
		<view class="tui-popup-class tui-bottom-popup" :class="{'tui-popup-show':show}" :style="{background:bgcolor}">
			<view class="popup-content">
				<!-- <view class="popup-title">
					<view class="">
						支付方式
					</view>
				</view> -->
				<view class="popup-item" v-for="(item,index) in paymentList" @click="selectedPayType(item)">
					<view class="popup-item-r">
						<image :src="item.src" mode=""></image>
						<view class="" style="margin-left: 17rpx;">
							{{item.title}}
						</view>
					</view>
				</view>
				<view style="height: 20rpx;line-height: 20rpx;background: #F5F7FA;">
				</view>
				<view class="popup-item">
					<view style="justify-content: center;">
						取消
					</view>
				</view>
			</view>
		</view>
		<view class="tui-popup-mask" :class="[show?'tui-mask-show':'']" v-if="mask" @tap="handleClose"></view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				paymentList: [{
						id: 1,
						src: "/static/wxpay.png",
						title: "微信"
					},
					{
						id: 2,
						src: "/static/alipay.png",
						title: "支付宝"
					}
				]
			}
		},
		name: "PopupBottom",
		props: {
			//是否需要mask
			mask: {
				type: Boolean,
				default: true
			},
			//控制显示
			show: {
				type: Boolean,
				default: false
			},
			//背景颜色
			bgcolor: {
				type: String,
				default: 'transparent'
			},
		},
		methods: {
			selectedPayType(item){
				this.$emit('selectedPayType',item)
			},
			handleClose() {
				if (!this.show) {
					return;
				}
				this.$emit('close');
			}
		}
	}
</script>

<style lang="scss">
	
	@mixin flex-center-row {
		display: flex;
		flex-direction: row;
	}
	
	@mixin flex-center-column {
		display: flex;
		flex-direction: column;
	}
	
	@mixin flex-center {
		justify-content: center;
		align-items: center;
	}
	
	.tui-bottom-popup {
		width: 100%;
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 99999;
		visibility: hidden;
		transform: translate3d(0, 100%, 0);
		transform-origin: center;
		transition: all 0.3s ease-in-out;
		min-height: 20rpx;
	}

	.tui-popup-show {
		transform: translate3d(0, 0, 0);
		visibility: visible;
	}

	.tui-popup-mask {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.3);
		z-index: 99996;
		transition: all 0.3s ease-in-out;
		opacity: 0;
		visibility: hidden;
	}

	.tui-mask-show {
		opacity: 1;
		visibility: visible;
	}


	.popup-content {
		overflow: hidden;
		width: 100%;
		@include flex-center-column;
		background-color: #EEEEEE;
		border-top-left-radius: 24rpx;
		border-top-right-radius: 24rpx;

		.popup-title {
			@include flex-center-row;
			align-items: center;
			border-top-left-radius: 24rpx;
			border-top-right-radius: 24rpx;
			width: 100%;
			height: 100rpx;
			background-color: #FFFFFF;
			justify-content: center;
			
			image {
				width: 17rpx;
				height: 30rpx;
			}

			view {
				font-size: 28rpx;
				color: #3b3b3b;
			}
		}

		.popup-item {
			overflow: hidden;
			margin-top: 2rpx;
			width: 100%;
			height: 120rpx;
			padding-left: 60rpx;
			padding-right: 60rpx;
			@include flex-center-row;
			align-items: center;
			background-color: #FFFFFF;
			justify-content: center;
			.popup-item-r {
				display: flex;
				flex-direction: row;
				flex: 1;
				height: 88rpx;
				align-items: center;
				justify-content: center;
				text-align: center;
				image {
					width: 60rpx;
					height: 60rpx;
				}
			}

			image {
				width: 31rpx;
				height: 31rpx;
			}
		}

	}
</style>
