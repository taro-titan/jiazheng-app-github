<template>
	<view>
		<view class="pingjiaInputBgView">
			<view class="codeTitleView">
				售后原因
			</view>
			<view style="width: 100%;">
				<u--textarea v-model="beizhuContent" placeholder="填写售后原因" count maxlength=100>
				</u--textarea>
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
		shouhou
	} from '@/api/oms/order.js'
	
	export default {
		data() {
			return {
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
				if(this.beizhuContent.length == 0){
					uni.showToast({
						icon:'none',
						title:'请填写售后原因'
					})
					return
				}
				uni.showLoading({
				
				})
				var parmes = {
					 "reason": this.beizhuContent,
					  "orderCode": this.orderCode,
				}
				shouhou(parmes).then(respones => {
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
