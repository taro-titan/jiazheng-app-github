<template>
	<view>
		<view class="recordBgViewClass">
			<view class="recordItemViewClass">
				<view class="recordTitleClass">头像</view>
				<image @click="addUserAvater" mode="aspectFill" :src="headPortrait?headPortrait:'/static/missing-face.png'"
					style="position: absolute;right: 50px;width:40px;height:40px;border-radius:50%;"></image>
				<image mode="aspectFit" src='/static/images/my/rightArrow.png'
					style="position: absolute;right: 20px;width:20px;height:40px;border-radius:50%;"></image>
			</view>

			<view class="cuttingline"></view>

			<view class="recordItemViewClass">
				<view class="recordTitleClass">昵称</view>
				<input :value="nick_name" data-key="nick_name"  @input="inputChange" @focus="beginInput" @blur="endInput" style="position: absolute;right: 50px;height:45px;text-align:right;line-height: 45px;" :placeholder="nickName" /> 
				<image mode="aspectFit" src='/static/images/my/rightArrow.png'
					style="position: absolute;right: 20px;width:20px;height:40px;border-radius:50%;"></image>
			</view>
			<view class="cuttingline"></view>
		</view>
	</view>
</template>

<script>
	import {
		uploadImage,
		updateUserInfo
	} from '@/api/user.js'
	import {
		mapState,
		mapGetters
	} from 'vuex';

	export default {
		data() {
			return {
				avater: null,
				navigationBarTitle: '',
				nick_name: null,
				childAge: null,
			};
		},
		computed: {
			// ...mapState(['headPortrait']),
			...mapGetters(['hasLogin', 'accountId', 'nickName', 'headPortrait', 'userType', 'workerAuditStatus'])
		},
		onLoad(options) {
			this.navigationBarTitle = '用户信息';
			this.avater = this.headPortrait
		},
		methods: {
			inputChange(val){
				console.log(val)
				this.nick_name = val.detail.value
			},
			beginInput(val){},
			endInput(val){
				console.log('结束编辑')
				if(this.nick_name == null || this.nick_name == this.nickName || this.nick_name == ''){
					return
				}
				var that = this
				
				uni.showLoading({
				})
				updateUserInfo({
					'nickName': this.nick_name
				}).then(res => {
					uni.hideLoading()
					console.log(res)
					if (res.code == 1) {
						uni.showToast({
							title:"昵称更新成功"
						})
						that.$store.dispatch('user/getUserInfo');
						
					} else {
				
					}
				})
			},
			addUserAvater() {
				var that = this
				uni.chooseImage({
					count: 1, //最多可以选择的图片张数，默认9
					sourceType: ['album'], //album 从相册选图，camera 使用相机，默认二者都有。如需直接开相机或直接选相册，请只使用一个选项
					sizeType: ['compressed'], //original 原图，compressed 压缩图，默认二者都有
					success(res) {
						console.log('选择图片完成', res)
						uni.showLoading({
							
						})
						// 调用上传图片的接口
						uploadImage(res.tempFilePaths[0]).then(res => {
							console.log(res)
							uni.hideLoading()
							if (res.data.fileUrl) {
								uni.showLoading({
								})
								updateUserInfo({
									'headPortrait': res.data.filePath
								}).then(res => {
									uni.hideLoading()
									console.log(res)
									if (res.code == 1) {
										that.avater = that.$store.state.headPortrait
										uni.showToast({
											title:"头像更新成功"
										})
										that.$store.dispatch('user/getUserInfo');
										
									} else {

									}
								})
							} else {
								uni.showToast({
									title: "上传失败，请稍后重试"
								})
							}
						})
					},
					fail(err) {
						console.log('失败', err);
					},
					complete() {
						console.log('结束');
					},
				})
			},
		}
	};
</script>

<style lang="scss">
	.cuttingline {
		height: 1px;
		background: #e8e8e8;
	}

	.recordBgViewClass {
		background: rgba(255, 255, 255, 1);
		// box-shadow: 0px 0px 25px 0px rgba(0, 0, 0, 0.15);
		padding: 0 15px;
		font-size: 13px;
	}

	.recordItemViewClass {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.recordTitleClass {
		height: 50px;
		font-size: 15px;
		font-family: PingFang SC;
		font-weight: 200;
		color: rgba(68, 68, 68, 1);
		line-height: 50px;
	}

	.recordItemType1ViewClass {
		display: flex;
		flex-direction: column;
		padding-bottom: 10px;
	}

	.input-line {
		display: flex;
		border: 2rpx solid rgba(0, 0, 0, 0.05);
		font-size: 28rpx;
		padding: 16rpx;
		height: 40rpx;
		line-height: 40rpx;
	}

	.callPoliceClass {
		height: 45px;
		line-height: 45px;
		background: white;
		border-radius: 23px;
		text-align: center;
		color: white;
		margin: 20px;
	}

	.addressInputClass {
		text-overflow: ellipsis;
		word-wrap: break-word;
		width: 95%;
	}
</style>
