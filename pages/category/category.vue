<template>
	<view>
		<u-navbar title="分类" leftIconColor="#ffffff">
		</u-navbar>
		<!-- 搜索 -->
		<view class="search" @click="searchStart()" :style="{'padding-top':statusBarHeight +navBarHeight +'px'}">
			<image src="/static/images/home/search.png" mode="aspectFit" class="search-icon">
			</image>
			<template>
				<input disabled="false" maxlength="20" type="text" value="" confirm-type="search"
					placeholder-style="color:#a6a7a8;font-size:14px;" placeholder="输入关键词" />
			</template>
			<view class="search-btn" :style="{'padding-top':statusBarHeight +navBarHeight +'px'}">
				搜索
			</view>
		</view>
		<view class="u-wrap">
			<view class="u-menu-wrap">
				<scroll-view scroll-y scroll-with-animation class="u-tab-view menu-scroll-view" :scroll-top="scrollTop">
					<view v-for="(item,index) in list" :key="index" class="u-tab-item"
						:class="[current==index ? 'u-tab-item-active' : '',current+1==index ? 'u-tab-item-active-top' : '',current-1==index ? 'u-tab-item-active-bottom' : '']"
						@click="swichMenu(index)">
						<text class="u-line-2">{{item[labelName]}}</text>
					</view>
				</scroll-view>
				<!-- :style="[current+1==index?'border-radius: 10px;':'',]" -->
				<!-- <block v-for="(item,index) in list" :key="index"> -->
				<scroll-view scroll-y class="right-box" :style="{'height':catH +'px'}">
					<view class="product-bgview">
						<!-- <view class="addProductView" @click="navToAddNewTask">
							<image src="../../static/images/category/fenleifabuxuqiu.jpg" mode="aspectFit"></image>
						</view> -->
						<view class="product-item" v-for="(item1,index1) in subList" :key="index1">
							<view class="product-item-title">
								{{item1.categoryName}}
							</view>
							<view class="product-item-img-bg">
								<view @click="navToDetailPage(item2)"
									:style="{'margin-left':subCategoryMargin +'px','margin-right':subCategoryMargin +'px'}"
									class="product-item-img-section" v-for="(item2,index2) in item1.productLists"
									:key="index2">
									<image :src="item2.icon" mode="aspectFit"></image>
									<view class="product-item-img-section-title">
										{{item2.name}}
									</view>
								</view>
							</view>
						</view>
					</view>
				</scroll-view>
				<!-- </block> -->
			</view>
		</view>
		<tabBar tabbarIndex=1></tabBar>
	</view>
</template>

