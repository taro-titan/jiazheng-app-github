<template>
	<view class="container">
		<view class="back-btn yticon icon-zuojiantou-up" @click="navBack"></view>
		<view class="wrapper">
			<view class="welcomeBg">
				<image class="welcome" src="../../static/nbHomeLogo.jpg" mode=""></image>
				<!-- <view class="loginTypeView">登录到家</view> -->
			</view>

			<view class="input-content">
				<view class="input-item" :style="mobileInput ? beginInputStyle : normalInputStyle">
					<input :value="mobile" placeholder="请输入手机号码" maxlength="11" data-key="mobile" @input="inputChange"
						type="number" @focus="beginInputForMobile" @blur="endInputForMobile" />
					<!-- <image @tap='clearMobile()' v-if="mobileInput" class="clear-input-btn" src="../../static/inputClearImg.png" alt=""></image> -->
				</view>

				<view class="input-item" :style="verificationCodeInput ? beginInputStyle : normalInputStyle">
					<input type="number" :value="verificationCode" placeholder="输入验证码" placeholder-class="input-empty"
						maxlength="6" data-key="verificationCode" @input="inputChange"
						@focus="beginInputForVerificationCode" @blur="endInputForVerificationCode" />
					<view class="authCodeSpecliLine">
						|
					</view>
					<view @tap.stop="getSmsCode()" class="sms-code-btn"
						:class="{correct_phone_number:isCorretPhoneNumber}">
						{{countdown>0 ? `(${countdown}s)已发送` : '获取验证码'}}
					</view>
				</view>
			</view>

			<view class="checkboxView">
				<image @click="changeProtocolSelectStatus" class="protocolSelectView"
					:src="protocolSelectStatus ? '../../static/protocolSelectedImg.png':'../../static/protocolUnSelectedImg.png'"
					alt=""></image>
				<text style="color: #999999;">我已阅读并同意</text>
				<text class="userPrivateProtocolView" @click="toUserPrivateProtocolView">《服务协议》</text>
			</view>

			<button class="confirm-btn" @click="toLogin" :disabled="logining">绑定</button>

		</view>
	</view>
</template>

