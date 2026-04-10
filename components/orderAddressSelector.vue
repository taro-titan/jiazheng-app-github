<template>
	<view v-if="show" class="mask" @click="toggleMask" @touchmove.stop.prevent="stopPrevent"
		:style="{backgroundColor: backgroundColor}">
		<view class="mask-content" @click.stop.prevent="stopPrevent" :style="[{
				height: config.height, 
				transform: transform
			}]">
			<view class="titleView">
				选择服务地址
			</view>
			<image class="fui-icon__close" src="../static/dismissBtn.png" @tap="tapDismissBtn()" mode="">
			</image>
			<view class="content">
				<view class="list" v-for="(item, index) in usableList" :key="index" @click="selval(item)">
					<image style="width: 20px;height: 20px;"
						:src="item.selected?'/static/images/category/skuSelected.png':'/static/images/category/skuUnSelected.png'"
						mode=""></image>
					<view class="wrapper">
						<view class="u-box">
							<text class="name">{{ item.userName }}</text>
							<text class="mobile">{{ item.userPhone }}</text>
							<text v-if="item.isDefault == 1" class="tag">默认</text>
						</view>
						<view class="address-box">
							<text class="address">{{ item.fullAddress }}</text>
						</view>
					</view>
					<text class="yticon icon-bianji" @click.stop="addAddress('orderEdit', item)"></text>
				</view>
			</view>
			<view style="padding: 0 15px;" v-if="disableList.length > 0">
				超出服务范围地址
			</view>
			<view class="content">
				<view class="list" v-for="(item, index) in disableList" :key="index" @click="checkAddress(item)">
					<image style="width: 20px;height: 20px;" src='/static/images/category/disableAddress.png' mode="">
					</image>
					<view class="wrapper">
						<view class="u-box" style="color: #909399;">
							<text class="name">{{ item.userName }}</text>
							<text class="mobile">{{ item.userPhone }}</text>
							<text v-if="item.isDefault == 1" class="tag">默认</text>
						</view>
						<view class="address-box">
							<text class="address">{{ item.fullAddress }}</text>
						</view>
					</view>
					<text class="yticon icon-bianji" @click.stop="addAddress('orderEdit', item)"></text>
				</view>
			</view>
			<view class="bottomBgView" @click="addNewAddressInfo">
				<view class="bottomView">
					<u-icon name="plus-circle" color="#F83351"></u-icon>
					<view style="margin-left: 5px;">
						新增地址
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		userAddressForProduct
	} from '@/api/ums/address.js';

	export default {
		data() {
			return {
				transform: 'translateY(50vh)',
				timer: 0,
				backgroundColor: 'rgba(0,0,0,0)',
				show: false,
				source: 0,
				pageIndex: 0,
				disableList: [],
				usableList: [],
				selectedAddress: null, //选中的地址 用于回显
			};
		},
		props: {

		},
		created() {
			console.log('组件初始化完成');

			this.contentHeight = 600
			const height = uni.upx2px(this.contentHeight) + 'px';

			this.config = {
				height: '80vh',
				transform: `translateY(${'80vh'})`,
				backgroundColor: 'rgba(0,0,0,.4)',
			}
			this.transform = this.config.transform;

			var that = this;
			uni.getSystemInfo({
				success: function(res) {
					let windowHeight = res.windowHeight;
					let windowWidth = res.windowWidth;
					//#ifdef H5
					let headHeight = 110 / 750 * windowWidth;
					//#endif
					//#ifndef H5
					let headHeight = 200 / 750 * windowWidth;
					//#endif
					let scrollHeight = (windowHeight - headHeight);
					that.scrollHeight = scrollHeight;
				}
			});
		},
		methods: {
			addAddress(type, item) {
				console.log(type, item)
				uni.navigateTo({
					url: `/pages/address/addressManage?type=${type}&data=${JSON.stringify(item)}`
				});
			},
			addNewAddressInfo(){
				uni.navigateTo({
					url: `/pages/address/addressManage?type=${'orderAdd'}&data=`
				});
			},
			tapDismissBtn() {
				this.toggleMask()
			},
			selval(item) {
				this.toggleMask()
				this.$emit('tapSelectedOrderAddress', item);
			},
			toggleMask(selectedAddress) {
				console.log('toggleMask----');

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
				this.getAllAddress(selectedAddress)
			},
			//防止冒泡和滚动穿透
			stopPrevent() {},
			getAllAddress(selectedAddress) {
				console.log('getAllAddress：', selectedAddress)
				this.selectedAddress = selectedAddress
				uni.showLoading({})
				var cydz = uni.getStorageSync('cydz')
				if (cydz) {
					console.log(cydz)
					userAddressForProduct(cydz.addressCode).then(res => {
						uni.hideLoading()
						console.log('可下单地址：', res)
						if (res.code == 1) {
							if (selectedAddress) {
								var times = res.data.usable;
								var needClearOrderDetailAddressInfo = true
								for (var i in times) {
									var item = times[i]
									item.selected = false
									if (item.id == selectedAddress.id) {
										item.selected = true
										needClearOrderDetailAddressInfo = false
									}
								}
								if (needClearOrderDetailAddressInfo) {
									this.$emit('tapSelectedOrderAddress', {
										address: null
									});
								}
								this.usableList = times
							} else {
								this.usableList = res.data.usable;
							}
							this.disableList = res.data.disable;
						}
					})
				} else {

				}
			}
		}
	}
</script>

<style lang='scss'>
	.bottomBgView {
		border-top: 1px solid #F5F7FA;
		position: absolute;
		left: 0;
		bottom: 0;
		display: flex;
		flex-direction: row;
		width: 100%;
		height: 140upx;
		background: #fff;
		z-index: 9;
		justify-content: space-around;
		align-items: center;
		.bottomView {
			display: flex;
			flex-direction: row;
		}
	
	}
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
		height: 80%;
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

	.content {
		position: relative;
	}

	.list {
		display: flex;
		align-items: center;
		padding: 20upx 30upx;
		background: #fff;
		position: relative;
	}

	.wrapper {
		display: flex;
		flex-direction: column;
		flex: 1;
		margin-left: 10px;
	}

	.address-box {
		margin-top: 4px;
		display: flex;
		align-items: center;

		.address {
			font-size: 28upx;
			color: $font-color-light;
		}
	}

	.u-box {
		font-size: 30upx;
		color: $font-color-dark;

		.tag {
			font-size: 24upx;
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
	}

	.icon-bianji {
		display: flex;
		align-items: center;
		height: 80upx;
		font-size: 40upx;
		color: $font-color-dark;
		padding-left: 30upx;
	}
</style>
