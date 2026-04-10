<template>
	<view>
		<view class="locationbgview">
			<view class="locatinInfoBg">
				<image src="/static/images/home/weizhihei.png" mode="aspectFit"></image>
				<view @tap="nearAddress">{{useAddress || '请选择位置'}}</view>
			</view>
			<view class="relocationbgview" @click="getUserPosition">
				<image class="relocationImage" src="/static/images/home/relocationImage.png" mode="aspectFit"></image>
				<view class="relocationTitle">
					重新定位
				</view>
			</view>
		</view>
		<view class="cydzBgView">
			<view class="locatinInfoBg1">
				<u-icon name='home' size='20'></u-icon>
				<view style="margin-left: 10rpx;">我的常用地址</view>
			</view>
			<view class="content">
				<view class="list" v-for="(item, index) in addressList" :key="index" @click="checkAddress(item)">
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
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		list,
		updateAddressInfoSinger
	} from '@/api/ums/address.js';
	import qqmapsdk from "../../utils/qqmap-wx-jssdk.min";
	import {
		hfKey,
		txMapKey
	} from '../../utils/keys.js'

	export default {
		data() {
			return {
				latitude: '',
				longitude: '',
				useAddress: "",
				source: 0,
				pageIndex: 0,
				addressList: []
			}
		},
		onLoad() {
			var cydz = uni.getStorageSync('cydz')
			var gps = uni.getStorageSync('gps')
			if(gps){
				this.useAddress = gps.address
			}else {
				if (cydz) {
					console.log(cydz)
					this.useAddress = cydz.address
				} else {
					this.getUserPosition();
				}
			}
			this.getAddressList()
		},
		methods: {
			//选择地址
			checkAddress(item) {
				console.log(item)
				uni.showLoading()
				var historyDefaultAddress = null
				for(var i in this.addressList){
					var tmp = this.addressList[i]
					if(tmp.isDefault == 1){
						historyDefaultAddress = tmp
					}
					tmp.isDefault = 0;
				}
				item.isDefault = 1
				updateAddressInfoSinger(item).then(response => {
					uni.hideLoading()
					if(response.code == 1){
						uni.removeStorageSync("gps")
						uni.setStorageSync('cydz', {
							address: item.address,
							addressCode: item.cityCode,
							latitude: item.latitude,
							longitude: item.longitude,
						})
						uni.navigateBack();
					}else {
						historyDefaultAddress.isDefault = 1
						uni.showToast({
							title:'设置失败，请重试'
						})
					}
					
				});
			},
			getAddressList() {
				list(this.pageIndex).then(response => {
					this.addressList = response.data.list;
				});
			},
			getUserPosition() {
				/**
				 * 在这里执行获取用户的位置
				 */
				//获取用户位置
				let that = this;
				uni.getLocation({
					type: 'wgs84',
					geocode: true,
					success: res => {
						console.log('获取经纬度成功', res);
						that.latitude = res.latitude
						that.longitude = res.longitude
						// 解析地址
						that.getCity();
					},
					fail: (err) => {
						console.log('获取经纬度失败');
						console.log(err);
						that.latitude = ''
						that.longitude = ''
						uni.showToast({
							title:'请开启定位！',
							icon:"none"
						})
					},
					complete: (err) => {

					}
				});
			},

			getCity() {
				const QQMapWX = new qqmapsdk({
					//腾讯地图  需要用户自己去申请key
					key: txMapKey
				});
				let that = this;
				QQMapWX.reverseGeocoder({
					location: {
						latitude: that.latitude,
						longitude: that.longitude
					},
					success: function(res) {
						console.log('解析地址成功', res);
						let province = res.result.ad_info.province; // 市
						let city = res.result.address_component.street;
						// that.city = city
						that.useAddress =  city
						uni.setStorageSync('gps', {
							address: that.useAddress,
							addressCode: res.result.ad_info.adcode.substring(0,3)+"000",
							latitude: that.latitude,
							longitude: that.longitude,
						})
					},
					fail: function(res) {
						console.log(res);
					},
					complete: function(res) {
						console.log(res);
					}
				});
			},
		}
	}
</script>

<style lang="scss">
	.cydzBgView {
		.locatinInfoBg1 {
			align-items: center;
			padding-left: 30rpx;
			display: flex;
			flex-direction: row;
			font-size: 15px;
			font-weight: 400;
			color: #666666;
		}
	}

	.locationbgview {
		display: flex;
		flex-direction: row;
		align-items: center;
		padding-left: 30rpx;
		padding-top: 30rpx;
		padding-bottom: 30rpx;
		padding-right: 30rpx;
		justify-content: space-between;
		font-size: 15px;
		font-weight: 400;
		color: #333333;
		border-bottom: 1px solid #EBEBEB;

		.locatinInfoBg {
			align-items: center;
			display: flex;
			flex-direction: row;

			image {
				margin-right: 10rpx;
				width: 35upx;
				height: 35upx
			}
		}

		.relocationbgview {
			
			align-items: center;
			display: flex;
			flex-direction: row;
			justify-content: flex-end;
			width: 130px;
			.relocationImage {
				width: 30upx;
				height: 30upx;
				margin-right: 10rpx;
			}
		}
	}

	.content {
		position: relative;
		padding: 0 10rpx;
	}

	.list {
		padding: 10upx 30upx;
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
			font-size: 30upx;
			color: $font-color-dark;
		}
	}

	.u-box {
		font-size: 28upx;
		color: $font-color-light;
		margin-top: 16upx;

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
		color: $font-color-light;
		padding-left: 30upx;
	}

	.add-btn {
		position: fixed;
		left: 30upx;
		right: 30upx;
		bottom: 16upx;
		z-index: 95;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 690upx;
		height: 80upx;
		font-size: 32upx;
		color: #fff;
		background-color: $base-color;
		border-radius: 10upx;
		box-shadow: 1px 2px 5px rgba(219, 63, 96, 0.4);
	}
</style>
