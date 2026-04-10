<template>
	<view v-if="show" class="mask" @click="toggleMask" @touchmove.stop.prevent="stopPrevent"
		:style="{backgroundColor: backgroundColor}">
		<view class="mask-content" @click.stop.prevent="stopPrevent" :style="[{
				height: config.height, 
				transform: transform
			}]">

			<scroll-view class="view-content" scroll-y>
				<view class="share-header">
					技师详情
				</view>
				<image @click="tapDismiss()" class="xuelizhengshuClearBtn" src="/static/dismissBtn.png"
					mode="aspectFit">
				</image>
				<!-- 技师信息 -->
				<view class="infoBgView">
					<image :src="shifuInfo.headPortrait" mode=""></image>
					<view class="infoView">
						<view class="nameView">
							<view class="name">
								{{shifuInfo.realName}}
							</view>
							<image v-if="shifuInfo.companyType == 1" class="ziyingImg"
								src="../static/images/category/ziyingtag.png" mode="aspectFill"></image>
							<image class="renzhengImg"
								:src="shifuInfo.authType == 1 ? '../static/images/category/grType.png':'../../static/images/category/gsType.png'"
								mode="aspectFit"></image>
						</view>
						<view class="pingjiaInfoView">
							<view class="pingfen">
								{{shifuInfo.score||0}}分
							</view>
							<view class="dingdanhshu">
								服务{{shifuInfo.orderNum||0}}单
							</view>
							<view class="">
								|
							</view>
							<view class="haopinglv">
								好评率{{shifuInfo.applauseRate*100 || 0}}%
							</view>
						</view>
					</view>
				</view>
				<!-- 服务技能 -->
				<view class="xuanzhefuwujinengBg">
					<view class="xuanzhefuwujinengTitle">服务技能</view>
					<view class="xuanzhefuwujinengContent">
						<view class="fuwujineng-view" v-for="(item,index) in shifuInfo.productLists" :key="index">
							<view class="fuwujineng-title">
								<text>{{item.name}}</text>
							</view>
						</view>
					</view>
				</view>
				<!-- 用户评价 -->
				<view class="userPingJiaBgView">
					<view class="pingjiaTitleView">
						用户评价
					</view>
					<view style="color: #999;font-size: 12px;" v-if="shifuDetailInfo.evaluateList.length == 0">
						暂无评价
					</view>
					<scroll-view scroll-x="true" style="white-space: nowrap;">
						<view class="userPingJiaView" v-for="(item,index) in shifuDetailInfo.evaluateList" :key="index"
							@click="navtoEvaluateList">
							<view class="line0BgView">
								<view class="userinfoView">
									<image :src="item.headPortrait" mode="aspectFill"></image>
									<view class="username">
										{{item.nickName}}
									</view>
								</view>
								<view class="u_rate">
									<u-rate :readonly='true' v-model="item.score" active-color="#F83351"
										inactive-color="#b2b2b2"></u-rate>
								</view>
							</view>
							<view class="line1BgView">
								<view class="pingjia">
									{{item.content}}
								</view>
								<image v-if="item.images" :src="item.images[0]" mode="aspectFill"></image>
							</view>
						</view>

					</scroll-view>
				</view>
				<!-- 技师详情信息 -->
				<view class="shiDetailInfoBgView">
					<view class="shiDetailInfoTitleView">
						基本信息
					</view>
					<view class="itemView">
						<view class="itemTitle">
							身份证号
						</view>
						<view class="itemContent">
							{{shifuDetailInfo.idNumber}}
						</view>
					</view>
					<view class="itemView">
						<view class="itemTitle">
							地址
						</view>
						<view class="itemContent">
							{{shifuDetailInfo.address}}
						</view>
					</view>
					<view class="itemView">
						<view class="itemTitle">
							学历
						</view>
						<view class="itemContent" v-if="shifuDetailInfo.qualifications">
							{{shifuDetailInfo.qualifications}}
						</view>
						<view v-else>
							暂无
						</view>
					</view>
					<view class="itemView">
						<view class="itemTitle">
							认证类型
						</view>
						<view class="itemContent">
							{{shifuDetailInfo.authTypeName}}
						</view>
					</view>
				</view>
				<!-- 相关证书 -->
				<view v-show="false" class="zhengshuBgView">
					<view class="zhengshuTitleView">
						相关证书
					</view>
					<view class="itemView">
						<view class="itemTitle">
							健康证
						</view>
						<image @click="preViewImages(shifuDetailInfo.healthImages,index)"
							v-for="(item,index) in shifuDetailInfo.healthImages" :key="index" :src="item"
							mode="aspectFit"></image>
						<view style="color: #999;font-size: 12px;" v-if="shifuDetailInfo.healthImages == null">
							暂无
						</view>
					</view>
					<view class="itemView">
						<view class="itemTitle">
							技能证书
						</view>
						<image @click="preViewImages(shifuDetailInfo.skilImages,index)"
							v-for="(item,index) in shifuDetailInfo.skilImages" :key="index" :src="item"
							mode="aspectFit"></image>
						<view style="color: #999;font-size: 12px;" v-if="shifuDetailInfo.skilImages == null">
							暂无
						</view>
					</view>
				</view>

				<view style="height: 120px;">
				</view>
			</scroll-view>
			<view class="bottom">
				<view class="lxSfBgView" @click="callPhone">
					<!-- <u-icon name='phone' color="#F83351" size='20'></u-icon> -->
					<u-icon name='phone' color="#F83351" size='20'></u-icon>
					<text>联系技师</text>
				</view>
				<view class="yySfBgView" @click="addNewOrder()">
					<text>预约技师</text>
				</view>
			</view>
		</view>

	</view>