<script>
	var category = require("./category.json")
	import {
		getCategoryList,
		productListByCategory
	} from '@/api/pms/category.js';
	import tabBar from '../../components/tabBar.vue';
	import {
		mapState,
		mapGetters
	} from 'vuex';
	export default {
		components: {
			tabBar
		},
		data() {
			return {
				labelName: "categoryName",
				selectValue: 0,
				showModel: false,
				subList: [],
				list: [],
				selecedList: [],
				scrollTop: 0, //tab标题的滚动条位置
				current: 0, // 预设当前项的值
				menuHeight: 0, // 左边菜单的高度
				menuItemHeight: 0, // 左边菜单item的高度
				value: this.selectValue,
				keyword: '',
				iconColor: 'primary',
				showAction: false,
				scrollHeight: 500,
				statusBarHeight: 0, //状态栏的高度
				navBarHeight: 44, //导航栏的高度
				subCategoryMargin: 7,
				catH: 600
			}
		},
		created() {
			var that = this;
			uni.getSystemInfo({
				success: function(res) {
					console.log("[systemInfo]", res)
					that.statusBarHeight = res.statusBarHeight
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
					that.catH = scrollHeight - 44 - 20 - res.statusBarHeight

					that.subCategoryMargin = ((windowWidth - 90 - 40) / 3 - 68) / 2
					console.log("margin---------", that.subCategoryMargin)
				}
			});
		},
		computed: {
			...mapGetters(['hasLogin', 'accountId', 'nickName', 'headPortrait', 'userType'])
		},
		onLoad(options) {
			console.log(options)
			this.current = options.index
			if (this.current == undefined) {
				this.current = 0
			}
			console.log(this.current)
			this.getCategoryList()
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
			async getCategoryList() {
				uni.showLoading({})
				getCategoryList().then(response => {
					console.log(response)
					if (response.code == 1) {
						this.list = category.data
						this.productListByCategory(this.list[this.current].id)
					}
					uni.hideLoading()
				});
			},
			async productListByCategory(cat_id) {
				uni.showLoading({})
				productListByCategory(cat_id).then(response => {

					if (response.code == 1) {
						// this.subList = response.data
					}
					this.subList = [this.list[this.current]]
					console.log(this.subList)
					uni.hideLoading()
				});
			},
			selval(item) {
				item.selected = !item.selected
				if (item.selected) {
					this.selecedList.push(item);
				} else {
					console.log(item)
					console.log('----')
					var willDeleteId = null
					this.selecedList.map((ite, index) => {
						console.log(ite)
						if (ite.id == item.id) {
							willDeleteId = index
						}
					})
					console.log(willDeleteId)
					console.log('----')
					if (willDeleteId != null) {
						console.log('---1-')
						this.selecedList.splice(willDeleteId, 1);
					}

				}
			},
			actionCheck() {
				console.log(this.selecedList)
				this.$api.prePage().selecedFuwuList = this.selecedList;
				uni.navigateBack();
			},
			// 点击左边的栏目切换
			async swichMenu(index) {

				if (index == this.current) return;
				this.current = index
				this.productListByCategory(this.list[this.current].id)

				// 如果为0，意味着尚未初始化
				if (this.menuHeight == 0 || this.menuItemHeight == 0) {
					await this.getElRect('menu-scroll-view', 'menuHeight');
					await this.getElRect('u-tab-item', 'menuItemHeight');
				}
				// 将菜单菜单活动item垂直居中
				this.scrollTop = index * this.menuItemHeight + this.menuItemHeight / 2 - this.menuHeight / 2;
			},
			// 获取一个目标元素的高度
			getElRect(elClass, dataVal) {
				new Promise((resolve, reject) => {
					const query = uni.createSelectorQuery().in(this);
					query.select('.' + elClass).fields({
						size: true
					}, res => {
						// 如果节点尚未生成，res值为null，循环调用执行
						if (!res) {
							setTimeout(() => {
								this.getElRect(elClass);
							}, 10);
							return;
						}
						this[dataVal] = res.height;
					}).exec();
				})
			},
			//搜索
			searchStart() {
				uni.navigateTo({
					url: '/pages/search/search'
				})
			},
			//详情页
			navToDetailPage(item) {
				//测试数据没有写id，用title代替
				let id = item.id;
				uni.navigateTo({
					url: `/pages/product/product?id=${id}`
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.search {
		padding-left: 15px;
		padding-right: 15px;
		padding-bottom: 15px;
		border-bottom: 1rpx solid #F5F6F8;
		display: flex;
		flex-direction: row;

		input {
			width: 100%;
			background-color: #F5F6F8;
			line-height: 68rpx;
			height: 68rpx;
			padding: 0 70rpx;
			font-size: 28upx;
			border-radius: 50upx;
		}

		.search-icon {
			position: absolute;
			left: 25px;
			z-index: 24;
			width: 36rpx;
			height: 68rpx;
		}

		.search-btn {
			position: absolute;
			top: 0px;
			right: 20px;
			width: 100rpx;
			line-height: 68rpx;
			z-index: 30;
			color: $base-color;
			border-radius: 50rpx;
			text-align: center;
			align-items: center;
		}
	}

	.u-wrap {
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
		width: 186rpx;
		height: 100%;
		background: #fff;
		white-space: nowrap;
	}

	.u-tab-item {
		height: 100rpx;
		background: #F5F7FA;
		// box-sizing: border-box;
		display: flex;
		align-items: center;
		font-size: 26rpx;
		padding: 0 20rpx;
		color: #444;
		font-weight: 400;
		z-index: 10;
	}

	.u-tab-item-active {
		position: relative;
		color: $base-color;
		font-size: 28rpx;
		font-weight: 600;
		background: #fff;
	}

	.u-tab-item-active-top {
		border-top-right-radius: 8px;
		height: 100rpx;
		background: #f6f6f6;
		display: flex;
		align-items: center;
		font-size: 26rpx;
		padding: 0 20rpx;
		color: #444;
		font-weight: 400;
	}

	.u-tab-item-active-bottom {
		border-bottom-right-radius: 8px;
		height: 100rpx;
		background: #f6f6f6;
		display: flex;
		align-items: center;
		font-size: 26rpx;
		padding: 0 20rpx;
		color: #444;
		font-weight: 400;
	}

	.u-tab-item-active::before {
		content: "";
		position: absolute;
		border-left: 4px solid $base-color;
		height: 28rpx;
		left: 50;
	}

	.u-line-2 {
		margin-left: 8px;
	}

	.u-tab-view {
		height: 100%;
	}

	.right-box {
		background-color: white;
	}

	.addProductView {
		padding: 15px 20px;

		image {
			width: 247px;
			height: 80px;
		}
	}

	.product-item {
		padding: 5px 20px;

		.product-item-title {
			height: 21px;
			font-size: 15px;
			font-weight: 600;
			color: #333333;
			line-height: 21px;
			margin-bottom: 10px;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
			width: 200px;
		}

		.product-item-img-bg {
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;
			// justify-content: space-around;

			.product-item-img-section {
				display: flex;
				flex-direction: column;
				// margin-right: 3px;
				margin-bottom: 15px;
				border-radius: 8px;

				image {
					margin-top: 5px;
					border-radius: 6px;
					width: 68px;
					height: 68px;
				}

				.product-item-img-section-title {
					margin-top: 10px;
					font-size: 12px;
					font-weight: 400;
					color: #333333;
					line-height: 17px;
					width: 68px;
					// overflow: hidden;
					// white-space: nowrap;
					// text-overflow: ellipsis;
				}
			}
		}
	}
</style>