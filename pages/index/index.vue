<template>
	<view>
		<view class="header" :style="{'padding-top':statusBarHeight +'px'}">
			<view style="display: flex;flex-direction: row;align-items: center;">
				<image class="homeLogoView" src="../../static/nbHomeLogo.jpg" mode="aspectFill"></image>
				<view style="display: flex;flex-direction: column;margin-left: 10px;color: white;">
					<view style="font-weight: 1000;font-size: 20px;">
						到家
					</view>
					<view style="color: white;font-size: 12px;">
						到家服务，随叫随到
					</view>
				</view>
			</view>
			<view class="left">
				<image @tap="nearAddress" src="/static/images/home/weizhi.png" mode="aspectFit"></image>
				<view class="selectedAddressClass" @tap="nearAddress">{{useAddress || '请选择位置'}}</view>
				<image @tap="nearAddress" src="/static/images/home/zhankai.png" mode="aspectFit"></image>
			
			</view>
			<view class="bottomView">
			</view>
		</view>

		<view class="container">
			<!-- 搜索 -->
			<view class="search" :style="{'padding-top':statusBarHeight +navBarHeight + 75 +'px'}"
				@click="searchStart()">
				<image src="/static/images/home/search.png" mode="aspectFit" class="search-icon">
				</image>
				<template>
					<input disabled="false" maxlength="20" type="text" value="" confirm-type="search"
						placeholder-style="color:#a6a7a8;font-size:14px;" placeholder="输入关键词 " />
				</template>
				<view class="search-btn">
					搜索
				</view>
			</view>

			<view class="fuwuliuchengView" style="padding:30rpx;">
				<view class="contentBg" v-for="(item, index) in catList" :key="index" @click="tapCategroy(index)">
					<image class="image" :src="item.iconUrl" mode="aspectFit"></image>
					<view class="title">
						{{item.name}}
					</view>
				</view>
			</view>

			<view class="guess-section" style="margin-top: 20px;">
				<view v-for="(item, index) in goodsList" :key="index" class="guess-item" @click="navToDetailPage(item)">
					<view class="image-wrapper">
						<image :src="item.coverUrl" mode="aspectFill"></image>
					</view>
					<text class="title clamp">{{item.name}}</text>
					<text class="subtitle">{{item.instructions}}</text>
					<view class="guess-bottom-view">
						<view class="priceView">
							<text class="priceTag">￥</text>
							<text class="price">{{item.specsList[0].price}}</text>
						</view>
						<view class="yuyueView">
							预约
						</view>
					</view>
				</view>
			</view>

			<u-loadmore :status="status" />

			<view style="height: 89px;">

			</view>
		</view>
		<chunLei-popups theme="dark" v-model="clickKefuShow" :popData="data1" @tapPopup="tapPopup" :x="353" :y="110"
			placement="top-end">
		</chunLei-popups>
		<tabBar tabbarIndex=0></tabBar>
	</view>
</template>