</template>

<script>
	import {
		retrieveForProductById
	} from '@/api/pms/goods.js'
	import {
		getEncryptionPhone
	} from "@/api/user.js";
	import {
		mapMutations,
		mapGetters
	} from 'vuex';
	export default {
		data() {
			return {
				transform: 'translateY(50vh)',
				timer: 0,
				backgroundColor: 'rgba(0,0,0,0)',
				show: false,
				config: {},
				shifuDetailInfo: null,
				shifuInfo: null
			};
		},
		props: {

		},
		created() {
			console.log('组件初始化完成');

			this.config = {
				height: '80vh',
				transform: `translateY(${'80vh'})`,
				backgroundColor: 'rgba(0,0,0,.4)',
			}
			this.transform = this.config.transform;
		},
		computed: {
			...mapGetters(['hasLogin', 'authType', 'accountId', 'nickName', 'headPortrait', 'userType', 'auditStatus',
				'auditStatusName'
			])
		},
		methods: {
			tapDismiss() {
				console.log('-----')
				this.transform = this.config.transform;
				this.backgroundColor = 'rgba(0,0,0,0)';
				setTimeout(() => {
					this.show = false;
					this.hasTabbar && uni.showTabBar();
				}, 100)
			},
			preViewImages(imgs, index) {
				console.log(imgs)
				console.log(index)
				uni.previewImage({
					urls: imgs,
					current: index,
				})
			},
			navtoEvaluateList() {
				if (!this.hasLogin) {
					uni.navigateTo({
						url: `/pages/login/login`,
					})
					return
				}
				uni.navigateTo({
					url: '/pages/evaluateList/evaluateList?wokerId=' + this.shifuDetailInfo.id
				})
			},
			addNewOrder() {
				console.log("技师详情点击预约技师：")
				this.$emit('tapAddOrder', this.shifuInfo)
			},
			toggleMask(res) {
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

				this.shifuInfo = res

				uni.showLoading({})
				var cydz = uni.getStorageSync('cydz')
				if (cydz) {
					retrieveForProductById({
						"id": this.shifuInfo.id,
						"userLatitude": cydz.latitude,
						"userLongitude": cydz.longitude,
					}).then(res => {
						uni.hideLoading()
						console.log('技师详情：', res)
						if (res.code == 1) {
							this.shifuDetailInfo = res.data;
							this.show = true;
							setTimeout(() => {
								this.backgroundColor = this.config.backgroundColor;
								this.transform = 'translateY(0px)';
							}, 100)

						} else {
							this.toggleMask()
						}
					})
				}
			},
			//防止冒泡和滚动穿透
			stopPrevent() {},
			//分享操作
			shareToFriend(type) {
				this.$api.msg(`分享给${type}`);
				this.toggleMask();
			},
			//联系技师
			callPhone() {
				if (!this.hasLogin) {
					uni.navigateTo({
						url: `/pages/login/login`,
					})
					return
				}
				var bindType = 1
				var objectId = this.shifuDetailInfo.id
				uni.showLoading({

				})
				var that = this
				getEncryptionPhone(bindType, objectId).then(res => {
					uni.hideLoading()
					if (res.code == 1) {
						uni.makePhoneCall({
							phoneNumber: res.data, //电话号码
							success: function(res) {
								console.log(res);
							},
							fail: function(e) {
								console.log(e);
							}
						})
					} else {
						that.$api.msg(res.message);
					}
				})
			}
		}
	}
</script>