<script>
	import {
		getVerificationCode,
		mobileVerificationCodeLogin
	} from '@/api/login/login.js'

	import {
		mapMutations
	} from 'vuex';

	import {
		sendSmsCode
	} from '@/api/user.js';

	export default {
		data() {
			return {
				mobile: undefined,
				mobileInput: false,
				verificationCode: undefined,
				verificationCodeInput: false,
				protocolSelectStatus: false,
				password: undefined,
				logining: false,
				countdown: 0,
				timer: null,
				code: undefined,
				thirdType: null,
				openId: null,
			};
		},
		computed: {
			// 手机号码验证
			isCorretPhoneNumber() {
				return /^1[3456789]\d{9}$/.test(this.mobile);
			},
			beginInputStyle() {
				var color = "#F83351";
				var style = `border-bottom: 1px solid ${color};`;
				return style
			},
			normalInputStyle() {
				var color = "#EBEBEB";
				var style = `border-bottom: 1px solid ${color};`;
				return style
			}
		},
		onLoad(optinos) {
			console.log('账号绑定：',optinos)
			this.openId = optinos.openId
			this.thirdType = optinos.thirdType
		},
		methods: {
			clearMobile() {
				console.log("----")
				this.mobile = ''
			},
			changeProtocolSelectStatus() {
				this.protocolSelectStatus = !this.protocolSelectStatus
			},
			beginInputForMobile() {
				this.mobileInput = true
				this.verificationCodeInput = false
			},
			endInputForMobile() {
				this.mobileInput = false
				this.verificationCodeInput = false
			},
			beginInputForVerificationCode() {
				this.mobileInput = false
				this.verificationCodeInput = true
			},
			endInputForVerificationCode() {
				this.mobileInput = false
				this.verificationCodeInput = false
			},
			inputChange(e) {
				console.log(e)
				const key = e.currentTarget.dataset.key;
				this[key] = e.detail.value;
			},
			navBack() {
				uni.navigateBack();
			},
			toRegist() {
				this.$api.msg('去注册');
			},
			toAccountLoginView() {
				console.log("toAccountLoginView")
				uni.redirectTo({
					url: '/pages/login/loginForAccountPassword'
				});
			},
			toUserPrivateProtocolView() {
				uni.navigateTo({
					url: '/pages/articleView/articleView?type=2'
				});
			},
			//发送验证码
			getSmsCode() {
				if(this.countdown > 0 ){
					return
				}
				console.log("发送验证码")
				console.log(this.mobile)
				if (this.mobile && this.mobile.length == 11) {
					uni.showLoading({
						
					})
					getVerificationCode({
						'mobileNumber': this.mobile,
						'verificationCodeType': 3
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
			async toLogin() {
				console.log("登录")
				if (this.mobile == undefined || this.mobile.length != 11) {
					this.$api.msg(`请输入正确的手机号`);
					return;
				}
				if (this.verificationCode == undefined || this.verificationCode.length <= 0) {
					this.$api.msg(`请输入正确验证码`);
					return;
				}
				if (this.protocolSelectStatus == false) {
					this.$api.msg(`请阅读并同意用户服务协议`);
					return;
				}
				var that = this
				this.logining = true;
				this.$store.dispatch('user/bindlogin', {
					thirdType: this.thirdType,
					openId: this.openId,
					verificationCode: this.verificationCode,
					mobileNumber: this.mobile
				}).then(response => {

					console.log("------")
					console.log(response)
					that.logining = false;
					if (response.code == 1) {
						// #ifdef MP
						this.getCode()
						// #endif
						this.$store.dispatch('user/getUserInfo');
						// 跳转首页
						uni.reLaunch({
							url: '/pages/launchView/launchView',
						});
					} else {
						that.$api.msg(response.message);
					}

				}).catch(() => {
					that.logining = false;
				});
			}
		}
	};
</script>

<style lang="scss">
	page {
		background: #fff;
	}

	.container {
		padding-top: 160px;
		position: relative;
		width: 100vw;
		height: 100vh;
		overflow: hidden;
		background: #fff;
	}

	.wrapper {
		position: relative;
		z-index: 90;
		background: #fff;
		padding-bottom: 40upx;
	}

	.back-btn {
		position: absolute;
		left: 40upx;
		z-index: 9999;
		padding-top: var(--status-bar-height);
		top: 40upx;
		font-size: 40upx;
		color: $font-color-dark;
	}

	.left-top-sign {
		font-size: 120upx;
		color: $page-color-base;
		position: relative;
		left: -16upx;
	}

	.right-top-sign {
		position: absolute;
		top: 80upx;
		right: -30upx;
		z-index: 95;

		&:before,
		&:after {
			display: block;
			content: '';
			width: 400upx;
			height: 80upx;
			background: #b4f3e2;
		}

		&:before {
			transform: rotate(50deg);
			border-radius: 0 50px 0 0;
		}

		&:after {
			position: absolute;
			right: -198upx;
			top: 0;
			transform: rotate(-50deg);
			border-radius: 50px 0 0 0;
			/* background: pink; */
		}
	}

	.left-bottom-sign {
		position: absolute;
		left: -270upx;
		bottom: -320upx;
		border: 100upx solid #d0d1fd;
		border-radius: 50%;
		padding: 180upx;
	}

	.welcomeBg {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}
	
	.welcome {
		width: 150px;
		height: 150px;
		color: #333333;
	}
	
	.loginTypeView {
		margin-top: 10px;
		font-size: 60rpx;
		font-family: MicrosoftYaHei-Bold, MicrosoftYaHei;
		font-weight: bold;
	}

	.input-content {
		padding: 0 60upx;
		margin-top: 60px;
	}

	.input-item {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		height: 120upx;
		border-bottom: 1px solid #EBEBEB;

		&:last-child {
			margin-bottom: 0;
		}

		.tit {
			height: 50upx;
			line-height: 50upx;
			font-size: $font-sm + 2upx;
			color: $font-color-base;
		}

		input {
			height: 60upx;
			font-size: $font-base + 2upx;
			color: $font-color-dark;
			width: 70%;
		}
	}

	.clear-input-btn {
		position: absolute;
		right: 60rpx;
		width: 15px;
		height: 15px;
	}

	.sms-code-btn {
		position: absolute;
		right: 60rpx;
		border: none;
		color: #999999;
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


	.correct_phone_number {
		color: #000;
	}

	.protocolSelectView {
		width: 15px;
		height: 15px;
		margin-right: 5px;
	}

	.confirm-btn {
		width: 630upx;
		height: 88upx;
		line-height: 88upx;
		margin-top: 70px;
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
		font-weight: 400;
		color: #333;
	}

	.forget-section {
		font-size: $font-sm + 2upx;
		color: $font-color-spec;
		text-align: center;
		margin-top: 40upx;
	}

	.register-section-line {
		position: absolute;
		left: 30%;
		bottom: 235rpx;
		width: 40%;
		border-bottom: 1px solid #999999;
	}

	.register-section {
		position: absolute;
		left: 37.5%;
		bottom: 220rpx;
		width: 100px;
		font-size: 26rpx;
		color: #999999;
		background: white;
		text-align: center;

		text {
			color: $font-color-spec;
			margin-left: 10upx;
		}
	}

	.wxloginview {
		position: absolute;
		bottom: 115rpx;
		width: 40px;
		height: 40px;
		align-items: center;
		justify-content: center;
		left: 45%;
	}

	.tip {
		margin-top: 60upx;
		font-size: $font-base - 4upx;
		color: $font-color-dark;
		text-align: center;
		font-family: yticon;
		font-weight: bold;
	}

	.checkboxView {
		/* width: 100%; */
		padding: 0 60rpx;
		/* height: 76rpx; */
		/* line-height: 76rpx; */
		color: black;
		font-size: 32rpx;
		/* text-align: center; */
		margin-top: 10px;
		display: flex;
		align-items: center;
	}

	.userPrivateProtocolView {
		color: #333333;
	}
</style>
