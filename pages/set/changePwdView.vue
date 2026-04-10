<template>
	<view>
		<view class="headerSectionBg">
			<view class="titleView">短信验证</view>
			<!-- <view class="phoneView">（登录账号{{mobileNumber}})</view> -->
		</view>

		<view class="input-section">
			<view class="input-section-title">
				手机号
			</view>
			<input class="input-section-input" :value="mobileNumber" placeholder=""
				placeholder-class="input-empty" disabled="false" data-key="mobileNumber" @input="inputPassword1Change" />
		</view>
		<view class="input-section">
			<view class="input-section-title">
				短信验证
			</view>
			<view class="yanzhengma-section">
				<input  type="number" :value="verificationCode" placeholder="输入验证码" placeholder-class="input-empty"
					maxlength="6" data-key="verificationCode" @input="verificationCodeInputChange" />
				<view class="authCodeSpecliLine">
					|
				</view>
				<view @tap.stop="getSmsCode()" class="sms-code-btn"
					:class="{correct_phone_number:isCorretPhoneNumber}">
					{{countdown>0 ? `(${countdown}s)已发送` : '获取验证码'}}
				</view>
			</view>
		</view>
		<button class="confirm-btn" @click="toSubmit" :disabled="logining">下一步</button>
		
	</view>
</template>

<script>
	import {
		mapState,
		mapGetters
	} from 'vuex';
	import {
		setPassword,
		validateMobileVerificationCode,
		getVerificationCode,
		mobileVerificationCodeLogin
	} from '@/api/login/login.js';

	export default {
		data: function() {
			return {
				password1: null,
				countdown:0,
				verificationCode:null
			}
		},
		computed: {
			...mapGetters(['mobileNumber'])
		},
		methods: {
			inputPassword1Change(val) {
				console.log(val)
				this.password1 = val.detail.value
			},
			verificationCodeInputChange(val) {
				console.log(val)
				this.verificationCode = val.detail.value
			},
			toSubmit(){
				if(this.verificationCode == null || this.verificationCode == ''){
					this.$api.msg(`请输入验证码`);
					return
				}
				validateMobileVerificationCode(this.mobileNumber,this.verificationCode,).then(res => {
					if (res.code == 1) {
						uni.navigateTo({
							url:'./resetPasswordView'
						})
					} else {
						this.$api.msg(res.message);
					}
					console.log(res)
				})
			},
			//发送验证码
			getSmsCode() {
				if(this.countdown > 0 ){
					return
				}
				console.log("发送验证码")
				console.log(this.mobile)
				if (this.mobileNumber && this.mobileNumber.length == 11) {
					uni.showLoading({
						
					})
					getVerificationCode({
						'mobileNumber': this.mobileNumber,
						'verificationCodeType': 2
					}).then(res => {
						uni.hideLoading()
						if (res.code == 1) {
							this.$api.msg(`验证码已发送`);
							if (!this.countdown) {
								this.countdown = 60;
								this.timer = setInterval(() => {
									this.countdown--;
									if (this.countdown <= 0) {
										clearInterval(this.timer)
									}
								}, 1000);
							}
						} else {
							this.$api.msg(res.message);
						}
						console.log(res)
					})
				} else {
					this.$api.msg(`请输入正确的手机号`);
				}
			},
		},
		onLoad() {
			this.mobile = this.mobileNumber
		},
		onShow() {

		}
	}
</script>

<style lang="scss">
	.headerSectionBg {
		padding: 20px;
		margin-bottom: 10px;

		.titleView {
			font-size: 17px;
			font-weight: 600;
			color: #333333;
		}

		.phoneView {
			font-size: 15px;
			font-weight: 200;
		}
	}
	.correct_phone_number {
		color: #000;
	}
	.input-section {
		padding: 20px 20px 0 20px;

		.input-section-title {
			font-size: 15px;
			font-weight: 400;
			color: #333333;
		}

		.input-section-input {
			height: 44px;
			line-height: 44px;
			font-size: 15px;
			font-weight: 400;
			color: #999;
			border-bottom: 1rpx solid #EBEBEB;
		}
		.yanzhengma-section {
			height: 44px;
			line-height: 44px;
			border-bottom: 1rpx solid #EBEBEB;
			display: flex;
			flex-direction: row;
			font-size: 15px;
			font-weight: 400;
			color: #999;
			
			input {
				height: 44px;
				line-height: 44px;
			}
			.sms-code-btn {
				position: absolute;
				right: 60rpx;
				border: none;
				color: $base-color;
				background: transparent;
				font-size: 14px;
			}
			
			.authCodeSpecliLine {
				position: absolute;
				right: 230rpx;
				border: none;
				width: 1px;
				height: 20px;
				color: #999999;
				background: transparent;
				font-size: 14px;
			}
		}
	}

	.confirm-btn {
		width: 630upx;
		height: 88upx;
		line-height: 88upx;
		margin-top: 50px;
		background: linear-gradient(270deg, #F83351 0%, #F83351 100%);
		border-radius: 44px;
		color: #fff;
		font-size: $font-lg;

		&:after {
			border-radius: 100px;
		}
	}
	
	.account-pwd-btn {
		margin-top: 30upx;
		width: 100%;
		font-size: 32rpx;
		text-align: center;
		font-size: 28upx;
		font-family: PingFangSC-Regular, PingFang SC;
		font-weight: 200;
		color: #666666;
	}
	
</style>