<script>
	var indexcategory = require("./indexcategory.json")
	var product = require("./product.json")
	import tabBar from '../../components/tabBar.vue';
	import chunLeiPopups from "@/components/chunLei-popups/chunLei-popups.vue";
	import qqmapsdk from "../../utils/qqmap-wx-jssdk.min";
	import {
		hfKey,
		txMapKey
	} from '../../utils/keys.js'
	import {
		list
	} from '@/api/ums/address.js';
	import {
		getArticleList,
		getAdvertisement,
		getRecommandProductListome

	} from '@/api/home/advert.js'
	import {
		mapState,
		mapGetters
	} from 'vuex';

	export default {
		components: {
			chunLeiPopups,
			tabBar
		},
		data() {
			return {
				weatherName: "",
				todyWeather: '',
				high: '',
				latitude: '',
				longitude: '',
				weatherData: [],
				useAddress: "",
				clickKefuShow: false,
				data1: [
					// {
					// 	title: '在线客服',
					// },
					{
						title: '电话客服',
					}
				],
				swiperCurrent: 0,
				swiperLength: 0,
				carouselList: [],
				catList: [],
				goodsList: [],
				posts: [],
				statusBarHeight: 0, //状态栏的高度
				navBarHeight: 44, //导航栏的高度
				status: 'loadmore', //触底加载状态
				pageNum: 0,
			};
		},
		async onLoad(optins) {
			if (optins.logout) {
				if (optins.logout == true) {
					this.$store.dispatch('user/logout')
				}
			}
			
			var res = await uniCloud.callFunction({
				name: "getData",
				data: {
					type: 2,
				},
			});
			console.log("res 222",  res.result.data.list)
			this.goodsList = res.result.data.list
			
			console.log("res 222  11", this.carouselList)
			var res1 = await uniCloud.callFunction({
				name: "getData",
				data: {
					type: 1,
				},
			});
			
			this.catList = res1.result.data
			console.log("res1 this.catList", this.catList)
		},
		onShow() {
			var cydz = uni.getStorageSync('cydz')
			var gps = uni.getStorageSync('gps')
			if (gps) {
				this.useAddress = gps.address
				this.latitude = gps.latitude
				this.longitude = gps.longitude
				this.getWeather(this.latitude, this.longitude);
			} else {
				if (cydz) {
					console.log(cydz)
					this.useAddress = cydz.address
					this.latitude = cydz.latitude
					this.longitude = cydz.longitude
					this.getWeather(this.latitude, this.longitude);
				} else {
					this.getUserPosition();
				}
			}
		},
		onReachBottom() {
			console.log('onReachBottom')
			if (this.status == 'nomore') {
				return
			}
			// this.getArticleList()
		},
		created() {
			//获取手机系统信息
			const systemInfo = uni.getSystemInfoSync();
			console.log("[systemInfo]", systemInfo)
			//获取状态栏信息-h5没有状态栏
			this.statusBarHeight = systemInfo.statusBarHeight + 10;
		},
		computed: {
			...mapGetters(['hasLogin', 'accountId', 'nickName', 'headPortrait', 'userType'])
		},
		onShareAppMessage(res) {
			return {
				title: '到家',
			};
		},
		onShareTimeline(res) {
			return {
				title: '到家',
			};
		},
		methods: {
			navToCategory() {
				uni.reLaunch({
					url: '../category/category'
				});
			},
			navToAddNewTask() {
				if (this.hasLogin) {
					uni.navigateTo({
						url: '/pages/addNewTask/addNewTask'
					})
				} else {
					uni.navigateTo({
						url: '/pages/login/login'
					})
				}
			},
			tapPopup(e) {
				console.log(e)
				if (e.title == '电话客服') {
					uni.makePhoneCall({
						phoneNumber: '17600773483', //电话号码
						success: function(res) {
							console.log(res);
						},
						fail: function(e) {
							console.log(e);
						}
					})
				} else {
					var url = '/pages/articleView/articleView?type=4'
					uni.navigateTo({
						url
					});
				}
			},
			getUserPosition() {

				// let obj1 = new Date() //开始时间
				// let obj = new Date('2023-6-30 18:00:00') //结束时间
				// console.log(obj1.getTime())
				// console.log(obj.getTime())
				// if (obj1.getTime() > obj.getTime()) {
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
						if (that.hasLogin) {
							that.getAddressList()
						}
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

						let city = res.result.address;
						that.useAddress = city
						let position = {};
						position.lat = that.latitude;
						position.lng = that.longitude;
						position.name = city;
						uni.setStorageSync('cydz', {
							address: that.useAddress,
							addressCode: res.result.ad_info.adcode.substring(0, 3) + "000",
							latitude: that.latitude,
							longitude: that.longitude,
						})
						that.getWeather(that.latitude, that.longitude);
					},
					fail: function(res) {
						console.log(res);
					},
					complete: function(res) {
						console.log(res);
					}
				});
			},

			getWeather(la, lo) { //获取天气信息
				let url = 'https://free-api.heweather.net/s6/weather/now?key=' + hfKey + '&location=' + lo + ',' + la;
				uni.request({
					url: url,
					method: 'GET',
					success: res => {
						console.log(res);
						let today = res.data.HeWeather6[0].now; //获取到今天的天气
						let h = today.fl;
						this.high = h
						this.weatherName = today.cond_txt
						console.log(this.weatherData)
						this.weatherData.forEach(e => {
							if (e.type == today.cond_txt) {
								this.todyWeather = e
							}
						});
						if (this.todyWeather != undefined) {
							if (this.todyWeather.type == '' || !this.todyWeather.type) {
								let data = this.weatherData[0];
								this.todyWeather = data
							}
						}
					},
					fail: () => {},
					complete: () => {}
				});
			},

			nearAddress() {
				if (this.hasLogin) {
					uni.navigateTo({
						url: '/pages/useAddress/useAddress'
					})
				} else {
					uni.navigateTo({
						url: '/pages/login/login'
					})
				}
			},
			clickKefu() {
				this.clickKefuShow = true
			},
			//点击分类
			tapCategroy(index) {
				console.log("---",index)
				uni.reLaunch({
					url: '../category/category?index=' + index
				});
			},
			//搜索
			searchStart() {
				uni.navigateTo({
					url: '/pages/search/search'
				})
			},
			//banner详情
			navToAdDetailPage(item) {
				console.log(item)
				// uni.navigateTo({
				// 	url: `/pages/articleView/articleView?articleId=${item.id}`
				// })
			},
			async loadData() {
				const that = this
				//轮播图
				getAdvertisement({
					"pageNum": 1,
					"pageSize": 10
				}).then(response => {
					console.log(response)
					if (response.code == 1) {
						// that.carouselList = response.data.list
					}
					console.log(that.carouselList)
				});
				//服务推荐
				getRecommandProductListome().then(response => {
					console.log('----')
					console.log(response)
					if (response.code == 1) {
						// that.goodsList = response.data.list
						// that.goodsList = product.data.list
					}
					console.log(that.goodsList)
				});
				that.pageNum = 1;
				// that.getArticleList()
				that.status = "nomore"

			},
			//热点资讯
			getArticleList() {
				var that = this;
				that.status = 'loading';
				getArticleList({
					"pageNum": that.pageNum,
					"pageSize": 10
				}).then(response => {

					if (response.code == 1) {
						console.log('----------2222')
						console.log('----------2222', that.pageNum)
						if (that.pageNum == 1) {
							that.posts = response.data.list
						} else {
							console.log('----------33333333')
							that.posts = that.posts.concat(response.data.list)
							console.log('----------33333333', that.posts, response.data.list)
						}
						if (response.data.list.length < 10) {
							that.status = "nomore"
						} else {
							that.status = "loadmore"
						}
						if (that.posts.length == response.data.total) {
							that.status = "nomore"
						}
						that.pageNum += 1
					}
					console.log('----------')
					console.log(response)
					console.log(that.posts)
					console.log('----------111')
				});
			},
			//分类swiper 切换
			catSwiperChange(e) {
				const index = e.detail.current;
				this.swiperCurrent = index;
			},
			//详情页
			navToDetailPage(item) {
				//测试数据没有写id，用title代替
				let id = item.id;
				uni.navigateTo({
					url: `/pages/product/product?id=${id}`
				})
			},
			//文章详情
			navToArticleDetailPage(articleId) {
				uni.navigateTo({
					url: `/pages/articleView/articleView?articleId=${articleId}`
				})
			},
			refreshList(data, type) {
				this.getAddressList()
			},
			//获取常用地址
			getAddressList() {
				uni.showLoading({

				})
				var that = this
				list(1).then(respones => {
					console.log("--getAddressList--", respones)
					uni.hideLoading()
					if (respones.code == 1) {
						if (respones.data.list.length == 0) {
							uni.showModal({
								title: '温馨提示',
								content: '请先添加服务地址？',
								showCancel: false,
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
							var isHasDefault = false
							var selectedAddress = respones.data.list[0]
							for (var i in respones.data.list) {
								var item = respones.data.list[i]
								if (item.isDefault == 1) {
									selectedAddress = item;
									break
								}
							}
							console.log('selectedAddress:', selectedAddress)
							that.useAddress = selectedAddress.address
							that.latitude = selectedAddress.latitude
							that.longitude = selectedAddress.longitude
							uni.setStorageSync('cydz', {
								address: that.useAddress,
								addressCode: selectedAddress.cityCode,
								latitude: selectedAddress.latitude,
								longitude: selectedAddress.longitude,
							})
							that.getWeather(that.latitude, that.longitude);
						}
					} else {

					}

				});
			},
		},
		// #ifndef MP
		// 标题栏input搜索框点击
		onNavigationBarSearchInputClicked: async function(e) {
			this.$api.msg('点击了搜索框');
		},
		//点击导航栏 buttons 时触发
		onNavigationBarButtonTap(e) {
			const index = e.index;
			if (index === 0) {
				this.$api.msg('点击了扫描');
			} else if (index === 1) {
				// #ifdef APP-PLUS
				const pages = getCurrentPages();
				const page = pages[pages.length - 1];
				const currentWebview = page.$getAppWebview();
				currentWebview.hideTitleNViewButtonRedDot({
					index
				});
				// #endif
				uni.navigateTo({
					url: '/pages/notice/notice'
				})
			}
		}
		// #endif
	}
