<template>
	<view v-if="show" class="mask" @click="toggleMask" @touchmove.stop.prevent="stopPrevent"
		:style="{backgroundColor: backgroundColor}">
		<view class="mask-content" @click.stop.prevent="stopPrevent" :style="[{
				height: config.height, 
				transform: transform
			}]">
			<view class="titleView">
				选择时间
			</view>
			<image class="fui-icon__close" src="../static/dismissBtn.png" @tap="tapDismissBtn()" mode="">
			</image>
			<view style="width: 100%;height: 100%;position: absolute;">
				<view class="u-wrap">
					<view class="u-menu-wrap">
						<scroll-view scroll-y scroll-with-animation class="u-tab-view menu-scroll-view"
							:scroll-top="scrollTop">
							<view v-for="(item,index) in list" :key="index" class="u-tab-item"
								:class="[current==index ? 'u-tab-item-active' : '']" @click="swichMenu(index)">
								<text class="u-line-2">{{item[labelName]}}</text>
							</view>
						</scroll-view>
						<!-- <block v-for="(item,index) in list" :key="index"> -->
						<scroll-view scroll-y class="right-box">
							<view class="page-view">
								<view class="class-item">
									<view class="item-container">
										<view class="thumb-box" v-for="(item1, index1) in subList" :key="index1"
											@click="selval(item1)">
											<view :class="[item1.selected ? 'item-active' : '']">
												<text>{{item1.timeStr}}</text>
											</view>
										</view>
									</view>
								</view>
							</view>
						</scroll-view>
						<!-- </block> -->
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		canAppointmentTime
	} from '@/api/oms/order.js'

	export default {
		data() {
			return {
				transform: 'translateY(50vh)',
				timer: 0,
				backgroundColor: 'rgba(0,0,0,0)',
				show: false,
				labelName: "dayStr",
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
				selectedTime: null,//选中的时间 用于回显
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
			tapDismissBtn(){
				this.toggleMask()
			},
			selval(item) {
				this.toggleMask()
				this.$emit('tapSelectedOrderTime', item);
			},
			toggleMask(selectedTime) {
				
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
				this.selectedTime = selectedTime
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
				this.current = 0
				uni.showLoading({})
				canAppointmentTime().then(res => {
					uni.hideLoading()
					console.log('可下单时间：', res)
					if (res.code == 1) {
						this.list = res.data;
						var times = this.list[this.current].timeList
						for(var i in times){
							var item = times[i]
							item.selected = false
							if(item.startTime == selectedTime){
								item.selected = true
							}
						}
						this.subList = times
						console.log('可下单时间1111：', this.subList)
					}
				})
			},
			//防止冒泡和滚动穿透
			stopPrevent() {},
			// 点击左边的栏目切换
			async swichMenu(index) {
				if (index == this.current) return;
				this.current = index
				var times = this.list[this.current].timeList
				for(var i in times){
					var item = times[i]
					item.selected = false
					if(item.startTime == this.selectedTime){
						item.selected = true
					}
				}
				this.subList = times
			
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
		width: 330rpx;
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

	.page-view {
		background-color: white;
	}

	.class-item {
		background-color: #fff;
		border-radius: 8rpx;
	}

	.item-menu-name {
		font-weight: normal;
		font-size: 24rpx;
		color: $base-color;
	}

	.item-container {
		display: flex;
		flex: 1;
		flex-wrap: wrap;
		justify-content: space-evenly;
		padding: 10rpx 30rpx;
	}

	.item-active {
		color: $base-color;
	}

	.thumb-box {
		width: 100%;
		border-radius: 4px;
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		height: 80rpx;
		/* width: 30%; */
		margin-top: 10px;
		background: #F5F7FA;
		padding: 0 20rpx;
		align-items: center;
		font-size: 15px;
		font-weight: 400;
		color: #333333;
		border-radius: 4px;
	}

	.confirm-btn-bg {
		width: 100%;
		padding: 20rpx;

		.confirm-btn {
			height: 88upx;
			line-height: 88upx;
			background: linear-gradient(270deg, #F83351 0%, #F83351 100%);
			border-radius: 44px;
			color: #fff;
			font-size: $font-lg;

			&:after {
				border-radius: 100px;
			}
		}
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
</style>
