<template>
	<view class="content">
		<u-empty marginTop='100px' mode="data" v-if="addressList.length == 0">
		</u-empty>
		<view class="list b-b" v-for="(item, index) in addressList" :key="index" @click="checkAddress(item)">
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

			<text class="yticon icon-bianji" @click.stop="addAddress('edit', item)"></text>
		</view>

		<button class="add-btn" @click="addAddress('add')">新增地址</button>
	</view>
</template>

<script>
	import {
		list
	} from '@/api/ums/address.js';
	import {
		mapGetters
	} from 'vuex';

	export default {
		data() {
			return {
				source: 0,
				pageNum: 0,
				addressList: [],
				status: 'loadmore', //触底加载状态
			};
		},
		onLoad(options) {
			console.log('========>> 进入会员地址列表页面, 路径：', this.$mp.page.route, '参数：', options);
			this.source = options.source;
			// this.getAddressList()
			uni.startPullDownRefresh({

			})
		},
		onShow() {
			this.pageNum = 1
			this.status = 'loading';
			this.getAddressList();
		},
		computed: {
			...mapGetters(['memberId'])
		},
		onPullDownRefresh() {
			this.pageNum = 1
			this.getAddressList();
		},
		onReachBottom() {
			if (this.status == 'nomore') {
				return
			}
			this.pageNum += 1
			this.status = 'loading';
			this.getAddressList();
		},
		methods: {
			getAddressList() {
				uni.showLoading({

				})
				list(this.pageNum).then(respones => {
					uni.hideLoading()
					uni.stopPullDownRefresh()
					if (respones.code == 1) {
						if (this.pageNum == 1) {
							this.addressList = respones.data.list
						} else {
							this.addressList.concat(respones.data.list)
						}
						if (respones.data.list.length < 10) {
							this.status = 'nomore'
						} else {
							this.status = 'loadmore'
						}
					} else {
						this.status = 'nomore'
						uni.showToast({
							icon: 'none',
							title: respones.message
						})
					}

				});
			},
			//选择地址
			checkAddress(item) {
				if (this.source == 1) {
					//this.$api.prePage()获取上一页实例，在App.vue定义
					this.$api.prePage().selectedAddress = item;
					uni.navigateBack();
				}
			},
			addAddress(type, item) {
				uni.navigateTo({
					url: `/pages/address/addressManage?type=${type}&data=${JSON.stringify(item)}`
				});
			},
			//添加或修改成功之后回调
			refreshList(data, type) {
				//添加或修改后事件，这里直接在最前面添加了一条数据，实际应用中直接刷新地址列表即可
				this.getAddressList()
			}
		}
	};
</script>

<style lang="scss">
	page {
		padding-bottom: 120upx;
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