</script>

<style lang="scss">
	.header {
		display: flex;
		flex-direction: column;
		top: 0;
		position: fixed;
		width: 100%;
		z-index: 100;
		left: 0;
		right: 0;
		
		background: linear-gradient(90deg, #FC5F37, #F83351);

		.homeLogoView {
			height: 100rpx;
			font-size: 34rpx;
			font-weight: 500;
			color: #FFFFFF;
			width: 100rpx;
			margin-left: 20px;
			border: 2px solid #fff;
			border-radius: 50rpx;
		}

		.selectedAddressClass {
			text-overflow: ellipsis;
			white-space: nowrap;
			overflow: hidden;
		}

		.actionSplitLineView {
			color: white;
			margin-left: 10rpx;
			margin-right: 10rpx;
		}

		.wheatView {
			width: 170px;
			height: 37rpx;
			font-size: 26rpx;
			font-weight: 500;
			color: #FFFFFF;
			line-height: 37rpx;
		}

		.left {
			font-size: 30upx;
			color: #333;
			margin-left: 30rpx;
			margin-bottom: 30rpx;
			float: left;
			height: 80upx;
			color: #fff;
			display: flex;
			align-items: center;
			align-items: center;
			z-index: 800;
		}

		.left image {
			width: 35upx;
			height: 35upx;
			float: left;
			margin-right: 6upx;
		}

		.kefuView {
			position: absolute;
			right: 30rpx;
			width: 15px;
			height: 15px;
		}

		.bottomView {
			height: 25rpx;
			width: 100%;
			background: #F4F8FB;
			border-radius: 50px 50px 0px 0px;
			position: absolute;
			bottom: -3px;
		}
	}

	.container {
		width: 100%;
		background-color: #F4F8FB;
		border-radius: 20px;
		z-index: 9999;
	}

	/* 头部 轮播图 */
	.carousel-section {
		position: relative;
		padding-top: 15px;

		.titleNview-placing {
			height: var(--status-bar-height);
			padding-top: 44px;
			box-sizing: content-box;
		}

		.titleNview-background {
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 426upx;
			transition: .4s;
		}

		.carousel {
			width: 100%;
			height: 200rpx;

			.carousel-item {
				width: 100%;
				height: 100%;
				padding: 0 30upx;
				overflow: hidden;
				border-radius: 10upx;
			}

			image {
				width: 100%;
				height: 100%;
				border-radius: 10rpx;
			}
		}
	}

	.f-header {
		display: flex;
		align-items: center;
		height: 150upx;
		padding: 6upx 30upx 8upx;
		// background: #fff;

		.tit-box {
			flex: 1;
			display: flex;
			flex-direction: column;
			text-align: center;
			font-size: 17rpx;
			font-weight: 600;
			color: #333333;
		}

		.tit {
			font-size: $font-lg +2upx;
			color: #font-color-dark;
			line-height: 1.3;
		}

		.tit2 {
			margin-top: 5px;
			font-size: 12px;
			font-weight: 400;
			color: #999999;
		}
	}

	.guess-section {
		display: flex;
		flex-wrap: wrap;
		padding: 0 30upx;

		.guess-item {
			background: white;
			border-radius: 8px;
			display: flex;
			flex-direction: column;
			width: 48%;
			padding-bottom: 10upx;
			margin-bottom: 10px;

			&:nth-child(2n+1) {
				margin-right: 4%;
			}
		}

		.image-wrapper {
			width: 100%;
			height: 230rpx;
			border-radius: 10px;
			overflow: hidden;
			background: white;

			image {
				width: 100%;
				height: 100%;
				opacity: 1;
			}
		}

		.title {
			font-size: 15px;
			font-weight: 600;
			color: #333333;
			margin-top: 10px;
			margin-bottom: 5px;
			margin-left: 10px;
			margin-right: 10px;
		}

		.subtitle {
			font-size: 14px;
			font-weight: 400;
			color: #666666;
			margin-bottom: 5px;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
			margin-left: 10px;
			margin-right: 10px;
		}

		.guess-bottom-view {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			height: 21px;
			line-height: 21px;
			text-align: center;
			margin-top: 5px;
			margin-bottom: 10px;
			margin-left: 10px;
			margin-right: 10px;

			.priceView {
				display: flex;
				flex-direction: row;
				align-items: center;

				.priceTag {
					font-size: 10px;
					font-weight: 500;
					color: $base-color;
				}

				.price {
					font-size: 15px;
					font-weight: 600;
					color: $base-color;
					line-height: 1;
				}
			}

			.yuyueView {
				width: 45px;
				height: 21px;
				background: #F83351;
				border-radius: 2px;
				font-size: 13px;
				font-weight: 400;
				color: #fff;
			}
		}
	}

	.lookMoreViewAndAddView {
		display: flex;
		flex-direction: row;
		padding-left: 30rpx;

		.lookMoreView {
			align-items: center;
			height: 22px;
			background: #FFFFFF;
			border-radius: 11px;
			border: 1px solid #979797;
			display: flex;
			flex-direction: row;
			margin-right: 5px;

			image {
				width: 15px;
				height: 11px;
				margin-left: 4px;
				margin-right: 0px;
			}

			.lookMore {
				font-size: 12px;
				font-weight: 400;
				color: #979797;
				margin-right: 8px;
			}
		}
	}

	.articleList {
		.articleTitle {
			height: 55px;
			line-height: 60px;
			text-align: center;
			font-size: medium;
		}

		border-radius: 8px;

		.item {
			background: #fff;
			margin: 1px 15px 0 15px;
			//
			padding: 5px 1px;

			.normal-post {
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				padding: 5px 15px;

				.textView {
					display: flex;
					flex-direction: column;
					justify-content: center;

					.title {
						font-size: 14px;
						font-weight: 400;
						color: #333333;
					}

					.subTitle {
						font-size: 14px;
						font-weight: 400;
						color: #333;
					}

					.createTime {
						font-size: 12px;
						color: #979797;
					}
				}

				image {
					width: 80px;
					height: 60px;
				}
			}
		}
	}

	.search {
		padding-top: 150px;
		position: relative;
		padding-left: 15px;
		padding-right: 15px;
		display: flex;
		flex-direction: row;

		input {
			background-color: #fff;
			line-height: 68rpx;
			height: 68rpx;
			padding: 0 70rpx;
			font-size: 28upx;
			border-radius: 50upx;
			border: 2rpx solid #F83351;
			width: 100%;
		}

		.search-icon {
			position: absolute;
			left: 25px;
			z-index: 24;
			width: 36rpx;
			height: 68rpx;
		}

		.search-btn {
			width: 100rpx;
			height: 68rpx;
			line-height: 68rpx;
			position: absolute;
			right: 15px;
			// z-index: 30;
			// margin-top: -32px;
			background: $base-color;
			border-radius: 50rpx;
			color: #FFFFFF;
			text-align: center;
			align-items: center;
		}
	}

	.rowDot {
		display: flex;
		margin-top: 20rpx;

		.dots {
			flex-direction: row;
			justify-content: center;
			align-items: center;
			align-content: center;

			.dot {
				margin-right: 8rpx;
				width: 26rpx;
				height: 8rpx;
				opacity: 1;
				border-radius: 6rpx;
				background: #E3EAF4;
			}

			.dot.active {
				background: $base-color;
			}
		}
	}

	.fuwuliuchengView {
		margin-top: 10rpx;
		margin-bottom: 10rpx;
		width: 100%;
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		padding: 0 40rpx;
		// font-style: italic;
		background-size: 100% 100%;
		background-color: white;
		justify-content: space-around;
		border-radius: 10px;

		.contentBg {
			padding: 5px;
			margin-top: 10rpx;

			.image {
				border-radius: 50%;
				width: 55px;
				height: 55px;
			}

			.title {
				font-size: 25rpx;
				font-weight: 300;
				color: gray;
				text-align: center;
			}

		}
	}
</style>