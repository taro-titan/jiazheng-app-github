<template>
	<view>
		<view class="authstatusBgView">
			<view class="authingView">
				<u-icon name="info-circle-fill" color="#FFAA00"></u-icon>
				<text>提交订单无需付款，验收通过后再付款！</text>
			</view>
		</view>
		<view class="textView">
			<u--textarea v-model="xuqiuContent" placeholder="编辑您的需求">
			</u--textarea>
		</view>
		<view class="xueliSectionBgImageSection">
			<view class="addimage" v-for="(item,index) in xuelizhengshuList" :key="index">
				<image :src="item" mode="aspectFill"></image>
				<image @click="tapXuelizhengshuClearBtn(index)" class="xuelizhengshuClearBtn"
					src="/static/inputClearImg.png" mode="aspectFit">
				</image>
			</view>
			<image v-if="xuelizhengshuList.length < 6" @click="addXuelizhengshu" class="addimage"
				src="../../static/images/my/addImage.png" mode=""></image>
		</view>
		<view class="addressBgView">
			<view class="list" @click="xuanzhefuwudizhi()">
				<view class="wrapper">
					<view class="u-box">
						<text class="name">{{ seletedAddress.userName }}</text>
						<text class="mobile">{{ seletedAddress.userPhone }}</text>
						<text v-if="seletedAddress.isDefault == 1" class="tag">默认</text>
					</view>
					<view class="address-box">
						<text class="address">{{ seletedAddress.fullAddress }}</text>
					</view>
				</view>
				<text class="yticon icon-you"></text>
			</view>
		</view>

		<button class="add-btn" @click="addNewTask()">发布需求</button>
		<!-- 服务地址 -->
		<orderAddressSelector ref="orderAddressSelector" @tapSelectedOrderAddress='selectedOrderAddress'>
		</orderAddressSelector>

	</view>
</template>

<script>
	import {
		userAddressForProduct
	} from '@/api/ums/address.js';
	import {
		image_host
	} from '@/utils/config.js'
	import {
		uploadImage,
		userAddTask
	} from '@/api/user.js'

	import fuibottompopup from '@/components/fui-bottom-popup.vue';
	import orderAddressSelector from '@/components/orderAddressSelector.vue';

	export default {
		data() {
			return {
				seletedAddress: {
					address: null
				}, //选中的服务地址
				xuqiuContent: "",
				xuelizhengshuList: [],
				xuelizhengshuListPost: [],
				addressList: [],
			}
		},
		components: {
			orderAddressSelector
		},
		onShow() {
			this.loadAddressList()
		},
		methods: {
			loadAddressList() {
				var cydz = uni.getStorageSync('cydz')
				if (cydz) {
					console.log(cydz)
					userAddressForProduct(cydz.addressCode).then(response => {
						this.addressList = response.data.usable;
						var isHasDefault = false
						for (var i in this.addressList) {
							var item = this.addressList[i]
							if (item.isDefault == 1) {
								console.log('item---', item)
								this.seletedAddress = item;
								break
							}
						}
						if (this.addressList.length == 0) {
							var that = this
							uni.showModal({
								title: '温馨提示',
								content: '请先添加服务地址？',
								confirmColor: '#F83351',
								confirmText: '确认',
								success: function(res) {
									if (res.confirm) {
										console.log('用户点击确定');
										uni.navigateTo({
											url: `/pages/address/addressManage?type=${'add'}&data=${null}`
										});
									} else if (res.cancel) {
										console.log('用户点击取消');
										uni.navigateBack({

										})
									}
								}
							});
						} else {
							this.seletedAddress = this.addressList[0];
						}
					});
				}
			},
			addXuelizhengshu() {
				var that = this
				uni.chooseImage({
					count: 1, //最多可以选择的图片张数，默认9
					// sourceType: ['album'], //album 从相册选图，camera 使用相机，默认二者都有。如需直接开相机或直接选相册，请只使用一个选项
					sizeType: ['compressed'], //original 原图，compressed 压缩图，默认二者都有
					success(res) {
						console.log('选择图片完成', res)
						// 调用上传图片的接口
						uploadImage(res.tempFilePaths[0]).then(res => {
							console.log(res)
							if (res.data.fileUrl) {
								that.xuelizhengshuList.push(res.data.fileUrl)
								that.xuelizhengshuListPost.push(res.data.filePath)
							} else {
								uni.showToast({
									title: "上传失败，请稍后重试"
								})
							}
						})
					},
					fail() {
						console.log('失败', err);
					},
					complete() {
						console.log('结束');
					},
				})

			},
			tapXuelizhengshuClearBtn(index) {
				console.log('删除', index);
				this.xuelizhengshuList.splice(index, 1)
				this.xuelizhengshuListPost.splice(index, 1)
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
			//添加新的任务
			addNewTask() {
				if (this.xuqiuContent.length == 0) {
					uni.showToast({
						icon: 'none',
						title: '请添加需求描述'
					})
					return
				}
				if (this.xuelizhengshuList.length == 0) {
					uni.showToast({
						icon: 'none',
						title: '请上传照片'
					})
					return
				}
				console.log(this.seletedAddress)
				if (this.seletedAddress.address == null) {
					uni.showToast({
						icon: 'none',
						title: '请选择服务地址'
					})
					return
				}
				uni.showLoading({

				})
				var parmes = {
					"demand": this.xuqiuContent,
					"imagePath": this.xuelizhengshuListPost,
					"userAddressId": this.seletedAddress.id
				}
				userAddTask(parmes).then(respones => {
					uni.hideLoading()
					if (respones.code == 1) {
						uni.showToast({
							title: '需求已提交'
						})
						setTimeout(() => {
							uni.navigateBack({

							})
						}, 1000)
					} else {
						uni.showToast({
							icon: 'none',
							title: respones.message
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.authstatusBgView {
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

	.textView {
		padding: 0 30rpx;
	}

	.xueliSectionBgImageSection {
		padding: 30upx 30upx 30rpx 30upx;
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
	}

	.address-box {
		margin-top: 4px;
		display: flex;
		align-items: center;

		.address {
			font-size: 11px;
			color: $font-color-light;
		}
	}

	.u-box {
		font-size: 28upx;
		color: $font-color-dark;
		margin-top: 16upx;

		.tag {
			font-size: 28upx;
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
		color: $font-color-light;
		padding-left: 30upx;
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
</style>
