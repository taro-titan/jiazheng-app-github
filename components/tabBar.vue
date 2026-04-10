<template>
	<view class="">
	<u-tabbar :value="tabbarIndex*1" inactiveColor="#999" activeColor="#F83351" :fixed="true" @change="changeTabbar"
		:safeAreaInsetBottom="true" :placeholder="false">
		<u-tabbar-item :text="item.text" :icon="item.icon" v-for="(item,index) in tabbar" :key="index"></u-tabbar-item>
		<!-- <u-tabbar-item text="分类" icon="grid"></u-tabbar-item>
		<u-tabbar-item text="订单" icon="order"></u-tabbar-item>
		<u-tabbar-item text="我的" icon="account"></u-tabbar-item> -->
	</u-tabbar>		
	</view>
	
	<!-- <view class="uni-tabbar">
		<view class="uni-tabbar__item" v-for="(item,index) in tabbar" :key="index" @click="changeTab(item)">
			<view class="uni-tabbar__bd">
				<view class="uni-tabbar__icon">
					<image v-if="item.pagePath == pagePath" class="icon-img" mode="aspectFit"
						:src="item.selectedIconPath"></image>
					<image v-else class="icon-img" mode="aspectFit" :src="item.iconPath"></image>
				</view>
			</view>
			<view class="uni-tabbar__label" :class="{'active': item.pagePath == pagePath}">
				{{item.text}}
			</view>
		</view>
	</view> -->

</template>

<script>
	export default {
		props: {
			tabbarIndex: String
		},
		data() {
			return {
				page: 'contact',
				showPage: false,
				containerHeight: 400,
				tabbar:[],
				userTabbar: [
					{
						"pagePath": '/pages/index/index',
						"iconPath": "/static/tab-home.jpg",
						"selectedIconPath": "/static/tab-home-current.jpg",
						"text": "首页",
						"icon":"home"
					},
					{
						"pagePath": "/pages/category/category",
						"iconPath": "/static/tab-cate.jpg",
						"selectedIconPath": "/static/tab-cate-current.jpg",
						"text": "分类",
						"icon":"grid"
					},
					// {
					// 	"pagePath": "/pages/order/order",
					// 	"iconPath": "/static/tab-cart.jpg",
					// 	"selectedIconPath": "/static/tab-cart-current.jpg",
					// 	"text": "订单",
					// 	"icon":"order"
					// },
					{
						"pagePath": "/pages/user/user",
						"iconPath": "/static/tab-my.jpg",
						"selectedIconPath": "/static/tab-my-current.jpg",
						"text": "我的",
						"icon":"account"
					}
				],
				sfTabbar: [{
						"pagePath": '/sfPages/sfIndex/sfIndex',
						// "pagePath": '/sfPages/sfOrder/sfOrder',
						"iconPath": "../../static/tab-home.jpg",
						"selectedIconPath": "../../static/tab-home-current.jpg",
						"text": "首页",
						"icon":"home"
					},
					// {
					// 	"pagePath": '/sfPages/sfOrder/sfOrder',
					// 	"iconPath": "../../static/tab-cart.jpg",
					// 	"selectedIconPath": "../../static/tab-cart-current.jpg",
					// 	"text": "订单",
					// 	"icon":"order"
					// },
					{
						"pagePath": '/sfPages/sfMy/sfMy',
						"iconPath": "../../static/tab-my.jpg",
						"selectedIconPath": "../../static/tab-my-current.jpg",
						"text": "我的",
						"icon":"account"
					}
				]
			};
		},
		watch: {
			pagePath: {
				handler(val) {
					console.log('pagePath监听===val', val)
				},
				immediate: true
			}
		},
		mounted() {
			// 根据自己的业务需求判断条件为true，替换即可
			var userType = uni.getStorageSync('userType')
			this.tabbar = this.userTabbar
			if (userType == 2) {
				this.tabbar = this.sfTabbar
			}
			console.log('tabbars:',this.tabbar)
		},
		methods: {
			changeTabbar(item) {
				console.log('changeTab', item)
				this.page = this.tabbar[item].pagePath;
				console.log('changeTab', this.page)
				// 使用reLaunch关闭所有的页面，打开新的栏目页面
				uni.reLaunch({
					url: this.page
				});
			},
		}
	}
</script>

<style lang="scss" scoped>
	.uni-tabbar {
		position: fixed;
		bottom: 0;
		left: 0;
		z-index: 999;
		width: 100%;
		display: flex;
		justify-content: space-around;
		height: 130upx;
		padding: 16upx 0;
		box-sizing: border-box;
		border-top: solid 1upx #ccc;
		background-color: #fff;
		box-shadow: 0px 0px 17upx 1upx rgba(206, 206, 206, 0.32);

		.uni-tabbar__item {
			display: block;
			line-height: 24upx;
			font-size: 20upx;
			text-align: center;
			width: 25%;
		}

		.uni-tabbar__icon {
			height: 24px;
			line-height: 24px;
			text-align: center;
		}

		.icon {
			display: inline-block;
		}

		.uni-tabbar__label {
			line-height: 40upx;
			font-size: 24upx;
			color: #999;

			&.active {
				color: $base-color;
			}
		}

		.icon-img {
			height: 24px;
			width: 24px;
		}
	}
</style>
