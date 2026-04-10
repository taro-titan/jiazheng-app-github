<template>
	<view>
		<view class="guess-section" v-for="(item, index) in goodsList" :key="index" @click="navToDetailPage(item)">
			<view class="guess-item">
				<view class="image-wrapper">
					<image :src="item.coverUrl" mode="aspectFit"></image>
				</view>
				<view class="">
					<view class="title clamp">{{item.name}}</view>
					<view class="subtitle">{{item.instructions}}</view>
					<view class="guess-bottom-view">
						<view class="priceView">
							<text class="priceTag">￥</text>
							<text class="price">{{item.specsList[0].price}}</text>
						</view>
					</view>
				</view>
				<view class="yuyueView">
					预约
				</view>
			</view>
		</view>
		<u-loadmore :status="status" />
	</view>
</template>

<script>
	import {
		getRecommandProductList
	} from '@/api/home/advert.js'

	export default {
		data() {
			return {
				keyword: null,
				goodsList: [],
				pageNum: 1,
				status: 'loadmore', //触底加载状态
			};
		},
		onLoad(options) {
			this.keyword = options.keyword
			uni.startPullDownRefresh({

			})
		},
		onPullDownRefresh() {
			this.pageNum = 1
			this.loadData();
		},
		onReachBottom() {
			if (this.status == 'nomore') {
				return
			}
			this.pageNum += 1
			this.status = 'loading';
			this.loadData();
		},
		methods: {
			loadData() {
				var parames = {
					"pageNum": this.pageNum,
					"pageSize": 10,
					"name": this.keyword
				}
				getRecommandProductList(parames).then(response => {
					if (response.code == 1) {
						if (this.pageNum == 1) {
							this.goodsList = response.data.list
						} else {
							this.goodsList.concat(response.data.list)
						}
						uni.stopPullDownRefresh()
						if (response.data.list.length < 10) {
							this.status = 'nomore'
						} else {
							this.status = 'loadmore'
						}
					} else {
						this.status = 'nomore'
						uni.showToast({
							icon: 'none',
							title: response.message
						})
					}
				});
			},
			//详情页
			navToDetailPage(item) {
				//测试数据没有写id，用title代替
				let id = item.id;
				uni.navigateTo({
					url: `/pages/product/product?id=${id}`
				})
			},
		},
	};
</script>

<style lang="scss" scoped>
	.guess-section {
		display: flex;
		flex-wrap: wrap;
		padding: 30rpx 30upx 0 30rpx;

		.guess-item {
			display: flex;
			flex-direction: row;
		}

		.image-wrapper {
			image {
				width: 100px;
				border-radius: 10px;
				height: 80px;
				opacity: 1;
			}

			margin-right: 15px;
		}

		.title {
			font-size: 15px;
			font-weight: 600;
			color: #333333;
			margin-top: 10px;
			margin-bottom: 5px;
		}

		.subtitle {
			font-size: 14px;
			font-weight: 400;
			color: #666666;
			margin-bottom: 5px;
			width: 160px;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
		}

		.guess-bottom-view {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			height: 21px;
			line-height: 21px;
			text-align: center;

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

		}
	}

	.yuyueView {
		position: absolute;
		right: 20px;
		margin-top: 20px;
		width: 60px;
		height: 30px;
		line-height: 30px;
		text-align: center;
		background: #F83351;
		border-radius: 2px;
		font-size: 13px;
		font-weight: 400;
		color: #fff;
	}
</style>
