<template>
	<view>
		<view class="pingjiaCodeBgView">
			<view class="codeTitleView">
				服务评分
			</view>
			<view class="u_rate">
				<u-rate @change="scoreChange" v-model='score' active-color="#F83351" inactive-color="#b2b2b2"></u-rate>
			</view>
			<view class="codeView" v-if='score > 0'>
				{{scoreText}}
			</view>
		</view>
		<view class="specLineView">

		</view>
		<view class="pingjiaInputBgView">
			<view class="codeTitleView">
				服务评分
			</view>
			<view style="width: 100%;">
				<u--textarea v-model="beizhuContent" placeholder="输入评价，让更多小伙伴了解吧~" count maxlength=100>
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
		</view>
		<button class="add-btn" @click="addNewTask()">提交</button>
	</view>
</template>

<script>
	import {
		image_host
	} from '@/utils/config.js'
	import {
		uploadImage
	} from '@/api/user.js'
	import {
		createEvaluate
	} from '@/api/oms/order.js'
	
	export default {
		data() {
			return {
				score:0,
				scoreText:'',
				beizhuContent: "",
				xuelizhengshuList: [],
				xuelizhengshuListPost: [],
				orderCode: null,
				isUserType: true,
			}
		},
		onLoad(options) {
			console.log('评价 options', options);
			this.orderCode = options.orderCode
			this.isUserType = options.isUserType == '1'
		},
		methods: {
			scoreChange(index){
				console.log(index)
				this.score=index
				console.log(this.score)
				if(this.score == 1){
					this.scoreText = '差评 '+this.score
				}else if(this.score >1 && this.score < 5){
					this.scoreText = '中评 '+this.score
				}else if(this.score == 5){
					this.scoreText = '好评 '+this.score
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
			addNewTask(){
				if(this.score == 0){
					uni.showToast({
						icon:'none',
						title:'请打分'
					})
					return
				}
				uni.showLoading({
				
				})
				var parmes = {
					 "content": this.beizhuContent,
					  "images": this.xuelizhengshuListPost,
					  "orderCode": this.orderCode,
					  "score": this.score
				}
				createEvaluate(parmes).then(respones => {
					uni.hideLoading()
					if (respones.code == 1) {
						this.$api.prePage().reloadData();
						uni.navigateBack({
							
						})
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

<style lang="scss">
	.pingjiaCodeBgView {
		display: flex;
		flex-direction: row;
		height: 80px;
		line-height: 80px;
		align-items: center;
		padding: 0 20px;

		.codeTitleView {
			margin-right: 50rpx;
		}

		.u_rate {}

		.codeView {
			margin-left: 20rpx;
			height: 20px;
			font-size: 14px;
			font-weight: 600;
			color: #999999;
			line-height: 20px;
		}
	}

	.specLineView {
		height: 10px;
		background: #F5F7FA;
	}

	.pingjiaInputBgView {
		padding: 0 20px;

		.codeTitleView {
			height: 50px;
			line-height: 50px;
		}
	}

	.xueliSectionBgImageSection {
		padding: 20px 0px;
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