<style lang='scss'>
	.xuelizhengshuClearBtn {
		position: absolute;
		top: 20px;
		right: 15px;
		width: 15px;
		height: 15px;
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

	.share-header {
		height: 110upx;
		font-size: $font-base+2upx;
		color: font-color-dark;
		display: flex;
		align-items: center;
		justify-content: center;
		padding-top: 10upx;
	}

	.infoBgView {
		display: flex;
		flex-direction: row;
		align-items: center;
		padding: 0 20rpx 20rpx 20rpx;
		border-bottom: 1rpx solid #F5F7FA;

		image {
			width: 50px;
			height: 50px;
		}

		.infoView {
			display: flex;
			flex-direction: column;
			margin-left: 20rpx;

			.nameView {
				display: flex;
				flex-direction: row;
				align-items: center;

				.name {
					font-size: 14px;
					font-weight: 400;
					color: #333333;
				}

				.ziyingImg {
					width: 40px;
					height: 20px;
					margin-left: 10rpx;
				}

				.renzhengImg {
					width: 70px;
					height: 20px;
					margin-left: 10rpx;
				}
			}

			.pingjiaInfoView {
				display: flex;
				flex-direction: row;
				align-items: center;
				height: 30px;
				font-size: 14px;
				font-weight: 400;
				color: #333333;
				line-height: 30px;

				.pingfen {
					height: 30px;
					font-size: 14px;
					font-weight: 600;
					color: #333333;
					line-height: 30px;
				}

				.dingdanhshu {
					height: 30px;
					font-size: 14px;
					font-weight: 400;
					color: #333333;
					line-height: 30px;
					margin-left: 10rpx;
					margin-right: 10rpx;
				}

				.haopinglv {
					height: 30px;
					font-size: 14px;
					font-weight: 400;
					color: #333333;
					line-height: 30px;
					margin-left: 10rpx;
				}
			}

			.fuwuleixingInfoView {
				display: flex;
				flex-direction: row;
				align-items: center;
				height: 17px;
				font-size: 12px;
				font-weight: 400;
				color: #999999;
				line-height: 17px;
			}
		}
	}

	.xuanzhefuwujinengBg {
		padding: 20rpx;

		.xuanzhefuwujinengTitle {
			height: 40px;
			font-size: 14px;
			font-weight: 600;
			color: #333333;
			line-height: 40px;
		}

		.xuanzhefuwujinengContent {
			background: white;
			display: flex;
			flex-direction: row;
			justify-content: flex-start;
			flex-wrap: wrap;

			.fuwujineng-view {
				padding: 20rpx;
				text-align: center;
				margin-right: 6px;
				margin-bottom: 6px;
				height: 20px;
				background: #F5F7FA;
				border-radius: 4px;
				font-size: 12px;
				color: #333333;
				line-height: 20px;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: space-around;

				.fuwujineng-title {
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.fuwujineng-clearimg {
					width: 30rpx;
					height: 30rpx;
				}
			}
		}
	}

	.userPingJiaBgView {
		margin: 20rpx;

		.pingjiaTitleView {
			height: 40px;
			font-size: 14px;
			font-weight: 600;
			color: #333333;
			line-height: 40px;
		}

		.userPingJiaView {
			margin-right: 20rpx;
			display: inline-block;
			width: 70%;
			padding: 20rpx;
			/* display: flex; */
			flex-direction: column;
			border-radius: 10rpx;
			border: 1rpx solid #F5F7FA;

			.line0BgView {
				display: flex;
				flex-direction: row;
				justify-content: space-between;

				.userinfoView {
					display: flex;
					flex-direction: row;
					align-items: center;

					image {
						width: 20px;
						height: 20px;
					}

					.username {
						margin-left: 10rpx;
						height: 20px;
						font-size: 14px;
						font-weight: 400;
						color: #333333;
						line-height: 20px;
					}
				}
			}

			.line1BgView {
				display: flex;
				margin-top: 20rpx;
				flex-direction: row;
				justify-content: space-between;

				image {
					width: 60px;
					height: 60px;
				}

				.pingjia {
					white-space: normal;
					margin-left: 10rpx;
					width: 65%;
					font-size: 13px;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #333333;
					max-height: 52px;
					overflow: hidden;
				}
			}
		}
	}

	.shiDetailInfoBgView {
		margin: 20rpx;

		.shiDetailInfoTitleView {
			height: 40px;
			font-size: 14px;
			font-weight: 600;
			color: #333333;
			line-height: 40px;
		}

		.itemView {
			display: flex;
			flex-direction: row;
			height: 25px;
			font-size: 13px;
			font-weight: 400;
			color: #333333;
			line-height: 25px;

			.itemTitle {
				width: 70px;
			}

			.itemContent {}
		}
	}

	.zhengshuBgView {
		margin: 20rpx;

		.zhengshuTitleView {
			height: 40px;
			font-size: 14px;
			font-weight: 600;
			color: #333333;
			line-height: 40px;
		}

		.itemView {
			display: flex;
			flex-direction: column;
			font-size: 13px;
			font-weight: 400;
			color: #333333;
			margin-bottom: 20px;
			.itemTitle {
				width: 70px;
			}

			image {
				margin-top: 10px;
				width: 100%;
				/* height: 180px; */
			}
		}
	}
</style>
